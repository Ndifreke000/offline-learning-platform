// Serves pages that the learner saved (see lib/offline.ts) when the network is missing or slow.
// This file never stores anything itself.

const SLOW_NETWORK_MS = 4000

self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()))

self.addEventListener("fetch", (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== "GET" || url.origin !== self.location.origin) return

  if (request.mode === "navigate") {
    event.respondWith(openPage(request, url))
  } else if (url.pathname.startsWith("/_next/static/")) {
    // Build files have a hash in their name, so a saved copy is never out of date.
    event.respondWith(caches.match(request.url).then((saved) => saved || fetch(request)))
  }
})

async function openPage(request, url) {
  const saved = await caches.match(url.pathname)
  const network = fetch(request)

  if (saved) {
    const slow = new Promise((resolve) => setTimeout(() => resolve(saved), SLOW_NETWORK_MS))
    const live = network.then((response) => (response.status >= 500 ? saved : response)).catch(() => saved)
    return Promise.race([live, slow])
  }

  try {
    return await network
  } catch {
    if (url.pathname !== "/offline" && (await caches.match("/offline"))) {
      return Response.redirect(new URL(`/offline?missing=${encodeURIComponent(url.pathname)}`, url), 302)
    }
    return new Response("<!doctype html><title>Offline</title><p>You are offline and this page is not saved.</p>", {
      status: 503,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    })
  }
}
