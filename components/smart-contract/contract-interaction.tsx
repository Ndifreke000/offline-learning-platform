"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  addToWhitelist,
  issueCertificate,
  newContract,
  removeFromWhitelist,
  type SimResult,
} from "@/lib/certificate-simulator"
import { cn } from "@/lib/utils"

const people = ["owner", "student A", "student B"]

/** A copy of the certificate contract's rules that runs in the page. */
export function ContractInteraction() {
  const [state, setState] = useState(() => newContract("owner"))
  const [sender, setSender] = useState("owner")
  const [target, setTarget] = useState("student A")
  const [log, setLog] = useState<{ call: string; message: string; ok: boolean }[]>([])

  const run = (call: string, result: SimResult) => {
    setState(result.state)
    setLog((old) => [{ call: `${sender}: ${call}`, message: result.message, ok: result.ok }, ...old].slice(0, 10))
  }

  const select = (label: string, value: string, onChange: (value: string) => void) => (
    <label className="text-sm font-medium flex flex-col gap-1">
      {label}
      <select
        className="p-2 border rounded-md bg-background font-normal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {people.map((person) => (
          <option key={person}>{person}</option>
        ))}
      </select>
    </label>
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>BlockLearnCertificate</CardTitle>
        <CardDescription>
          Choose who is calling, then call a function. Try to claim before you are on the whitelist, or to claim twice.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {select("Who is calling (msg.sender)", sender, setSender)}
          {select("Address for the whitelist", target, setTarget)}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" onClick={() => run(`addToWhitelist(${target})`, addToWhitelist(state, sender, target))}>
            addToWhitelist
          </Button>
          <Button
            size="sm"
            onClick={() => run(`removeFromWhitelist(${target})`, removeFromWhitelist(state, sender, target))}
          >
            removeFromWhitelist
          </Button>
          <Button size="sm" onClick={() => run("issueCertificate()", issueCertificate(state, sender))}>
            issueCertificate
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setState(newContract("owner"))
              setLog([])
            }}
          >
            Start again
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <p>
            <strong>Whitelist:</strong> {state.whitelist.join(", ") || "empty"}
          </p>
          <p>
            <strong>Certificates:</strong>{" "}
            {state.holders.map((holder, i) => `${i + 1} belongs to ${holder}`).join(", ") || "none"}
          </p>
        </div>
        <ol className="space-y-2 text-sm" aria-label="Calls" aria-live="polite">
          {log.map((entry, i) => (
            <li key={log.length - i} className="rounded-md bg-muted p-3">
              <code>{entry.call}</code>
              <p className={cn(entry.ok ? "text-primary" : "text-destructive")}>{entry.message}</p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}
