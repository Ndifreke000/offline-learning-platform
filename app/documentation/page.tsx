import Link from "next/link"
import { Bug, Code, Layers, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sections = [
  {
    title: "How it is built",
    icon: <Layers className="mr-2 h-5 w-5" />,
    items: [
      "Next.js 15 and React 19 with TypeScript. Tailwind CSS and shadcn/ui give the look.",
      "Course text and quiz questions are data in lib/courses.ts. Each course is built as one static page.",
      "There is no database, no login and no user account.",
    ],
  },
  {
    title: "What works",
    icon: <Zap className="mr-2 h-5 w-5" />,
    items: [
      "Saving a course stores its page, scripts, styles and fonts in the browser. A service worker opens it without a connection, or when the network takes more than four seconds.",
      "Progress and quiz scores stay in the browser's local storage. They survive a reload and work offline.",
      "Finishing a course gives a record that can be printed. It is not a certificate from a school.",
      "If the server has a Gemini key, learners can also ask for a simpler explanation, practice questions, an idea for an industry or a machine translation into Hausa.",
    ],
  },
  {
    title: "What is not built",
    icon: <Bug className="mr-2 h-5 w-5" />,
    items: [
      "Progress does not move between devices, because there is no server to send it to.",
      "The site does not connect to a real wallet or to the certificate contract. The wallet and the playground are demonstrations.",
      "The community, jobs and scholarships pages show sample content only.",
      "There are no tools for administrators or instructors.",
      "Lessons are in English. No Hausa speaker is recorded as having checked the Hausa text of the wallet guide.",
      "There are no videos.",
    ],
  },
]

export default function DocumentationPage() {
  return (
    <div className="container max-w-4xl py-10 space-y-6">
      <div>
        <h1 className="text-4xl font-bold mb-2">EduChain Documentation</h1>
        <p className="text-muted-foreground text-lg">How this site works, and what it does not do</p>
      </div>
      {sections.map((section) => (
        <Card key={section.title}>
          <CardHeader>
            <CardTitle className="flex items-center">
              {section.icon}
              {section.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-5 space-y-2">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
      <p>
        <Link href="/documentation/smart-contracts" className="text-primary hover:underline inline-flex items-center">
          <Code className="mr-2 h-4 w-4" />
          Read about the certificate contract
        </Link>
      </p>
    </div>
  )
}
