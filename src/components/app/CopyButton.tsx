import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false)
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setDone(true)
        toast.success("Copied")
        setTimeout(() => setDone(false), 1500)
      }}
    >
      {done ? <Check /> : <Copy />}
      {label}
    </Button>
  )
}

export function PromptBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h3 className="font-sans text-sm font-medium tracking-normal [font-stretch:100%] text-muted-foreground">{title}</h3>
        <CopyButton text={text} />
      </div>
      <pre className="max-h-80 overflow-auto font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-foreground">
        {text}
      </pre>
    </div>
  )
}
