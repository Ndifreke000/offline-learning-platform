"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle, Globe } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RichText } from "@/components/rich-text"
import { SaveOfflineButton } from "@/components/downloads/save-offline-button"
import type { Guide } from "@/lib/guides"
import { cn } from "@/lib/utils"

export function GuideView({ guide }: { guide: Guide }) {
  const [current, setCurrent] = useState(0)
  const [isHausa, setIsHausa] = useState(false)
  const step = guide.steps[current]

  const go = (next: number) => {
    setCurrent(next)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="container py-8">
      <Button variant="ghost" size="sm" asChild className="mb-4">
        <Link href="/resources">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Resources
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <article className="lg:col-span-2" lang={isHausa ? "ha" : "en"}>
          <div className="flex flex-wrap items-center gap-2 mb-4" lang="en">
            <Badge>{guide.difficulty}</Badge>
            <Button variant="outline" size="sm" onClick={() => setIsHausa(!isHausa)}>
              <Globe className="mr-2 h-4 w-4" />
              {isHausa ? "Show English" : "Show Hausa"}
            </Button>
            <SaveOfflineButton path={`/resources/guides/${guide.id}`} title={guide.title} type="guide" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">{isHausa ? guide.titleHausa : guide.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">
            {isHausa ? guide.descriptionHausa : guide.description}
          </p>
          {isHausa && (
            <p className="mb-6 text-sm text-muted-foreground" lang="en">
              We have no record that a Hausa speaker checked this text. Compare it with the English before you act on
              it.
            </p>
          )}

          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2" lang="en">
                Step {step.number} of {guide.steps.length}
              </p>
              <h2 className="text-2xl font-bold mb-4">{isHausa ? step.titleHausa : step.title}</h2>
              <RichText text={isHausa ? step.contentHausa : step.content} />
              <div className="flex justify-between mt-8 pt-4 border-t" lang="en">
                <Button variant="outline" onClick={() => go(current - 1)} disabled={current === 0}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous Step
                </Button>
                {current < guide.steps.length - 1 ? (
                  <Button onClick={() => go(current + 1)}>
                    Next Step
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={() => go(0)}>Start Over</Button>
                )}
              </div>
            </CardContent>
          </Card>
        </article>

        <nav aria-label="Guide steps">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-bold mb-4">Guide Steps</h2>
              <ol className="space-y-2">
                {guide.steps.map((item, index) => (
                  <li key={item.number}>
                    <button
                      className={cn(
                        "flex items-center w-full p-3 rounded-md text-left text-sm hover:bg-muted",
                        index === current && "bg-primary text-primary-foreground hover:bg-primary",
                      )}
                      aria-current={index === current ? "step" : undefined}
                      onClick={() => go(index)}
                    >
                      <span className="w-6 mr-2 shrink-0">
                        {index < current ? <CheckCircle className="h-4 w-4 text-primary" /> : item.number}
                      </span>
                      {isHausa ? item.titleHausa : item.title}
                    </button>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </nav>
      </div>
    </div>
  )
}
