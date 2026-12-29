import { NextResponse } from "next/server"
import { buildPrompt, createLimiter, parseQuiz } from "@/lib/ai"

// The key stays on the server. Without it the site still works, and the AI buttons are not shown.
export const dynamic = "force-dynamic"

const MAX_BODY = 1000
const perVisitor = createLimiter(10, 60_000)
const perServer = createLimiter(60, 60_000)

const fail = (status: number, error: string) => NextResponse.json({ error }, { status })

export function GET() {
  return NextResponse.json({ available: Boolean(process.env.GEMINI_API_KEY) })
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403, "Requests from other sites are not allowed.")

  const raw = await request.text()
  if (raw.length > MAX_BODY) return fail(413, "The request is too large.")

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return fail(400, "The request is not valid JSON.")
  }
  const prompt = buildPrompt(body)
  if (!prompt) return fail(400, "Unknown request.")

  const key = process.env.GEMINI_API_KEY
  if (!key) return fail(503, "AI help is not set up on this site.")

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  if (!perVisitor(visitor) || !perServer("all")) return fail(429, "Too many requests. Wait a minute and try again.")

  const model = process.env.GEMINI_MODEL || "gemini-flash-latest"
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 4096 },
        }),
        signal: AbortSignal.timeout(25_000),
      },
    )
    if (!response.ok) {
      console.error("Gemini answered", response.status)
      return fail(502, "The AI service did not answer. Try again later.")
    }
    const data = await response.json()
    const parts: { text?: string }[] = data.candidates?.[0]?.content?.parts ?? []
    const text = parts.map((part) => part.text ?? "").join("").trim()
    if (!text) return fail(502, "The AI service sent an empty answer.")

    if ((body as { kind: string }).kind === "quiz") {
      const questions = parseQuiz(text)
      return questions ? NextResponse.json({ questions }) : fail(502, "The AI service sent a quiz that cannot be used.")
    }
    return NextResponse.json({ text })
  } catch (error) {
    console.error("Gemini request failed:", error instanceof Error ? error.name : "unknown error")
    return fail(502, "The AI service did not answer. Try again later.")
  }
}
