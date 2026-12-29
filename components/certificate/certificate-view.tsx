"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { useProgress } from "@/hooks/use-progress"
import type { Course } from "@/lib/courses"
import { isComplete, PASS_MARK, percentDone } from "@/lib/progress"

/** A personal record made from the progress in this browser. Nobody else has checked it. */
export function CertificateView({ course }: { course: Course }) {
  const { progress } = useProgress()
  const entry = progress.courses[course.id]
  const [name, setName] = useLocalStorage("educhain-name", "")

  if (!isComplete(course, entry)) {
    return (
      <div className="container py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold">{course.title} is not finished yet</h1>
        <p className="text-muted-foreground">
          You are at {percentDone(course, entry)}%. Read every lesson and score {PASS_MARK}% or more in the quiz.
        </p>
        <Button asChild>
          <Link href={`/learn/${course.id}`}>Go to the course</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container py-8 flex flex-col items-center">
      <Card className="w-full max-w-3xl border-4 border-primary/20">
        <CardContent className="p-8 md:p-12 text-center space-y-4">
          <div className="mx-auto h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold">Record of Completion</h1>
          <p className="text-2xl md:text-4xl font-bold break-words">{name || "Learner"}</p>
          <p className="text-muted-foreground">
            read all {course.lessons.length} lessons and passed the quiz ({entry.bestScore}%) in
          </p>
          <p className="text-xl md:text-2xl font-bold">{course.title}</p>
          {entry.completedAt && (
            <p className="text-muted-foreground">
              on {new Date(entry.completedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          )}
          <p className="pt-6 border-t text-sm text-muted-foreground">
            A personal record made in this browser. It is not a certificate from a school, and it is not on a blockchain.
          </p>
        </CardContent>
      </Card>

      <div className="mt-6 w-full max-w-3xl flex flex-col md:flex-row gap-4 print:hidden">
        <Input
          aria-label="Name on the record"
          placeholder="Name to show. It stays in this browser."
          maxLength={60}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <Button onClick={() => window.print()}>
          <Printer className="mr-2 h-4 w-4" />
          Print or save as PDF
        </Button>
      </div>
    </div>
  )
}
