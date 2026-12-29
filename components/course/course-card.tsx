import Link from "next/link"
import { BookOpen, Clock, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { readingMinutes, type Course } from "@/lib/courses"

const dot = { Beginner: "text-green-500", Intermediate: "text-yellow-500", Advanced: "text-red-500" }

export function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="overflow-hidden flex flex-col hover:shadow-lg transition-all">
      <div className="aspect-video w-full bg-muted flex items-center justify-center">
        <span className="text-8xl" aria-hidden>
          {course.emoji}
        </span>
      </div>
      <CardHeader className="flex-1">
        <div className="mb-2">
          <Badge variant="outline" className="gap-1">
            <span className={dot[course.difficulty]} aria-hidden>
              ●
            </span>
            {course.difficulty}
          </Badge>
        </div>
        <CardTitle>{course.title}</CardTitle>
        <CardDescription>{course.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="flex items-center text-sm text-muted-foreground">
          <Clock className="mr-1 h-4 w-4" />
          {course.lessons.length} lessons and a quiz, about {readingMinutes(course)} minutes of reading
        </p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" size="sm" asChild>
          <Link href={`/courses/${course.id}`}>
            <FileText className="mr-2 h-4 w-4" />
            Learn More
          </Link>
        </Button>
        <Button size="sm" asChild>
          <Link href={`/learn/${course.id}`}>
            <BookOpen className="mr-2 h-4 w-4" />
            Start Course
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
