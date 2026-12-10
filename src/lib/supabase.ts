import { createClient, type Session } from "@supabase/supabase-js"
import { useEffect, useState } from "react"

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)

/** Current session. `loading` is true until the first auth check finishes. */
export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
      setLoading(false)
    })
    return () => data.subscription.unsubscribe()
  }, [])
  return { session, user: session?.user ?? null, loading }
}

/** Readable message from a functions.invoke error (reads the JSON body when there is one). */
export async function functionError(error: unknown): Promise<string> {
  const ctx = (error as { context?: unknown })?.context
  if (ctx instanceof Response) {
    try {
      const body = await ctx.clone().json()
      if (body?.error) return String(body.error)
      if (body?.message) return String(body.message)
    } catch {
      try {
        const text = await ctx.text()
        if (text) return text.slice(0, 300)
      } catch { /* ignore */ }
    }
  }
  return (error as Error)?.message ?? String(error)
}

/** Signed URL for a file in the private `media` bucket (1 hour). */
export async function signedUrl(path: string | null | undefined) {
  if (!path) return null
  const { data } = await supabase.storage.from("media").createSignedUrl(path, 3600)
  return data?.signedUrl ?? null
}

export async function signedUrls(paths: string[]) {
  const out: Record<string, string> = {}
  if (!paths.length) return out
  const { data } = await supabase.storage.from("media").createSignedUrls(paths, 3600)
  for (const d of data ?? []) if (d.path && d.signedUrl) out[d.path] = d.signedUrl
  return out
}

/** Subscribe to changes on ads and assets; calls `onChange` for any event. */
export function useRealtimeRefetch(onChange: () => void) {
  useEffect(() => {
    const channel = supabase
      .channel(`lib-${crypto.randomUUID()}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "assets" }, () => onChange())
      .on("postgres_changes", { event: "*", schema: "public", table: "ads" }, () => onChange())
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [onChange])
}
