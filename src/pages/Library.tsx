import { useCallback, useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Film, Loader2, Plus } from "lucide-react"
import { signedUrls, supabase, useRealtimeRefetch, useSession } from "@/lib/supabase"
import type { Ad, Asset } from "@/lib/types"
import { buttonVariants } from "@/components/ui/button"
import { StatusBadge } from "@/components/app/StatusBadge"

type Row = { ad: Ad; take: Asset | null; url: string | null }

export default function Library() {
  const { user } = useSession()
  const [rows, setRows] = useState<Row[] | null>(null)

  const load = useCallback(async () => {
    if (!user) return
    const { data: ads } = await supabase
      .from("ads").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
    const list = (ads ?? []) as Ad[]
    const { data: assets } = list.length
      ? await supabase.from("assets").select("*").eq("kind", "take")
          .in("ad_id", list.map((a) => a.id)).order("created_at", { ascending: false })
      : { data: [] }
    const takes = (assets ?? []) as Asset[]
    const latest = new Map<string, Asset>()
    for (const t of takes) if (!latest.has(t.ad_id)) latest.set(t.ad_id, t)
    const latestReady = new Map<string, Asset>()
    for (const t of takes) if (t.status === "ready" && t.path && !latestReady.has(t.ad_id)) latestReady.set(t.ad_id, t)
    const urls = await signedUrls([...latestReady.values()].map((t) => t.path!))
    setRows(list.map((ad) => {
      const ready = latestReady.get(ad.id)
      return { ad, take: latest.get(ad.id) ?? null, url: ready?.path ? urls[ready.path] ?? null : null }
    }))
  }, [user])

  useEffect(() => { load() }, [load])
  useRealtimeRefetch(load)

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl leading-none">Library</h1>
          <p className="mt-4 text-muted-foreground">Every ad you've made. Updates live.</p>
        </div>
        <Link to="/studio" className={buttonVariants({ size: "lg" })}>
          <Plus /> New ad
        </Link>
      </div>

      {rows === null ? (
        <div className="grid min-h-60 place-items-center text-muted-foreground"><Loader2 className="animate-spin" /></div>
      ) : rows.length === 0 ? (
        <div className="grid min-h-60 place-items-center rounded-xl border border-dashed border-border text-center text-muted-foreground">
          <div>
            <p>No ads yet.</p>
            <Link to="/studio" className="mt-3 inline-block text-rec hover:underline">Write your first one</Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map(({ ad, take, url }) => (
            <Link key={ad.id} to={`/ads/${ad.id}`}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-muted-foreground/50">
              <div className="relative aspect-video bg-black">
                {url ? (
                  <video src={url} muted loop playsInline preload="metadata" className="size-full object-cover"
                    onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                    onMouseLeave={(e) => e.currentTarget.pause()} />
                ) : (
                  <div className="grid size-full place-items-center text-muted-foreground">
                    {take?.status === "pending" ? <Loader2 className="animate-spin" /> : <Film />}
                  </div>
                )}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  {take && <StatusBadge status={take.status} />}
                  <StatusBadge status={ad.is_public ? "public" : "draft"} />
                </div>
              </div>
              <div className="p-5">
                <h2 className="truncate text-2xl">{ad.title}</h2>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{ad.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
