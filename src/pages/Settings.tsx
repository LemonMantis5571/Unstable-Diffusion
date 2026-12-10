import { useEffect, useState } from "react"
import { KeyRound, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, inputClass } from "@/components/app/Field"

export default function Settings() {
  const [last4, setLast4] = useState<string | null | undefined>(undefined)
  const [key, setKey] = useState("")
  const [busy, setBusy] = useState(false)

  async function refresh() {
    const { data, error } = await supabase.rpc("kling_key_last4")
    if (error) toast.error(error.message)
    setLast4((data as string | null) ?? null)
  }
  useEffect(() => { refresh() }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    const { data, error } = await supabase.rpc("set_kling_key", { p_api_key: key.trim() })
    setBusy(false)
    if (error) return toast.error(error.message === "invalid key" ? "That doesn't look like a Kling API key." : error.message)
    setKey("")
    setLast4(data as string)
    toast.success("Key saved")
  }

  async function remove() {
    setBusy(true)
    const { error } = await supabase.rpc("delete_kling_key")
    setBusy(false)
    if (error) return toast.error(error.message)
    setLast4(null)
    toast.success("Key removed")
  }

  return (
    <div className="max-w-xl space-y-10">
      <div>
        <h1 className="text-6xl leading-none">Settings</h1>
        <p className="mt-4 text-muted-foreground">
          Your key, your credits. It's only used server-side to start your videos.
        </p>
      </div>

      <div className="space-y-6 rounded-3xl border border-border bg-card p-7">
        <div className="flex items-center gap-3">
          <KeyRound className="size-5 text-pink" />
          <h2 className="font-sans text-lg font-medium tracking-normal">Kling API key</h2>
        </div>

        {last4 === undefined ? (
          <Loader2 className="size-4 animate-spin text-muted-foreground" />
        ) : last4 ? (
          <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
            <span className="text-sm">Key saved <span className="font-mono text-muted-foreground">···{last4}</span></span>
            <Button variant="destructive" size="sm" onClick={remove} disabled={busy}>Remove</Button>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No key saved yet.</p>
        )}

        <form onSubmit={save} className="space-y-4">
          <Field label={last4 ? "Replace key" : "API key"} htmlFor="kling-key">
            <Input id="kling-key" type="password" autoComplete="off" required minLength={12}
              className={inputClass} placeholder="Paste your Kling API key"
              value={key} onChange={(e) => setKey(e.target.value)} />
          </Field>
          <Button type="submit" disabled={busy || !key.trim()}>
            {busy && <Loader2 className="animate-spin" />}
            Save key
          </Button>
        </form>
      </div>
    </div>
  )
}
