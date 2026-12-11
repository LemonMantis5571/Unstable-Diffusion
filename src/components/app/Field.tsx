import { Label } from "@/components/ui/label"

export function Field({ label, hint, htmlFor, children }: {
  label: string; hint?: string; htmlFor?: string; children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm text-foreground">{label}</Label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export const inputClass = "h-11 rounded-xl bg-background px-3.5"
export const textareaClass = "min-h-24 rounded-xl bg-background px-3.5 py-3"
