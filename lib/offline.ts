// Saves whole pages (HTML, scripts, styles, fonts) in the browser's Cache Storage.
// public/sw.js serves them when the network is missing or too slow.
// The cache itself is the only list of downloads, so the list cannot disagree with what is stored.

import { findCssAssets, findPageAssets } from "./offline-assets"

const PREFIX = "educhain-saved:"
const META = "/__educhain-meta"
const CHANGED = "educhain-downloads-changed"
export const OFFLINE_PAGE = "/offline"

export type SavedType = "course" | "article" | "guide" | "page"
export type SavedItem = { path: string; title: string; type: SavedType; savedAt: string; bytes: number }

/** Development builds change on every edit, so saving works only in a production build. */
export function offlineProblem(): string | null {
  if (process.env.NODE_ENV !== "production") return "Saving works in the production build, not in development mode."
  if (typeof window === "undefined" || !("caches" in window) || !("serviceWorker" in navigator)) {
    return "This browser cannot save pages here. Use a recent browser over HTTPS."
  }
  return null
}

async function get(url: string): Promise<Response> {
  const response = await fetch(url, { cache: "no-cache" })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response
}

export async function savePage(page: { path: string; title: string; type: SavedType }): Promise<SavedItem> {
  const problem = offlineProblem()
  if (problem) throw new Error(problem)

  // Fetch everything first. Nothing is stored unless the page is complete.
  const pageResponse = await get(page.path)
  const html = await pageResponse.text()
  const files = new Map<string, Blob>()
  files.set(page.path, new Blob([html], { type: "text/html; charset=utf-8" }))

  const addFiles = async (paths: string[]) => {
    await Promise.all(
      paths
        .filter((path) => !files.has(path))
        .map(async (path) => {
          const known = await caches.match(path)
          files.set(path, await (known ?? (await get(path))).blob())
        }),
    )
  }

  const assets = findPageAssets(html)
  await addFiles(assets)
  for (const path of assets.filter((p) => p.split("?")[0].endsWith(".css"))) {
    const css = await files.get(path)!.text()
    await addFiles(findCssAssets(css, new URL(path, location.origin).href))
  }

  const bytes = [...files.values()].reduce((sum, blob) => sum + blob.size, 0)
  const item: SavedItem = { ...page, savedAt: new Date().toISOString(), bytes }

  const cache = await caches.open(PREFIX + page.path)
  try {
    for (const [path, blob] of files) {
      await cache.put(path, new Response(blob, { headers: { "Content-Type": blob.type } }))
    }
    await cache.put(META, new Response(JSON.stringify(item), { headers: { "Content-Type": "application/json" } }))
    for (const request of await cache.keys()) {
      const url = new URL(request.url)
      const path = url.pathname + url.search
      if (path !== META && !files.has(path)) await cache.delete(request)
    }
  } catch (error) {
    await caches.delete(PREFIX + page.path)
    throw error
  } finally {
    window.dispatchEvent(new Event(CHANGED))
  }

  // Ask the browser not to clear the saved pages when space is short. It may say no.
  navigator.storage?.persist?.().catch(() => undefined)
  return item
}

export async function removePage(path: string) {
  await caches.delete(PREFIX + path)
  window.dispatchEvent(new Event(CHANGED))
}

async function readSaved(): Promise<SavedItem[]> {
  if (offlineProblem()) return []
  const items: SavedItem[] = []
  for (const name of await caches.keys()) {
    if (!name.startsWith(PREFIX)) continue
    const meta = await (await caches.open(name)).match(META)
    if (meta) items.push(await meta.json())
  }
  return items
}

/** Pages the learner chose to save, newest first. The offline page itself is left out. */
export async function listSaved(): Promise<SavedItem[]> {
  const items = await readSaved()
  return items.filter((item) => item.path !== OFFLINE_PAGE).sort((a, b) => b.savedAt.localeCompare(a.savedAt))
}

export function onSavedChange(listener: () => void) {
  window.addEventListener(CHANGED, listener)
  return () => window.removeEventListener(CHANGED, listener)
}

/** Register the service worker, keep the offline page ready and renew saved pages after a new release. */
export async function startOffline() {
  if (offlineProblem()) return
  await navigator.serviceWorker.register("/sw.js")
  if (!navigator.onLine) return

  const saved = await readSaved()
  if (!saved.some((item) => item.path === OFFLINE_PAGE)) {
    await savePage({ path: OFFLINE_PAGE, title: "Offline learning", type: "page" })
  }
  for (const item of saved) {
    const cache = await caches.open(PREFIX + item.path)
    const old = await (await cache.match(item.path))?.text()
    const current = await (await get(item.path)).text()
    if (old !== current) await savePage(item)
  }
}
