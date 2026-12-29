"use client"

import { useState } from "react"
import { Check, Download, Loader2 } from "lucide-react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { useConnection } from "@/components/connection/connection-provider"
import { useToast } from "@/components/ui/use-toast"
import { useSaved } from "@/hooks/use-saved"
import { savePage, type SavedType } from "@/lib/offline"
import { formatBytes } from "@/lib/offline-assets"

interface SaveOfflineButtonProps extends Omit<ButtonProps, "type"> {
  path: string
  title: string
  type: SavedType
}

export function SaveOfflineButton({ path, title, type, ...props }: SaveOfflineButtonProps) {
  const { isOnline } = useConnection()
  const { toast } = useToast()
  const saved = useSaved()?.find((item) => item.path === path)
  const [isSaving, setIsSaving] = useState(false)

  const save = async () => {
    setIsSaving(true)
    try {
      const item = await savePage({ path, title, type })
      toast({ title: "Saved for offline reading", description: `${title} uses ${formatBytes(item.bytes)} on this device.` })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Not saved",
        description: error instanceof Error ? error.message : "Check your connection and try again.",
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Button variant="outline" size="sm" {...props} onClick={save} disabled={isSaving || !isOnline || Boolean(saved)}>
      {isSaving ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : saved ? (
        <Check className="mr-2 h-4 w-4" />
      ) : (
        <Download className="mr-2 h-4 w-4" />
      )}
      {isSaving ? "Saving..." : saved ? "Saved offline" : "Save offline"}
    </Button>
  )
}
