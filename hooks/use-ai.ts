"use client"

import { useEffect, useState } from "react"
import type { AIRequest } from "@/lib/ai"
import type { QuizQuestion } from "@/lib/courses"

let check: Promise<boolean> | null = null

/** True when the server has a key. The answer is asked for once per visit. */
export function useAIAvailable() {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    check ??= fetch("/api/ai")
      .then((response) => response.json())
      .then((data) => data.available === true)
      .catch(() => {
        check = null // Ask again later, for example when the connection is back.
        return false
      })
    check.then(setAvailable)
  }, [])
  return available
}

export async function askAI(request: AIRequest): Promise<{ text?: string; questions?: QuizQuestion[] }> {
  let response: Response
  try {
    response = await fetch("/api/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    })
  } catch {
    throw new Error("There is no connection. Try again when you are online.")
  }
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || "The AI service did not answer.")
  return data
}
