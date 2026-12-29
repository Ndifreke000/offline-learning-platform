"use client"

import Link from "next/link"
import { BookOpen, Download, FileText, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DynamicLogo } from "@/components/ui/dynamic-logo"
import { useProgress } from "@/hooks/use-progress"
import { useSaved } from "@/hooks/use-saved"
import { getCourse } from "@/lib/courses"
import { removePage } from "@/lib/offline"
import { formatBytes } from "@/lib/offline-assets"
import { percentDone } from "@/lib/progress"

export function DownloadsSection() {
  const items = useSaved()
  const { progress } = useProgress()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5" />
          Saved on this device
        </CardTitle>
        <CardDescription>
          These open without a connection. Clearing your browser data removes them. Pages share some files, so the
          total space used is less than the sum of the sizes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {items === null ? (
          <p className="text-muted-foreground py-8 text-center">Checking saved pages...</p>
        ) : items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">Nothing is saved yet. Open a course and choose "Save offline".</p>
            <Button asChild>
              <Link href="/courses">Browse courses</Link>
            </Button>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map((item) => {
              const course = item.type === "course" ? getCourse(item.path.split("/").pop() ?? "") : undefined
              return (
                <li key={item.path} className="flex items-center gap-4 p-3 rounded-lg border">
                  <DynamicLogo text={item.title} size="md" variant={course ? "primary" : "accent"} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground capitalize">
                      {course ? <BookOpen className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                      {item.type}
                      {course && <span>{percentDone(course, progress.courses[course.id])}% done</span>}
                    </div>
                    <h3 className="font-medium truncate">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">
                      Saved {new Date(item.savedAt).toLocaleDateString()}, {formatBytes(item.bytes)}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    {/* A full page load lets the service worker answer when there is no network. */}
                    <a href={item.path}>Open</a>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removePage(item.path)}
                    className="h-8 w-8 text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Remove {item.title}</span>
                  </Button>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
