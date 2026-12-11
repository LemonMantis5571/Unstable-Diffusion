import { useEffect, useState } from "react"
import { Gift, KeyRound, Loader2, Mic } from "lucide-react"
import { toast } from "sonner"
import { supabase } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, inputClass } from "@/components/app/Field"

type Keys = { kling_last4: string | null; elevenlabs_last4: string | null; free_video_available: boolean }

function KeyCard(props: {
  title: string; icon: React.ReactNode; last4: string | null | undefined; placeholder: string
  setFn: string; deleteFn: string; onChange: () => void
}) {
  const [key, setKey] = useState("")
  const [busy, setBusy] = useState(false)
  const id = props.setFn

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    const { error } = await supabase.rpc(props.setFn, { p_api_key: key.trim() })
    setBusy(false)
    if (error) return toast.error(error.message === "invalid key" ? "That doesn't look like an API key." : error.message)
    setKey("")
    toast.success("Key saved")
    props.onChange()
  }
  async function remove() {
    setBusy(true)
    const { error } = await supabase.rpc(props.deleteFn)
    setBusy(false)
    if (error) return toast.error(error.message)
    toast.success("Key removed")
    props.onChange()
  }

  return (
    <div className="space-y-6 rounded-xl border border-border bg-card p-7">
      <div className="flex items-center gap-3">
        {props.icon}
        <h2 className="font-sans text-lg font-semibold tracking-normal [font-stretch:100%]">{props.title}</h2>
      </div>
      {props.last4 === undefined ? (
        <Loader2 className="size-4 animate-spin text-muted-foreground" />
      ) : props.last4 ? (
        <div className="flex items-center justify-between rounded-2xl bg-secondary px-4 py-3">
          <span className="text-sm">Key saved <span className="font-mono text-muted-foreground">···{props.last4}</span></span>
          <Button variant="destructive" size="sm" onClick={remove} disabled={busy}>Remove</Button>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">No key saved yet.</p>
      )}
      <form onSubmit={save} className="space-y-4">
        <Field label={props.last4 ? "Replace key" : "API key"} htmlFor={id}>
          <Input id={id} type="password" autoComplete="off" required minLength={12}
            className={inputClass} placeholder={props.placeholder}
            value={key} onChange={(e) => setKey(e.target.value)} />
        </Field>
        <Button type="submit" disabled={busy || !key.trim()}>
          {busy && <Loader2 className="animate-spin" />}
          Save key
        </Button>
      </form>
    </div>
  )
}

export default function Settings() {
  const [keys, setKeys] = useState<Keys | undefined>(undefined)

  async function refresh() {
    const { data, error } = await supabase.rpc("my_keys")
    if (error) toast.error(error.message)
    setKeys((data as Keys) ?? { kling_last4: null, elevenlabs_last4: null, free_video_available: false })
  }
  useEffect(() => { refresh() }, [])

  return (
    <div className="max-w-xl space-y-10">
      <div>
        <h1 className="text-6xl leading-none">Settings</h1>
        <p className="mt-4 text-muted-foreground">
          Your keys, your credits. They're only used server-side, and this page can never show them again.
        </p>
      </div>

      {keys && (
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-7 py-5 text-sm">
          <Gift className="size-5 text-rec" />
          {keys.free_video_available
            ? "You have 1 free video (5 s, 720p). Generate it from any ad."
            : "Your free video is used. Add your Kling key to keep generating."}
        </div>
      )}

      <KeyCard title="Kling API key" icon={<KeyRound className="size-5 text-rec" />}
        last4={keys === undefined ? undefined : keys.kling_last4} placeholder="Paste your Kling API key"
        setFn="set_kling_key" deleteFn="delete_kling_key" onChange={refresh} />

      <KeyCard title="ElevenLabs API key" icon={<Mic className="size-5 text-rec" />}
        last4={keys === undefined ? undefined : keys.elevenlabs_last4} placeholder="Paste your ElevenLabs API key"
        setFn="set_elevenlabs_key" deleteFn="delete_elevenlabs_key" onChange={refresh} />
    </div>
  )
}
