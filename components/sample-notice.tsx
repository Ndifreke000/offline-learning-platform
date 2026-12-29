import { Info } from "lucide-react"

/** Marks pages that show a design idea with made-up content. */
export function SampleNotice({ children }: { children: React.ReactNode }) {
  return (
    <div role="note" className="mb-6 flex items-start gap-3 rounded-md border border-accent bg-accent/10 p-4 text-sm">
      <Info className="h-5 w-5 shrink-0 text-accent" />
      <p>
        <strong>Sample page.</strong> {children}
      </p>
    </div>
  )
}
