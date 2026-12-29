"use client"

import type React from "react"
import { createContext, useContext } from "react"
import { useLocalStorage } from "@/hooks/use-local-storage"

// A demonstration only. It makes up an address and connects to no wallet and no network.

type WalletContextType = {
  address: string | null
  isConnected: boolean
  connect: () => void
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useLocalStorage<string | null>("educhain-demo-wallet", null)

  const connect = () => {
    const bytes = crypto.getRandomValues(new Uint8Array(4))
    setAddress("demo-" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(""))
  }

  return (
    <WalletContext.Provider
      value={{ address, isConnected: Boolean(address), connect, disconnect: () => setAddress(null) }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
