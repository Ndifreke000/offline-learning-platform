// Learning progress. It lives in this browser's localStorage and is never sent anywhere.

export const PROGRESS_KEY = "educhain-progress"
export const PASS_MARK = 70

export type CourseProgress = {
  completed: string[]
  lastLesson?: string
  bestScore?: number
  completedAt?: string
  updatedAt: string
}

export type Progress = { version: 1; courses: Record<string, CourseProgress> }

type CourseShape = { id: string; lessons: { id: string }[] }

export const emptyProgress: Progress = { version: 1, courses: {} }

/** Read stored text. Damaged or unknown data gives an empty record instead of an error. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress
  try {
    const data = JSON.parse(raw)
    if (data?.version !== 1 || typeof data.courses !== "object" || data.courses === null) return emptyProgress
    const courses: Progress["courses"] = {}
    for (const [id, value] of Object.entries(data.courses as Record<string, any>)) {
      if (!value || !Array.isArray(value.completed)) continue
      courses[id] = {
        completed: value.completed.filter((lesson: unknown) => typeof lesson === "string"),
        lastLesson: typeof value.lastLesson === "string" ? value.lastLesson : undefined,
        bestScore: typeof value.bestScore === "number" ? value.bestScore : undefined,
        completedAt: typeof value.completedAt === "string" ? value.completedAt : undefined,
        updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : new Date(0).toISOString(),
      }
    }
    return { version: 1, courses }
  } catch {
    return emptyProgress
  }
}

export function isComplete(course: CourseShape, entry?: CourseProgress): boolean {
  if (!entry) return false
  return course.lessons.every((l) => entry.completed.includes(l.id)) && (entry.bestScore ?? 0) >= PASS_MARK
}

/** Share of the course that is done. The quiz counts as one step beside the lessons. */
export function percentDone(course: CourseShape, entry?: CourseProgress): number {
  if (!entry) return 0
  const lessons = course.lessons.filter((l) => entry.completed.includes(l.id)).length
  const quiz = (entry.bestScore ?? 0) >= PASS_MARK ? 1 : 0
  return Math.round(((lessons + quiz) / (course.lessons.length + 1)) * 100)
}

function update(progress: Progress, course: CourseShape, change: Partial<CourseProgress>, now: Date): Progress {
  const old = progress.courses[course.id] ?? { completed: [], updatedAt: "" }
  const next: CourseProgress = { ...old, ...change, updatedAt: now.toISOString() }
  if (!next.completedAt && isComplete(course, next)) next.completedAt = now.toISOString()
  return { version: 1, courses: { ...progress.courses, [course.id]: next } }
}

export function openLesson(progress: Progress, course: CourseShape, lessonId: string, now = new Date()): Progress {
  if (progress.courses[course.id]?.lastLesson === lessonId) return progress
  return update(progress, course, { lastLesson: lessonId }, now)
}

export function completeLesson(progress: Progress, course: CourseShape, lessonId: string, now = new Date()): Progress {
  const completed = progress.courses[course.id]?.completed ?? []
  if (completed.includes(lessonId) || !course.lessons.some((l) => l.id === lessonId)) return progress
  return update(progress, course, { completed: [...completed, lessonId] }, now)
}

export function recordQuiz(progress: Progress, course: CourseShape, score: number, now = new Date()): Progress {
  const best = progress.courses[course.id]?.bestScore ?? 0
  return update(progress, course, { bestScore: Math.max(best, score) }, now)
}

export function scoreQuiz(questions: { correctAnswer: number }[], answers: Record<number, number>): number {
  if (questions.length === 0) return 0
  const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length
  return Math.round((correct / questions.length) * 100)
}
