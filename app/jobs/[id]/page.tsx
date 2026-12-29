import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SampleNotice } from "@/components/sample-notice"
import { sampleJobs } from "@/lib/sample-jobs"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return sampleJobs.map((job) => ({ id: job.id }))
}

export default async function JobDetailsPage({ params }: Props) {
  const { id } = await params
  const job = sampleJobs.find((j) => j.id === id)
  if (!job) notFound()

  return (
    <div className="container max-w-3xl py-8">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/jobs">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to the job board
        </Link>
      </Button>
      <SampleNotice>This company and this job do not exist. You cannot apply here.</SampleNotice>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{job.title}</CardTitle>
          <CardDescription>
            {job.company}, {job.location}, {job.type}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>{job.description}</p>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill) => (
              <Badge key={skill} variant="outline">
                {skill}
              </Badge>
            ))}
          </div>
          <Button asChild>
            <Link href="/courses">Find a course</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
