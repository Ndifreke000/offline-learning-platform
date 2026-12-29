import Link from "next/link"
import { ArrowRight, BookOpen, BookOpenCheck, Download, FileText, Globe, Users, WifiOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OfflineNotice } from "@/components/connection/offline-notice"
import { CourseCard } from "@/components/course/course-card"
import { courses, totalLessons } from "@/lib/courses"

export default function Home() {
  const featuredCourses = courses.slice(0, 3)
  const facts = [
    { value: String(courses.length), label: "Free Courses" },
    { value: String(totalLessons), label: "Lessons to Read" },
    { value: "Offline", label: "Saved Courses Open Without Internet" },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary dark:bg-gray-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-primary to-primary/80 dark:from-gray-900 dark:to-gray-800"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 dark:opacity-20"></div>
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 py-28 md:py-36">
          <div className="max-w-2xl animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight drop-shadow-md">
              Blockchain Education for Northern Nigeria
            </h1>
            <p className="text-xl text-white mb-10 leading-relaxed drop-shadow-md">
              Learn blockchain technology with short courses written for Northern Nigeria. Read them online or offline.
            </p>
            <div className="flex flex-wrap gap-5">
              <Button
                className="bg-white text-primary hover:bg-white/90 hover:scale-105 border-none dark:bg-white dark:text-primary dark:hover:bg-white/90 text-base px-6 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <Link href="/courses">
                  <span className="flex items-center">
                    <BookOpenCheck className="mr-2 h-5 w-5" />
                    Start Learning
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="bg-white/10 text-white hover:bg-white/20 hover:scale-105 border-white/20 transition-all dark:bg-white/20 dark:border-white/30 dark:hover:bg-white/30 dark:text-white text-base px-6 py-6 h-auto shadow-lg hover:shadow-xl"
                asChild
              >
                <Link href="/resources">
                  <span className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Open Resources
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Offline Notice */}
      <OfflineNotice />

      {/* Facts, counted from the course data */}
      <section className="bg-gradient-to-r from-accent to-accent/90 dark:from-accent/90 dark:to-accent/80 py-16 text-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {facts.map((fact) => (
              <div key={fact.label} className="space-y-3 animate-slide-up p-6 rounded-lg bg-white/10">
                <p className="text-4xl font-bold">{fact.value}</p>
                <p className="text-white/90 dark:text-white/95 text-lg">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Courses</h2>
            <Link href="/courses" className="text-primary hover:underline flex items-center group">
              View All <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/50 dark:bg-gray-900/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-16">How BlockLearn Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div
              className="bg-card p-10 rounded-xl text-center shadow-md hover:shadow-lg transition-all animate-fade-in dark:shadow-lg border border-border/40 hover:scale-105 hover:border-primary/30"
              style={{ animationDelay: "0ms" }}
            >
              <div className="w-20 h-20 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-subtle">
                <Download className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">1. Save</h3>
              <p className="text-muted-foreground leading-relaxed">
                Save a course while you have a connection. The lessons and the quiz then open without one.
              </p>
            </div>

            <div
              className="bg-card p-10 rounded-xl text-center shadow-md hover:shadow-lg transition-all animate-fade-in dark:shadow-lg border border-border/40 hover:scale-105 hover:border-accent/30"
              style={{ animationDelay: "100ms" }}
            >
              <div className="w-20 h-20 bg-accent/10 dark:bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-subtle">
                <BookOpen className="h-10 w-10 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-4">2. Learn</h3>
              <p className="text-muted-foreground leading-relaxed">
                Read short lessons, take the quiz and continue later from where you stopped.
              </p>
            </div>

            <div
              className="bg-card p-10 rounded-xl text-center shadow-md hover:shadow-lg transition-all animate-fade-in dark:shadow-lg border border-border/40 hover:scale-105 hover:border-info/30"
              style={{ animationDelay: "200ms" }}
            >
              <div className="w-20 h-20 bg-info/10 dark:bg-info/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-subtle">
                <BookOpenCheck className="h-10 w-10 text-info" />
              </div>
              <h3 className="text-xl font-bold mb-4">3. Finish</h3>
              <p className="text-muted-foreground leading-relaxed">
                Read every lesson, pass the quiz and print a record of what you completed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Focus */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-8">Tailored for Northern Nigeria</h2>
              <p className="text-lg mb-8 leading-relaxed">
                The courses are planned around everyday conditions in Northern Nigeria:
              </p>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <div className="mr-5 mt-1 bg-primary/10 p-2.5 rounded-full">
                    <WifiOff className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Offline Learning</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Save courses for times and places without a connection
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-5 mt-1 bg-primary/10 p-2.5 rounded-full">
                    <Globe className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">English First, Hausa Started</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Lessons are in English. The wallet guide also has a Hausa version.
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="mr-5 mt-1 bg-primary/10 p-2.5 rounded-full">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Local Examples</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Lessons use examples such as adashi groups, sesame farming and sending money home
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-xl overflow-hidden shadow-2xl bg-muted flex items-center justify-center">
                <span className="text-9xl">🧠</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="py-16 bg-muted/30 dark:bg-gray-900/50">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-card rounded-xl shadow-lg border border-border/40">
            <div className="md:w-2/3">
              <h2 className="text-2xl font-bold mb-4">Track Your Learning Progress</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your progress is saved in this browser as you read. You do not need an account or a wallet.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <Button size="lg" asChild>
                <Link href="/dashboard">Open Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/80 dark:from-gray-800 dark:to-gray-900 text-white">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-white mb-6 drop-shadow-sm">
              Ready to Start Your Blockchain Journey?
            </h2>
            <p className="text-white/90 dark:text-white/95 text-lg mb-10 leading-relaxed">
              Choose a course. It is free, and there is nothing to sign up for.
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <Button
                className="bg-white text-primary hover:bg-white/90 hover:scale-105 border-none dark:bg-white dark:text-primary dark:hover:bg-white/90 text-base px-6 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <Link href="/courses">
                  <span className="flex items-center">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Browse Courses
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="bg-white/10 text-white hover:bg-white/20 hover:scale-105 border-white/20 dark:bg-white/20 dark:border-white/30 dark:hover:bg-white/30 dark:text-white text-base px-6 py-6 h-auto shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <Link href="/resources">
                  <span className="flex items-center">
                    <FileText className="mr-2 h-5 w-5" />
                    Open Resources
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

