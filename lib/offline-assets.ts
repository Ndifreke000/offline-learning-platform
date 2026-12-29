/** Every build file that a page's HTML refers to, as absolute paths. */
export function findPageAssets(html: string): string[] {
  const found = new Set<string>()
  // Script and style tags use /_next/static/..., the page data inside inline scripts uses static/chunks/...
  for (const [match] of html.matchAll(/(?:\/_next\/)?static\/(?:chunks|css|media)\/[^"'\\\s<>)]+/g)) {
    const path = match.replaceAll("&amp;", "&")
    found.add(path.startsWith("/_next/") ? path : `/_next/${path}`)
  }
  return [...found]
}

/** Files such as fonts that a stylesheet refers to. */
export function findCssAssets(css: string, cssUrl: string): string[] {
  const found = new Set<string>()
  for (const [, target] of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    if (!target.startsWith("data:")) found.add(new URL(target, cssUrl).pathname)
  }
  return [...found]
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
