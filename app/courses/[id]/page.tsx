import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookOpen, CheckCircle, Clock, HelpCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CourseCard } from "@/components/course/course-card"
import { SaveOfflineButton } from "@/components/downloads/save-offline-button"
import { courses, getCourse, readingMinutes } from "@/lib/courses"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return courses.map((course) => ({ id: course.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = getCourse((await params).id)
  return { title: course ? `${course.title} - BlockLearn` : "BlockLearn", description: course?.description }
}

export default async function CourseDetailsPage({ params }: Props) {
  const course = getCourse((await params).id)
  if (!course) notFound()

  // Same category first, then the rest in order.
  const related = courses
    .filter((other) => other.id !== course.id)
    .sort((a, b) => Number(b.category === course.category) - Number(a.category === course.category))
    .slice(0, 3)

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-4">
            <span className="text-6xl" aria-hidden>
              {course.emoji}
            </span>
            <div>
              <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
              <p className="text-muted-foreground">{course.description}</p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>What You Will Learn</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Lessons</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-3">
                {course.lessons.map((lesson, index) => (
                  <li key={lesson.id} className="flex items-center">
                    <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mr-2 shrink-0 text-xs font-medium text-primary">
                      {index + 1}
                    </span>
                    {lesson.title}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        <Card className="self-start">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">Free</CardTitle>
                <CardDescription>No account needed</CardDescription>
              </div>
              <Badge variant="outline">{course.difficulty}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="flex items-center">
              <BookOpen className="h-4 w-4 text-muted-foreground mr-2" />
              {course.lessons.length} lessons
            </p>
            <p className="flex items-center">
              <Clock className="h-4 w-4 text-muted-foreground mr-2" />
              About {readingMinutes(course)} minutes of reading
            </p>
            <p className="flex items-center">
              <HelpCircle className="h-4 w-4 text-muted-foreground mr-2" />
              {course.quiz.length} quiz questions
            </p>
            <Button className="w-full" asChild>
              <Link href={`/learn/${course.id}`}>Start Learning</Link>
            </Button>
            <SaveOfflineButton path={`/learn/${course.id}`} title={course.title} type="course" className="w-full" />
          </CardContent>
        </Card>
      </div>

      <h2 className="text-2xl font-bold mt-12 mb-6">Related Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {related.map((other) => (
          <CourseCard key={other.id} course={other} />
        ))}
      </div>
    </div>
  )
}
