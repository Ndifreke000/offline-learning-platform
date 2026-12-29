"use client"

import { useEffect, useState } from "react"
import { Wifi, WifiOff } from "lucide-react"
import { useConnection } from "@/components/connection/connection-provider"
import { DownloadsSection } from "@/components/downloads/downloads-section"

export default function OfflinePage() {
  const { isOnline } = useConnection()
  const [missing, setMissing] = useState<string | null>(null)

  useEffect(() => {
    setMissing(new URLSearchParams(window.location.search).get("missing"))
  }, [])

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Offline Learning</h1>
          <p className="text-muted-foreground">Open the courses and pages you saved. Your progress stays on this device.</p>
        </div>
        <p className="flex items-center gap-2 text-sm" data-testid="connection-status">
          {isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4 text-destructive" />}
          {isOnline ? "Connected" : "No connection"}
        </p>
      </div>

      {missing && !isOnline && (
        <p className="mb-6 rounded-md border border-destructive p-4 text-sm" role="status">
          That page is not saved on this device, so it needs a connection. Here is what you can open now.
        </p>
      )}

      <DownloadsSection />
    </div>
  )
}
