"use client"

import { useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SampleNotice } from "@/components/sample-notice"
import { sampleJobs } from "@/lib/sample-jobs"

export default function JobsPage() {
  const [query, setQuery] = useState("")
  const shown = sampleJobs.filter((job) =>
    `${job.title} ${job.location} ${job.type} ${job.skills.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-2">Job Board</h1>
      <p className="text-muted-foreground mb-6">How a job board for learners could look</p>
      <SampleNotice>These companies and jobs do not exist. You cannot apply here.</SampleNotice>

      <div className="relative mb-6">
        <Search className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          aria-label="Search jobs"
          placeholder="Search by title, skill or place..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="pl-8 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <div className="space-y-4">
        {shown.length === 0 && <p className="text-muted-foreground">No sample job matches.</p>}
        {shown.map((job) => (
          <Card key={job.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription>
                    {job.company}, {job.location}
                  </CardDescription>
                </div>
                <Badge>{job.type}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p>{job.description}</p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" asChild>
                <Link href={`/jobs/${job.id}`}>View Details</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
