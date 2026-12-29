"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { startOffline } from "@/lib/offline"

const ConnectionContext = createContext<{ isOnline: boolean } | undefined>(undefined)

export function ConnectionProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(true)

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine)
    update()
    window.addEventListener("online", update)
    window.addEventListener("offline", update)

    // Lists written by an older version that only pretended to save content.
    try {
      for (const key of ["downloaded-items", "educhain-downloads", "lastSynced"]) localStorage.removeItem(key)
    } catch {
      // Storage is blocked. There is nothing to clean.
    }

    startOffline().catch((error) => console.warn("Offline reading could not be prepared:", error))

    return () => {
      window.removeEventListener("online", update)
      window.removeEventListener("offline", update)
    }
  }, [])

  return <ConnectionContext.Provider value={{ isOnline }}>{children}</ConnectionContext.Provider>
}

export function useConnection() {
  const context = useContext(ConnectionContext)
  if (context === undefined) {
    throw new Error("useConnection must be used within a ConnectionProvider")
  }
  return context
}
