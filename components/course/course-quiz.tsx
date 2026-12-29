"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle, Loader2, Sparkles, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConnection } from "@/components/connection/connection-provider"
import { useToast } from "@/components/ui/use-toast"
import { askAI, useAIAvailable } from "@/hooks/use-ai"
import { useProgress } from "@/hooks/use-progress"
import type { Course, QuizQuestion } from "@/lib/courses"
import { isComplete, PASS_MARK, recordQuiz, scoreQuiz } from "@/lib/progress"
import { cn } from "@/lib/utils"

/** The built-in quiz works without a network. Extra AI questions are for practice and never change the score. */
export function CourseQuiz({ course }: { course: Course }) {
  const { progress, change } = useProgress()
  const entry = progress.courses[course.id]
  const { isOnline } = useConnection()
  const { toast } = useToast()
  const aiAvailable = useAIAvailable()

  const [practice, setPractice] = useState<QuizQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [score, setScore] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const questions = practice ?? course.quiz
  const submitted = score !== null

  const start = (next: QuizQuestion[] | null) => {
    setPractice(next)
    setAnswers({})
    setScore(null)
  }

  const submit = () => {
    const result = scoreQuiz(questions, answers)
    setScore(result)
    if (!practice) change((p) => recordQuiz(p, course, result))
  }

  const loadPractice = async () => {
    setLoading(true)
    try {
      const { questions: extra } = await askAI({ kind: "quiz", courseId: course.id })
      if (extra) start(extra)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "No extra questions",
        description: error instanceof Error ? error.message : "Try again later.",
      })
    } finally {
      setLoading(false)
    }
  }

  const unread = course.lessons.filter((l) => !entry?.completed.includes(l.id)).length

  return (
    <div className="space-y-8">
      <p className="text-sm text-muted-foreground">
        {practice
          ? "Practice questions written by AI. They can be wrong and do not count towards your progress."
          : `${questions.length} questions. You pass with ${PASS_MARK}%.`}
        {!practice && entry?.bestScore !== undefined && ` Your best score is ${entry.bestScore}%.`}
      </p>

      {questions.map((question, q) => (
        <fieldset key={`${practice ? "ai" : "quiz"}-${q}`} className="space-y-2" disabled={submitted}>
          <legend className="font-medium mb-2">
            {q + 1}. {question.question}
          </legend>
          {question.options.map((option, o) => {
            const chosen = answers[q] === o
            const right = o === question.correctAnswer
            return (
              <label
                key={o}
                className={cn(
                  "flex items-center gap-3 p-3 border rounded-md",
                  !submitted && "cursor-pointer hover:bg-muted",
                  chosen && !submitted && "border-primary bg-primary/10",
                  submitted && right && "border-green-600 bg-green-50 dark:bg-green-900/20",
                  submitted && chosen && !right && "border-red-600 bg-red-50 dark:bg-red-900/20",
                )}
              >
                <input
                  type="radio"
                  name={`question-${q}`}
                  checked={chosen}
                  onChange={() => setAnswers({ ...answers, [q]: o })}
                  className="accent-primary"
                />
                <span className="flex-1">{option}</span>
                {submitted && right && <CheckCircle className="h-4 w-4 text-green-600" aria-label="Right answer" />}
                {submitted && chosen && !right && <XCircle className="h-4 w-4 text-red-600" aria-label="Your answer" />}
              </label>
            )
          })}
          {submitted && <p className="text-sm p-3 bg-muted rounded-md">{question.explanation}</p>}
        </fieldset>
      ))}

      {submitted ? (
        <div className="p-4 rounded-md border text-center space-y-4" role="status">
          <h2 className="text-xl font-bold" data-testid="quiz-score">
            Your score: {score}%
          </h2>
          {!practice && (
            <p>
              {score >= PASS_MARK
                ? unread > 0
                  ? `You passed. Mark ${unread} more ${unread === 1 ? "lesson" : "lessons"} as read to finish the course.`
                  : "You passed and finished the course."
                : "Read the explanations above, then try again."}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={() => start(null)}>
              {practice ? "Back to the course quiz" : "Try again"}
            </Button>
            {isComplete(course, entry) && (
              <Button asChild>
                <Link href={`/certificate/${course.id}`}>See your completion record</Link>
              </Button>
            )}
          </div>
        </div>
      ) : (
        <Button className="w-full" onClick={submit} disabled={Object.keys(answers).length !== questions.length}>
          Submit answers
        </Button>
      )}

      {aiAvailable && (
        <Button variant="ghost" size="sm" onClick={loadPractice} disabled={loading || !isOnline}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          More practice questions (AI)
        </Button>
      )}
    </div>
  )
}
