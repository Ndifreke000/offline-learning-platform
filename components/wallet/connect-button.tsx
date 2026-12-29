"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useWallet } from "./wallet-provider"
import { Wallet, LogOut, User } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ConnectButtonProps {
  className?: string
}

export function ConnectButton({ className }: ConnectButtonProps) {
  const { address, isConnected, connect, disconnect } = useWallet()
  const [showDialog, setShowDialog] = useState(false)

  if (isConnected) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className={cn("flex items-center gap-2 transition-all hover:bg-primary/10 hover:scale-105", className)}
          >
            <Wallet className="h-4 w-4" />
            <span>{address}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Demo wallet</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/dashboard" className="cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              Dashboard
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={disconnect} className="text-destructive focus:text-destructive">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Leave demo wallet</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <>
      <Button
        onClick={() => setShowDialog(true)}
        className={cn("flex items-center gap-2 hover:scale-105 transition-all", className)}
      >
        <Wallet className="h-4 w-4" />
        <span>Demo Wallet</span>
      </Button>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Try the demo wallet</DialogTitle>
            <DialogDescription>
              This is a demonstration. It makes up an address in your browser. It does not connect to a blockchain, it
              holds no money, and your progress does not depend on it.
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm">Never type a real recovery phrase or private key into a website that asks for it.</p>
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowDialog(false)} className="sm:w-1/2">
              Close
            </Button>
            <Button 
              onClick={() => {
                connect()
                setShowDialog(false)
              }}
              className="sm:w-1/2"
            >
              <Wallet className="mr-2 h-4 w-4" />
              Use demo wallet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

