"use client"

import { useEffect, useState } from "react"
import { listSaved, onSavedChange, type SavedItem } from "@/lib/offline"

/** Pages saved in this browser. It is null until the first check has finished. */
export function useSaved(): SavedItem[] | null {
  const [items, setItems] = useState<SavedItem[] | null>(null)

  useEffect(() => {
    let active = true
    const load = () => {
      listSaved()
        .catch(() => [])
        .then((next) => active && setItems(next))
    }
    load()
    const stop = onSavedChange(load)
    return () => {
      active = false
      stop()
    }
  }, [])

  return items
}
