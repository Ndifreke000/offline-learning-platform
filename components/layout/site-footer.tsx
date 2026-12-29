import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Github } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="print:hidden bg-muted py-12 border-t">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="md:w-1/3">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">BlockLearn</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Short blockchain courses written for Northern Nigeria. Save them and read without a connection.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/Ndifreke000/Edu-Chain-Hackerton" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">Source code on GitHub</span>
                </a>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link href="/community" className="text-muted-foreground hover:text-foreground transition-colors">
                    Community
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/documentation"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Documentation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/resources/articles/1"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Articles
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources/guides/1"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Guides
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
                    Glossary
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="text-muted-foreground hover:text-foreground transition-colors">
                    Use Cases
                  </Link>
                </li>
              </ul>
            </div>

          </div>
        </div>

        <p className="border-t mt-12 pt-8 text-sm text-muted-foreground">
          BlockLearn is the learning site of EduChain, a hackathon project from 2025. It is general education, not financial
          advice.
        </p>
      </div>
    </footer>
  )
}

