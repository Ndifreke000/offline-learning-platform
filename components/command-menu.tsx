"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { BookOpen, Award, Briefcase, Code, Download, Home, LogOut, Moon, Sun, User, Wallet } from "lucide-react"
import { useWallet } from "@/components/wallet/wallet-provider"
import { useTheme } from "next-themes"

export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const { isConnected, connect, disconnect } = useWallet()
  const { setTheme } = useTheme()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false)
    command()
  }, [])

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
            <Home className="mr-2 h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/courses"))}>
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Courses</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
            <User className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/offline"))}>
            <Download className="mr-2 h-4 w-4" />
            <span>Saved pages</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/playground"))}>
            <Code className="mr-2 h-4 w-4" />
            <span>Contract playground (simulation)</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/scholarships"))}>
            <Award className="mr-2 h-4 w-4" />
            <span>Scholarships (sample page)</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/jobs"))}>
            <Briefcase className="mr-2 h-4 w-4" />
            <span>Jobs (sample page)</span>
          </CommandItem>
        </CommandGroup>

        {isConnected && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Demo wallet">
              <CommandItem onSelect={() => runCommand(() => disconnect())}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Leave demo wallet</span>
              </CommandItem>
            </CommandGroup>
          </>
        )}

        {!isConnected && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Demo wallet">
              <CommandItem onSelect={() => runCommand(() => connect())}>
                <Wallet className="mr-2 h-4 w-4" />
                <span>Try the demo wallet</span>
              </CommandItem>
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Theme">
          <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
            <Sun className="mr-2 h-4 w-4" />
            <span>Light</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
            <Moon className="mr-2 h-4 w-4" />
            <span>Dark</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => setTheme("system"))}>
            <span className="mr-2 h-4 w-4 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
            </span>
            <span>System</span>
          </CommandItem>
        </CommandGroup>

      </CommandList>
    </CommandDialog>
  )
}
