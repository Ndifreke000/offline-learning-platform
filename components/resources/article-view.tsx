"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LanguageToggle, MachineTranslationNote } from "@/components/language-toggle"
import { RichText } from "@/components/rich-text"
import { SaveOfflineButton } from "@/components/downloads/save-offline-button"
import type { Article } from "@/lib/articles"

export function ArticleView({ article }: { article: Article }) {
  const [hausa, setHausa] = useState<string | null>(null)

  return (
    <article className="container max-w-3xl py-8">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/resources">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Resources
        </Link>
      </Button>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge>{article.category}</Badge>
        <LanguageToggle
          request={{ kind: "translate-article", articleId: article.id }}
          isHausa={hausa !== null}
          onChange={setHausa}
        />
        <SaveOfflineButton path={`/resources/articles/${article.id}`} title={article.title} type="article" />
      </div>
      <h1 className="text-3xl font-bold mb-2">{article.title}</h1>
      <p className="text-muted-foreground mb-6">{article.description}</p>
      <Card>
        <CardContent className="pt-6">
          {hausa && <MachineTranslationNote />}
          <RichText text={hausa ?? article.content} lang={hausa ? "ha" : "en"} />
        </CardContent>
      </Card>
    </article>
  )
}
