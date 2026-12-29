import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { buildPrompt, createLimiter, parseQuiz } from "../lib/ai.ts"
import { addToWhitelist, issueCertificate, newContract, removeFromWhitelist } from "../lib/certificate-simulator.ts"
import { courses, getCourse, readingMinutes } from "../lib/courses.ts"
import { findCssAssets, findPageAssets, formatBytes } from "../lib/offline-assets.ts"
import {
  completeLesson,
  emptyProgress,
  isComplete,
  openLesson,
  parseProgress,
  percentDone,
  recordQuiz,
  scoreQuiz,
} from "../lib/progress.ts"

const first = courses[0]

test("every course has its own lessons and a usable quiz", () => {
  const bodies = courses.flatMap((c) => c.lessons.map((l) => l.body))
  assert.equal(new Set(bodies).size, bodies.length)
  assert.equal(new Set(courses.map((c) => c.id)).size, courses.length)
  for (const course of courses) {
    assert.ok(course.lessons.length >= 4 && course.quiz.length >= 5, course.title)
    assert.ok(readingMinutes(course) > 0)
    for (const q of course.quiz) {
      assert.ok(q.options[q.correctAnswer], q.question)
      assert.equal(new Set(q.options).size, q.options.length, q.question)
      assert.ok(q.explanation, q.question)
    }
  }
})

test("a course is complete only with all lessons read and the quiz passed", () => {
  let p = emptyProgress
  for (const lesson of first.lessons) p = completeLesson(p, first, lesson.id)
  assert.equal(percentDone(first, p.courses[first.id]), 80)
  assert.equal(isComplete(first, p.courses[first.id]), false)

  p = recordQuiz(p, first, 60)
  assert.equal(isComplete(first, p.courses[first.id]), false)

  p = recordQuiz(p, first, 80, new Date("2026-01-02"))
  assert.equal(isComplete(first, p.courses[first.id]), true)
  assert.equal(percentDone(first, p.courses[first.id]), 100)

  // A lower score later changes neither the best score nor the date.
  p = recordQuiz(p, first, 20, new Date("2026-03-04"))
  assert.equal(p.courses[first.id].bestScore, 80)
  assert.equal(p.courses[first.id].completedAt, "2026-01-02T00:00:00.000Z")
})

test("progress ignores repeats and unknown lessons, and keeps courses apart", () => {
  const once = completeLesson(emptyProgress, first, "1")
  assert.equal(completeLesson(once, first, "1"), once)
  assert.equal(completeLesson(once, first, "nope"), once)
  const both = openLesson(once, courses[1], "2")
  assert.deepEqual(both.courses["1"].completed, ["1"])
  assert.deepEqual(both.courses["2"].completed, [])
})

test("progress survives saving and loading, and damaged data does not crash", () => {
  const p = recordQuiz(completeLesson(emptyProgress, first, "1"), first, 40)
  assert.equal(percentDone(first, parseProgress(JSON.stringify(p)).courses["1"]), 20)
  assert.equal(parseProgress(JSON.stringify(p)).courses["1"].bestScore, 40)
  for (const bad of [null, "", "{", "null", "[]", '{"version":2}', '{"version":1,"courses":null}']) {
    assert.deepEqual(parseProgress(bad), emptyProgress)
  }
  assert.deepEqual(parseProgress('{"version":1,"courses":{"1":{"completed":[1,"2"]},"2":5}}').courses["1"].completed, ["2"])
})

test("quiz scoring", () => {
  const questions = [{ correctAnswer: 0 }, { correctAnswer: 1 }, { correctAnswer: 2 }]
  assert.equal(scoreQuiz(questions, { 0: 0, 1: 1, 2: 2 }), 100)
  assert.equal(scoreQuiz(questions, { 0: 0 }), 33)
  assert.equal(scoreQuiz([], {}), 0)
})

test("the AI route accepts only known ids", () => {
  assert.match(buildPrompt({ kind: "explain", courseId: "1", concept: "Hash" }) ?? "", /"Hash"/)
  assert.ok(buildPrompt({ kind: "quiz", courseId: "2" })?.includes(getCourse("2")!.lessons[0].body))
  assert.ok(buildPrompt({ kind: "use-case", industry: "energy" }))
  assert.ok(buildPrompt({ kind: "translate", courseId: "3", lessonId: "4" }))
  assert.ok(buildPrompt({ kind: "translate-article", articleId: "1" }))
  for (const bad of [
    null,
    "text",
    {},
    { kind: "chat", prompt: "hello" },
    { kind: "explain", courseId: "1", concept: "write my essay" },
    { kind: "quiz", courseId: "99" },
    { kind: "quiz", courseId: { toString: () => "1" } },
    { kind: "use-case", industry: "crime" },
    { kind: "translate", courseId: "1", lessonId: "9" },
  ]) {
    assert.equal(buildPrompt(bad), null)
  }
})

test("AI quizzes are checked before they are shown", () => {
  const good = { question: "Q", options: ["a", "b"], correctAnswer: 1, explanation: "E", extra: "dropped" }
  const answer = "```json\n" + JSON.stringify({ questions: [good] }) + "\n```"
  assert.deepEqual(parseQuiz(answer), [{ question: "Q", options: ["a", "b"], correctAnswer: 1, explanation: "E" }])
  assert.equal(parseQuiz("no json here"), null)
  assert.equal(parseQuiz('{"questions":[]}'), null)
  assert.equal(parseQuiz(JSON.stringify({ questions: [{ ...good, correctAnswer: 2 }] })), null)
  assert.equal(parseQuiz(JSON.stringify({ questions: [good, { question: "Q" }] })), null)
})

test("the limiter allows a number of calls in each window", () => {
  const allow = createLimiter(2, 1000)
  assert.deepEqual([allow("a", 0), allow("a", 1), allow("a", 2), allow("b", 2), allow("a", 1500)], [true, true, false, true, true])
})

test("page files are found in tags, in page data and in styles", () => {
  const html = `<link href="/_next/static/css/a.css"/><script src="/_next/static/chunks/b.js?x=1&amp;y=2"></script>
    <script>self.__next_f.push([1,"[\\"7\\",\\"static/chunks/app/c-1.js\\"]"])</script><a href="/static">x</a>`
  assert.deepEqual(findPageAssets(html), [
    "/_next/static/css/a.css",
    "/_next/static/chunks/b.js?x=1&y=2",
    "/_next/static/chunks/app/c-1.js",
  ])
  const css = `@font-face{src:url(../media/f.woff2) format("woff2")} a{background:url("data:image/png;base64,AA")}`
  assert.deepEqual(findCssAssets(css, "http://x.test/_next/static/css/a.css"), ["/_next/static/media/f.woff2"])
  assert.equal(formatBytes(500), "500 B")
  assert.equal(formatBytes(2048), "2 KB")
  assert.equal(formatBytes(1.5 * 1024 * 1024), "1.5 MB")
})

test("the playground gives the same refusals as the contract", () => {
  const source = readFileSync(new URL("../contracts/contracts/Certificate.sol", import.meta.url), "utf8")
  let state = newContract("owner")
  const refuse = (result: { ok: boolean; message: string }) => {
    assert.equal(result.ok, false)
    assert.ok(source.includes(`"${result.message.replace("Reverted: ", "")}"`), result.message)
  }
  refuse(addToWhitelist(state, "ada", "ada"))
  refuse(removeFromWhitelist(state, "ada", "ada"))
  refuse(issueCertificate(state, "ada"))
  state = addToWhitelist(state, "owner", "ada").state
  state = issueCertificate(state, "ada").state
  assert.deepEqual(state.holders, ["ada"])
  refuse(issueCertificate(state, "ada"))
})
