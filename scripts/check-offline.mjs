// Checks the learner's path in a real browser, with the web server really stopped for the offline part.
// Run "pnpm build" first. Uses the installed Google Chrome, or the browser named in CHROME_PATH.

import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { createServer } from "node:net"
import { chromium } from "playwright-core"
import { courses } from "../lib/courses.ts"

const port = await new Promise((resolve) => {
  const probe = createServer().listen(0, () => {
    const { port } = probe.address()
    probe.close(() => resolve(port))
  })
})
const base = `http://localhost:${port}`
let server

async function startServer() {
  const env = { ...process.env, GEMINI_API_KEY: "" }
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { env, stdio: "ignore" })
  for (let i = 0; i < 120; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) return
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error("The server did not start. Did you run the build?")
}

async function stopServer() {
  const stopped = new Promise((resolve) => server.once("exit", resolve))
  server.kill("SIGKILL")
  await stopped
  await assert.rejects(fetch(base), "the server should be down")
}

const step = (text) => console.log(`ok - ${text}`)
const course = courses[0]
let browser

try {
  await startServer()

  // The AI route without a key.
  const post = (body) => fetch(`${base}/api/ai`, { method: "POST", body }).then((r) => r.status)
  assert.deepEqual(await (await fetch(`${base}/api/ai`)).json(), { available: false })
  assert.equal(await post(JSON.stringify({ kind: "quiz", courseId: "1" })), 503)
  assert.equal(await post(JSON.stringify({ kind: "chat", prompt: "hello" })), 400)
  assert.equal(await post("not json"), 400)
  assert.equal(await post("x".repeat(2000)), 413)
  step("the AI route refuses bad input and says when it has no key")

  const executablePath = process.env.CHROME_PATH
  browser = await chromium.launch(executablePath ? { executablePath } : { channel: "chrome" })
  const context = await browser.newContext()
  const page = await context.newPage()
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  // Next.js logs failed background requests while offline, then opens the page in the normal way.
  page.on("console", (m) => m.type() === "error" && !/Failed to load resource|Failed to fetch RSC payload|ERR_/.test(m.text()) && errors.push(m.text()))

  const heading = (name) => page.getByRole("heading", { name, level: 1 })
  const progress = page.getByTestId("progress-text")

  // Every page opens without a script error.
  const paths = ["/", "/courses", "/dashboard", "/resources", "/resources/articles/1", "/resources/guides/1", "/community"]
  paths.push("/jobs", "/jobs/1", "/scholarships", "/playground", "/documentation", "/documentation/smart-contracts", "/offline")
  for (const c of courses) paths.push(`/courses/${c.id}`, `/learn/${c.id}`, `/certificate/${c.id}`)
  for (const path of paths) {
    const response = await page.goto(base + path, { waitUntil: "networkidle" })
    assert.equal(response.status(), 200, path)
  }
  assert.equal((await page.goto(`${base}/learn/99`)).status(), 404)
  assert.deepEqual(errors, [])
  step(`${paths.length} pages open without a script error`)

  for (const c of courses) {
    await page.goto(`${base}/learn/${c.id}`)
    await heading(c.lessons[0].title).waitFor()
  }
  step("each course shows its own lessons")

  await page.goto(`${base}/courses`)
  await page.getByRole("searchbox", { name: "Search courses" }).fill("medicine")
  await page.getByText("Blockchain for Healthcare").waitFor()
  assert.equal(await page.getByRole("link", { name: "Start Course" }).count(), 1)
  step("course search works")

  await page.goto(`${base}/learn/${course.id}`)
  await page.getByRole("button", { name: "Mark as read" }).click()
  await heading(course.lessons[1].title).waitFor()
  await page.getByRole("button", { name: "Save offline" }).click()
  await page.getByRole("button", { name: "Saved offline" }).waitFor({ timeout: 60_000 })
  await page.waitForFunction(() => navigator.serviceWorker.controller && caches.has("educhain-saved:/offline"))
  const saved = await page.evaluate(async () => {
    const cache = await caches.open("educhain-saved:/learn/1")
    return { files: (await cache.keys()).length, meta: await (await cache.match("/__educhain-meta")).json() }
  })
  assert.ok(saved.meta.bytes > 100_000 && saved.files > 5)
  step(`the course is stored: ${saved.files} entries, ${Math.round(saved.meta.bytes / 1024)} KB`)

  await stopServer()
  await context.setOffline(true)

  await page.reload()
  await heading(course.lessons[1].title).waitFor()
  assert.match(await progress.innerText(), /^20%/)
  const font = await page.evaluate(() => document.fonts.ready.then(() => document.styleSheets.length > 0))
  assert.ok(font)
  step("with the server stopped, the course reloads with its styles, lesson and progress")

  for (let i = 1; i < course.lessons.length; i++) {
    await heading(course.lessons[i].title).waitFor()
    await page.getByRole("button", { name: "Mark as read" }).click()
  }
  await heading("Quiz").waitFor()
  for (const q of course.quiz) {
    await page.getByRole("group", { name: q.question }).getByText(q.options[q.correctAnswer], { exact: true }).click()
  }
  await page.getByRole("button", { name: "Submit answers" }).click()
  assert.match(await page.getByTestId("quiz-score").innerText(), /100%/)
  assert.match(await progress.innerText(), /^100%/)
  step("the remaining lessons and the quiz work offline")

  await page.reload()
  await heading("Quiz").waitFor()
  assert.match(await progress.innerText(), /^100%/)
  step("progress made offline is there after another offline reload")

  await page.goto(`${base}/learn/2`)
  assert.equal(new URL(page.url()).pathname, "/offline")
  await page.getByText("That page is not saved on this device").waitFor()
  await page.getByRole("heading", { name: course.title }).waitFor()
  await page.getByRole("link", { name: "Open", exact: true }).click()
  await heading("Quiz").waitFor()
  step("a page that is not saved leads to the list of saved pages, and the saved course opens from it")

  await page.getByRole("link", { name: "Dashboard", exact: true }).first().click()
  await page.waitForURL("**/offline?missing=%2Fdashboard")
  step("a link inside the site does the same")

  await startServer()
  await context.setOffline(false)

  await page.goto(`${base}/certificate/${course.id}`)
  await heading("Record of Completion").waitFor()
  await page.getByRole("textbox", { name: "Name on the record" }).fill("Test Learner")
  await page.reload()
  await page.getByText("Test Learner").waitFor()
  await page.goto(`${base}/certificate/2`)
  await heading(`${courses[1].title} is not finished yet`).waitFor()
  step("back online, only the finished course has a record")

  await page.goto(`${base}/offline`)
  await page.getByRole("button", { name: `Remove ${course.title}` }).click()
  await page.getByText("Nothing is saved yet").waitFor()
  assert.equal(await page.evaluate(() => caches.has("educhain-saved:/learn/1")), false)
  step("a saved course can be removed")

  assert.deepEqual(errors, [])
  step("no script errors during the whole run")
} finally {
  await browser?.close()
  server?.kill("SIGKILL")
}
