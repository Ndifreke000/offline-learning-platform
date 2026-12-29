import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { Providers } from "./providers"
import { CommandMenu } from "@/components/command-menu"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Toaster } from "@/components/ui/toaster"

// The font is in the repository, so a build needs no download. Hausa hooked letters use the system font.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  fallback: ["system-ui", "sans-serif"],
})

export const metadata: Metadata = {
  title: "BlockLearn Nigeria - Blockchain Education for Northern Nigeria",
  description: "Short blockchain courses for Northern Nigeria that can be saved and read without a connection",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CommandMenu />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
