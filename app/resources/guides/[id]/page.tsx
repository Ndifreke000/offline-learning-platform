import { notFound } from "next/navigation"
import { GuideView } from "@/components/resources/guide-view"
import { guides } from "@/lib/guides"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map((guide) => ({ id: guide.id }))
}

export default async function GuidePage({ params }: Props) {
  const { id } = await params
  const guide = guides.find((g) => g.id === id)
  if (!guide) notFound()
  return <GuideView guide={guide} />
}
