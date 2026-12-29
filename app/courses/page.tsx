"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CourseCard } from "@/components/course/course-card"
import { courses } from "@/lib/courses"

const categories = [
  { value: "all", label: "All Categories" },
  { value: "fundamentals", label: "Fundamentals 🧩" },
  { value: "cryptocurrency", label: "Cryptocurrency 💰" },
  { value: "applications", label: "Applications 🔧" },
  { value: "finance", label: "Finance 💳" },
  { value: "development", label: "Development 💻" },
]

export default function CoursesPage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")

  const words = query.trim().toLowerCase()
  const shown = courses.filter(
    (course) =>
      (category === "all" || course.category === category) &&
      `${course.title} ${course.description} ${course.concepts.join(" ")}`.toLowerCase().includes(words),
  )

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Courses</h1>
          <p className="text-muted-foreground">Short blockchain courses written with Northern Nigeria in mind</p>
        </div>
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search courses"
            placeholder="Search courses..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="pl-8 h-10 w-full md:w-[250px] rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((item) => (
          <Button
            key={item.value}
            variant={category === item.value ? "default" : "outline"}
            aria-pressed={category === item.value}
            className="rounded-full"
            size="sm"
            onClick={() => setCategory(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No course matches. Try another word or category.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
