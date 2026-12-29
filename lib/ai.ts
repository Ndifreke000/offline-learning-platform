// Turns a request into a prompt. The browser sends only ids, never free text,
// so the server's key cannot be used as a general chat service.

import { getCourse, type QuizQuestion } from "./courses.ts"
import { articles } from "./articles.ts"
import { industries } from "./industries.ts"

export type AIRequest =
  | { kind: "explain"; courseId: string; concept: string }
  | { kind: "quiz"; courseId: string }
  | { kind: "use-case"; industry: string }
  | { kind: "translate"; courseId: string; lessonId: string }
  | { kind: "translate-article"; articleId: string }

const audience = "Write for an adult in Northern Nigeria who is new to technology. Use short sentences and simple words."

/** Returns null when the request is not one of the allowed ones. */
export function buildPrompt(input: unknown): string | null {
  if (typeof input !== "object" || input === null) return null
  const request = input as Record<string, unknown>
  const text = (key: string) => (typeof request[key] === "string" ? (request[key] as string) : "")

  switch (request.kind) {
    case "explain": {
      const concept = getCourse(text("courseId"))?.concepts.find((c) => c === text("concept"))
      return concept
        ? `Explain "${concept}" as it is used in blockchain technology. ${audience} Use one example from daily life there. Use at most 200 words of plain text without headings.`
        : null
    }
    case "quiz": {
      const course = getCourse(text("courseId"))
      return course
        ? `Write 5 quiz questions that can be answered from the lessons below. ${audience} Reply with JSON only, in this form: {"questions":[{"question":"","options":["","","",""],"correctAnswer":0,"explanation":""}]}. correctAnswer is the index of the right option.\n\n${course.lessons.map((l) => l.body).join("\n\n")}`
        : null
    }
    case "use-case": {
      const industry = industries.find((i) => i.value === text("industry"))
      return industry
        ? `Describe one possible use of blockchain in ${industry.label} in Northern Nigeria. ${audience} Cover how it would work, one benefit, one risk and whether a normal database would do. Say clearly that it is an idea and not an existing project. Do not invent statistics, companies or people. Use at most 300 words of plain text.`
        : null
    }
    case "translate": {
      const lesson = getCourse(text("courseId"))?.lessons.find((l) => l.id === text("lessonId"))
      return lesson ? translation(`${lesson.title}\n\n${lesson.body}`) : null
    }
    case "translate-article": {
      const article = articles.find((a) => a.id === text("articleId"))
      return article ? translation(article.content) : null
    }
    default:
      return null
  }
}

function translation(content: string) {
  return `Translate the text below into Hausa. Keep the meaning, the paragraphs, and the "- " and "## " marks. Reply with the translation only.\n\n${content}`
}

/** Reads a quiz from a model answer. Returns null unless every question is usable. */
export function parseQuiz(answer: string): QuizQuestion[] | null {
  const json = answer.match(/\{[\s\S]*\}/)?.[0]
  if (!json) return null
  try {
    const questions = JSON.parse(json).questions
    if (!Array.isArray(questions) || questions.length === 0 || questions.length > 10) return null
    const valid = questions.every(
      (q) =>
        typeof q?.question === "string" &&
        typeof q.explanation === "string" &&
        Array.isArray(q.options) &&
        q.options.length >= 2 &&
        q.options.every((o: unknown) => typeof o === "string") &&
        Number.isInteger(q.correctAnswer) &&
        q.correctAnswer >= 0 &&
        q.correctAnswer < q.options.length,
    )
    return valid
      ? questions.map(({ question, options, correctAnswer, explanation }) => ({ question, options, correctAnswer, explanation }))
      : null
  } catch {
    return null
  }
}

/** A small limiter kept in memory. Each server instance counts on its own. */
export function createLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>()
  return (key: string, now = Date.now()) => {
    for (const [k, times] of hits) if (times[times.length - 1] <= now - windowMs) hits.delete(k)
    const recent = (hits.get(key) ?? []).filter((t) => t > now - windowMs)
    if (recent.length >= max) return false
    hits.set(key, [...recent, now])
    return true
  }
}
