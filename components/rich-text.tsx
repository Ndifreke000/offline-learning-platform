import { Fragment } from "react"
import { cn } from "@/lib/utils"

function inline(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))
}

/** Shows plain text with "## " headings, "- " and "1. " lists and **bold**. It never inserts HTML. */
export function RichText({ text, className, lang }: { text: string; className?: string; lang?: string }) {
  const blocks = text.trim().split(/\n\s*\n/)

  return (
    <div lang={lang} className={cn("space-y-4 leading-relaxed", className)}>
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return (
            <h2 key={index} className="text-2xl font-bold pt-2">
              {inline(block.slice(3))}
            </h2>
          )
        }
        const lines = block.split("\n")
        const start = lines.findIndex((line) => /^(- |\d+\. )/.test(line))
        if (start === -1) return <p key={index}>{inline(block)}</p>

        const ordered = /^\d/.test(lines[start])
        const List = ordered ? "ol" : "ul"
        return (
          <Fragment key={index}>
            {start > 0 && <p>{inline(lines.slice(0, start).join(" "))}</p>}
            <List className={cn("pl-6 space-y-2", ordered ? "list-decimal" : "list-disc")}>
              {lines.slice(start).map((line, i) => (
                <li key={i}>{inline(line.replace(/^(- |\d+\. )/, ""))}</li>
              ))}
            </List>
          </Fragment>
        )
      })}
    </div>
  )
}
