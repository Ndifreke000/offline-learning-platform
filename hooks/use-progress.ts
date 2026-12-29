"use client"

import { useCallback, useSyncExternalStore } from "react"
import { emptyProgress, parseProgress, PROGRESS_KEY, type Progress } from "@/lib/progress"

const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cached: Progress = emptyProgress

export function readProgress(): Progress {
  let raw: string | null = null
  try {
    raw = localStorage.getItem(PROGRESS_KEY)
  } catch {
    return cached // Storage is blocked: progress lasts until the page closes.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cached = parseProgress(raw)
  }
  return cached
}

function write(next: Progress) {
  cached = next
  try {
    const raw = JSON.stringify(next)
    localStorage.setItem(PROGRESS_KEY, raw)
    cachedRaw = raw
  } catch (error) {
    console.error("Progress could not be saved in this browser:", error)
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === PROGRESS_KEY || event.key === null) listener()
  }
  listeners.add(listener)
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

/** Progress shared by every component and every open tab. */
export function useProgress() {
  const progress = useSyncExternalStore(subscribe, readProgress, () => emptyProgress)
  const change = useCallback((fn: (progress: Progress) => Progress) => {
    const before = readProgress()
    const after = fn(before)
    if (after !== before) write(after)
  }, [])
  return { progress, change }
}
