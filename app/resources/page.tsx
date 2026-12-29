"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, FileText, Globe, Lightbulb, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RichText } from "@/components/rich-text"
import { SaveOfflineButton } from "@/components/downloads/save-offline-button"
import { useConnection } from "@/components/connection/connection-provider"
import { useToast } from "@/components/ui/use-toast"
import { askAI, useAIAvailable } from "@/hooks/use-ai"
import { articles } from "@/lib/articles"
import { glossary } from "@/lib/glossary"
import { guides } from "@/lib/guides"
import { industries } from "@/lib/industries"

const useCases = [
  {
    title: "Farm supply chains",
    text: "Following a batch of produce from farm to buyer, and why the first entry is the weak point.",
    emoji: "🌾",
    courseId: "3",
  },
  {
    title: "Digital credentials",
    text: "Checking who issued a certificate without phoning the school, while sharing less personal data.",
    emoji: "🪪",
    courseId: "4",
  },
  {
    title: "Savings and sending money",
    text: "What a shared record could add to adashi groups and money transfers, and the risks for users.",
    emoji: "💳",
    courseId: "5",
  },
  {
    title: "Medicine tracking",
    text: "Spotting copied medicine packs, and why patient records should stay off a public chain.",
    emoji: "🏥",
    courseId: "7",
  },
]

export default function ResourcesPage() {
  const [term, setTerm] = useState("")
  const [category, setCategory] = useState("All")
  const categories = ["All", ...new Set(glossary.map((item) => item.category))]
  const terms = glossary.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.term} ${item.definition}`.toLowerCase().includes(term.trim().toLowerCase()),
  )

  return (
    <div className="container py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Learning Resources</h1>
          <p className="text-muted-foreground">An article, a wallet guide, a glossary and ideas to think about</p>
        </div>
        <SaveOfflineButton path="/resources" title="Resources and glossary" type="page" />
      </div>

      <Tabs defaultValue="articles">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="articles">
            <FileText className="mr-2 h-4 w-4 hidden sm:block" />
            Articles
          </TabsTrigger>
          <TabsTrigger value="guides">
            <BookOpen className="mr-2 h-4 w-4 hidden sm:block" />
            Guides
          </TabsTrigger>
          <TabsTrigger value="glossary">
            <Globe className="mr-2 h-4 w-4 hidden sm:block" />
            Glossary
          </TabsTrigger>
          <TabsTrigger value="use-cases">
            <Lightbulb className="mr-2 h-4 w-4 hidden sm:block" />
            Use Cases
          </TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id}>
              <CardHeader>
                <div className="mb-2">
                  <Badge>{article.category}</Badge>
                </div>
                <CardTitle>
                  <span aria-hidden>{article.emoji}</span> {article.title}
                </CardTitle>
                <CardDescription>{article.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button size="sm" asChild>
                  <Link href={`/resources/articles/${article.id}`}>Read Article</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="guides" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((guide) => (
            <Card key={guide.id}>
              <CardHeader>
                <div className="flex gap-2 mb-2">
                  <Badge>{guide.difficulty}</Badge>
                  <Badge variant="outline">English and Hausa</Badge>
                </div>
                <CardTitle>
                  <span aria-hidden>👛</span> {guide.title}
                </CardTitle>
                <CardDescription>{guide.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{guide.steps.length} steps</CardContent>
              <CardFooter>
                <Button size="sm" asChild>
                  <Link href={`/resources/guides/${guide.id}`}>View Guide</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="glossary" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Blockchain Glossary</CardTitle>
              <CardDescription>{glossary.length} common terms</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                aria-label="Search terms"
                placeholder="Search terms..."
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                className="mb-4"
              />
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((name) => (
                  <Button
                    key={name}
                    variant={name === category ? "default" : "outline"}
                    aria-pressed={name === category}
                    className="rounded-full"
                    size="sm"
                    onClick={() => setCategory(name)}
                  >
                    {name}
                  </Button>
                ))}
              </div>
              {terms.length === 0 && <p className="text-muted-foreground">No term matches.</p>}
              <dl className="space-y-6">
                {terms.map((item) => (
                  <div key={item.term} className="pb-4 border-b last:border-0">
                    <dt className="flex items-center justify-between mb-2 text-lg font-bold">
                      {item.term}
                      <Badge variant="outline">{item.category}</Badge>
                    </dt>
                    <dd className="text-muted-foreground">{item.definition}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="use-cases" className="mt-6 space-y-8">
          <div>
            <p className="text-muted-foreground mb-4">
              These are ideas to study, not projects that exist. Each one is covered in a course.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {useCases.map((item) => (
                <Card key={item.title}>
                  <CardHeader>
                    <CardTitle>
                      <span aria-hidden>{item.emoji}</span> {item.title}
                    </CardTitle>
                    <CardDescription>{item.text}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/courses/${item.courseId}`}>
                        Open the course
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
          <UseCaseGenerator />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function UseCaseGenerator() {
  const available = useAIAvailable()
  const { isOnline } = useConnection()
  const { toast } = useToast()
  const [industry, setIndustry] = useState(industries[0].value)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ title: string; text: string } | null>(null)

  if (!available) return null

  const generate = async () => {
    setLoading(true)
    try {
      const { text } = await askAI({ kind: "use-case", industry })
      const label = industries.find((item) => item.value === industry)?.label ?? industry
      if (text) setResult({ title: `An idea for ${label}`, text })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "No idea this time",
        description: error instanceof Error ? error.message : "Try again later.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ask AI for another idea</CardTitle>
        <CardDescription>The answer is written by Gemini. It can be wrong.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            aria-label="Industry"
            className="p-2 border rounded-md bg-background"
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
          >
            {industries.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <Button onClick={generate} disabled={loading || !isOnline}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Write an idea
          </Button>
        </div>
        {result && (
          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">{result.title}</h3>
            <RichText text={result.text} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
