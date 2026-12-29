import { notFound } from "next/navigation"
import { CertificateView } from "@/components/certificate/certificate-view"
import { courses, getCourse } from "@/lib/courses"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return courses.map((course) => ({ id: course.id }))
}

export default async function CertificatePage({ params }: Props) {
  const course = getCourse((await params).id)
  if (!course) notFound()
  return <CertificateView course={course} />
}
