import { notFound } from "next/navigation"
import { ArticleView } from "@/components/resources/article-view"
import { articles } from "@/lib/articles"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map((article) => ({ id: article.id }))
}

export default async function ArticlePage({ params }: Props) {
  const { id } = await params
  const article = articles.find((a) => a.id === id)
  if (!article) notFound()
  return <ArticleView article={article} />
}
