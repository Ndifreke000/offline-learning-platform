"use client"

import { useState } from "react"
import { Globe, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { useConnection } from "@/components/connection/connection-provider"
import { askAI, useAIAvailable } from "@/hooks/use-ai"
import type { AIRequest } from "@/lib/ai"

interface LanguageToggleProps {
  request: Extract<AIRequest, { kind: "translate" | "translate-article" }>
  isHausa: boolean
  /** Called with the Hausa text, or with null to go back to English. */
  onChange: (hausa: string | null) => void
}

/** Machine translation of a text the server already knows. It is hidden when the server has no AI key. */
export function LanguageToggle({ request, isHausa, onChange }: LanguageToggleProps) {
  const available = useAIAvailable()
  const { isOnline } = useConnection()
  const { toast } = useToast()
  const [isTranslating, setIsTranslating] = useState(false)

  if (!available) return null

  const toggle = async () => {
    if (isHausa) return onChange(null)
    setIsTranslating(true)
    try {
      const { text } = await askAI(request)
      if (text) onChange(text)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Not translated",
        description: error instanceof Error ? error.message : "Try again later.",
      })
    } finally {
      setIsTranslating(false)
    }
  }

  return (
    <Button variant="outline" size="sm" onClick={toggle} disabled={isTranslating || (!isHausa && !isOnline)}>
      {isTranslating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Globe className="mr-2 h-4 w-4" />}
      {isTranslating ? "Translating..." : isHausa ? "Show English" : "Hausa (machine translation)"}
    </Button>
  )
}

export function MachineTranslationNote() {
  return (
    <p className="mb-4 text-sm text-muted-foreground">
      Machine translation by Gemini. No Hausa speaker has checked it, so compare it with the English if something looks
      wrong.
    </p>
  )
}
