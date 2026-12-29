"use client"

import Link from "next/link"
import { Award, BookOpen, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DownloadsSection } from "@/components/downloads/downloads-section"
import { useProgress } from "@/hooks/use-progress"
import { courses } from "@/lib/courses"
import { isComplete, percentDone } from "@/lib/progress"

export default function DashboardPage() {
  const { progress } = useProgress()
  const started = courses
    .filter((course) => progress.courses[course.id])
    .sort((a, b) => progress.courses[b.id].updatedAt.localeCompare(progress.courses[a.id].updatedAt))
  const finished = started.filter((course) => isComplete(course, progress.courses[course.id]))
  const lessonsRead = started.reduce((sum, course) => sum + progress.courses[course.id].completed.length, 0)

  const stats = [
    { label: "Courses started", value: started.length, icon: <BookOpen className="h-5 w-5 mr-2 text-primary" /> },
    { label: "Lessons read", value: lessonsRead, icon: <HelpCircle className="h-5 w-5 mr-2 text-info" /> },
    { label: "Courses finished", value: finished.length, icon: <Award className="h-5 w-5 mr-2 text-accent" /> },
  ]

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        Your own progress, kept in this browser. Clearing the browser data removes it, and it does not move to another
        device.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="flex items-center">
                {stat.icon}
                {stat.value}
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="courses">
        <TabsList>
          <TabsTrigger value="courses">My Courses</TabsTrigger>
          <TabsTrigger value="records">Completion Records</TabsTrigger>
          <TabsTrigger value="downloads">Saved Offline</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6 space-y-4">
          {started.length === 0 && <Empty text="You have not started a course yet." />}
          {started.map((course) => {
            const percent = percentDone(course, progress.courses[course.id])
            return (
              <Card key={course.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <h2 className="font-medium">{course.title}</h2>
                      <p className="text-sm text-muted-foreground">
                        Last opened {new Date(progress.courses[course.id].updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Button size="sm" asChild>
                      <Link href={`/learn/${course.id}`}>Continue</Link>
                    </Button>
                  </div>
                  <p className="text-sm mb-1">{percent}% done</p>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>

        <TabsContent value="records" className="mt-6 space-y-4">
          {finished.length === 0 && <Empty text="Read every lesson of a course and pass its quiz to get a record." />}
          {finished.map((course) => (
            <Card key={course.id}>
              <CardContent className="p-4 flex justify-between items-center gap-4">
                <span className="font-medium">{course.title}</span>
                <Button size="sm" asChild>
                  <Link href={`/certificate/${course.id}`}>View</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="downloads" className="mt-6">
          <DownloadsSection />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function Empty({ text }: { text: string }) {
  return (
    <div className="text-center py-12">
      <p className="text-muted-foreground mb-4">{text}</p>
      <Button asChild>
        <Link href="/courses">Browse courses</Link>
      </Button>
    </div>
  )
}
