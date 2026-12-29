import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { courses, getCourse } from "@/lib/courses"
import { LessonView } from "@/components/course/lesson-view"

type Props = { params: Promise<{ courseId: string }> }

// Each course is built as a complete static page, so one saved page holds all its lessons and the quiz.
export const dynamicParams = false

export function generateStaticParams() {
  return courses.map((course) => ({ courseId: course.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).courseId)
  return { title: course ? `${course.title} - BlockLearn` : "BlockLearn" }
}

export default async function CourseLearnPage({ params }: Props) {
  const course = getCourse((await params).courseId)
  if (!course) notFound()
  return <LessonView course={course} />
}
