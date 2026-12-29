"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Award, CheckCircle, FileText, HelpCircle, Lightbulb, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CourseQuiz } from "@/components/course/course-quiz"
import { LanguageToggle, MachineTranslationNote } from "@/components/language-toggle"
import { RichText } from "@/components/rich-text"
import { SaveOfflineButton } from "@/components/downloads/save-offline-button"
import { useConnection } from "@/components/connection/connection-provider"
import { useToast } from "@/components/ui/use-toast"
import { askAI, useAIAvailable } from "@/hooks/use-ai"
import { readProgress, useProgress } from "@/hooks/use-progress"
import type { Course } from "@/lib/courses"
import { completeLesson, isComplete, openLesson, PASS_MARK, percentDone } from "@/lib/progress"

const QUIZ = "quiz"

export function LessonView({ course }: { course: Course }) {
  const { progress, change } = useProgress()
  const entry = progress.courses[course.id]
  const [step, setStep] = useState(course.lessons[0].id)
  const [hausa, setHausa] = useState<string | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Continue where the learner stopped. Storage is read here because it is not available on the server.
  useEffect(() => {
    const last = readProgress().courses[course.id]?.lastLesson
    if (last && (last === QUIZ || course.lessons.some((l) => l.id === last))) setStep(last)
  }, [course])

  const go = (next: string) => {
    setStep(next)
    setHausa(null)
    change((p) => openLesson(p, course, next))
    heading.current?.focus()
    window.scrollTo({ top: 0 })
  }

  const index = course.lessons.findIndex((l) => l.id === step)
  const lesson = index === -1 ? null : course.lessons[index]
  const percent = percentDone(course, entry)
  const finished = isComplete(course, entry)
  const passed = (entry?.bestScore ?? 0) >= PASS_MARK

  const steps = [
    ...course.lessons.map((l, i) => ({
      id: l.id,
      title: l.title,
      mark: String(i + 1),
      done: entry?.completed.includes(l.id) ?? false,
    })),
    { id: QUIZ, title: "Quiz", mark: "?", done: passed },
  ]

  const finishLesson = () => {
    if (!lesson) return
    change((p) => completeLesson(p, course, lesson.id))
    go(course.lessons[index + 1]?.id ?? QUIZ)
  }

  return (
    <div className="container py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-72 shrink-0">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{course.title}</CardTitle>
              <CardDescription data-testid="progress-text">{percent}% done</CardDescription>
              <div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
                <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <nav aria-label="Lessons" className="space-y-1 p-4 pt-0">
                {steps.map((item) => (
                  <Button
                    key={item.id}
                    variant={item.id === step ? "default" : "ghost"}
                    aria-current={item.id === step ? "step" : undefined}
                    className="w-full justify-start h-auto py-2 text-left whitespace-normal"
                    size="sm"
                    onClick={() => go(item.id)}
                  >
                    {item.done ? (
                      <CheckCircle className="mr-2 h-4 w-4 shrink-0" aria-label="Done" />
                    ) : (
                      <span className="w-4 h-4 rounded-full border mr-2 inline-flex shrink-0 items-center justify-center text-xs">
                        {item.mark}
                      </span>
                    )}
                    {item.title}
                  </Button>
                ))}
              </nav>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-3 border-t p-4">
              <SaveOfflineButton path={`/learn/${course.id}`} title={course.title} type="course" />
              {finished && (
                <Button size="sm" asChild>
                  <Link href={`/certificate/${course.id}`}>
                    <Award className="mr-2 h-4 w-4" />
                    Completion record
                  </Link>
                </Button>
              )}
              <p className="text-xs text-muted-foreground">Progress is kept in this browser only.</p>
            </CardFooter>
          </Card>
        </div>

        <Card className="flex-1 min-w-0">
          <CardHeader>
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <CardDescription className="flex items-center gap-1">
                  {lesson ? <FileText className="h-4 w-4" /> : <HelpCircle className="h-4 w-4" />}
                  {lesson ? `Lesson ${index + 1} of ${course.lessons.length}` : "Check what you know"}
                </CardDescription>
                <h1 ref={heading} tabIndex={-1} className="text-2xl font-bold mt-1 outline-none">
                  {lesson ? lesson.title : "Quiz"}
                </h1>
              </div>
              {lesson && (
                <LanguageToggle
                  key={lesson.id}
                  request={{ kind: "translate", courseId: course.id, lessonId: lesson.id }}
                  isHausa={hausa !== null}
                  onChange={setHausa}
                />
              )}
            </div>
          </CardHeader>
          <CardContent>
            {lesson ? (
              <>
                {hausa && <MachineTranslationNote />}
                <RichText text={hausa ?? lesson.body} lang={hausa ? "ha" : "en"} />
              </>
            ) : (
              <CourseQuiz course={course} />
            )}
            {lesson && <Explain course={course} />}
          </CardContent>
          <CardFooter className="flex justify-between border-t pt-6">
            <Button
              variant="outline"
              disabled={index === 0}
              onClick={() => go(lesson ? course.lessons[index - 1].id : course.lessons[course.lessons.length - 1].id)}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>
            {lesson && (
              <Button onClick={finishLesson}>
                {entry?.completed.includes(lesson.id) ? "Next" : "Mark as read"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

/** Extra AI help. It is not shown when the server has no key, because the lessons do not depend on it. */
function Explain({ course }: { course: Course }) {
  const available = useAIAvailable()
  const { isOnline } = useConnection()
  const { toast } = useToast()
  const [loading, setLoading] = useState<string | null>(null)
  const [result, setResult] = useState<{ concept: string; text: string } | null>(null)

  if (!available) return null

  const explain = async (concept: string) => {
    setLoading(concept)
    try {
      const { text } = await askAI({ kind: "explain", courseId: course.id, concept })
      if (text) setResult({ concept, text })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "No explanation",
        description: error instanceof Error ? error.message : "Try again later.",
      })
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="border-t mt-8 pt-6">
      <h2 className="text-lg font-bold mb-4 flex items-center">
        <Lightbulb className="mr-2 h-5 w-5 text-primary" />
        Ask for a simpler explanation
      </h2>
      <div className="flex flex-wrap gap-2">
        {course.concepts.map((concept) => (
          <Button
            key={concept}
            variant="outline"
            size="sm"
            disabled={!isOnline || loading !== null}
            onClick={() => explain(concept)}
          >
            {loading === concept && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {concept}
          </Button>
        ))}
      </div>
      {result && (
        <div className="mt-4 p-4 bg-primary/5 rounded-lg border">
          <h3 className="font-bold mb-2">{result.concept}</h3>
          <RichText text={result.text} />
          <p className="mt-3 text-xs text-muted-foreground">Written by AI. It can be wrong.</p>
        </div>
      )}
    </div>
  )
}
