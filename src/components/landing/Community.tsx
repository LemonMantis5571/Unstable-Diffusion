import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { display, pillPrimary } from "./styles";

type Item = { id: string; title: string | null; caption: string | null; url: string };

type Row = {
  id: string;
  title: string | null;
  caption: string | null;
  assets: { kind: string; status: string; path: string | null; created_at: string }[] | null;
};

/** Public ads with a ready take, newest first. Never throws. */
function useCommunity(limit = 12) {
  const [items, setItems] = useState<Item[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await supabase
          .from("ads")
          .select("id,title,caption,assets(kind,status,path,created_at)")
          .eq("is_public", true)
          .order("created_at", { ascending: false })
          .limit(limit);
        const rows = ((data ?? []) as unknown as Row[])
          .map((r) => ({
            r,
            take: (r.assets ?? [])
              .filter((a) => a.kind === "take" && a.status === "ready" && a.path)
              .sort((a, b) => b.created_at.localeCompare(a.created_at))[0],
          }))
          .filter((x) => x.take);
        if (!rows.length) return !cancelled && setItems([]);
        const { data: signed } = await supabase.storage
          .from("media")
          .createSignedUrls(rows.map((x) => x.take!.path!), 3600);
        const urls = new Map((signed ?? []).map((s) => [s.path, s.signedUrl]));
        if (!cancelled)
          setItems(
            rows
              .map(({ r, take }) => ({ id: r.id, title: r.title, caption: r.caption, url: urls.get(take!.path!) ?? "" }))
              .filter((i) => i.url),
          );
      } catch {
        if (!cancelled) setItems([]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [limit]);
  return items;
}

/** Plays only while on screen, so a dozen clips don't all download and decode at once. */
function Clip({ item }: { item: Item }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView) el.play().catch(() => {});
    else el.pause();
  }, [inView]);

  return (
    <figure className="group overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-video bg-secondary">
        <video
          ref={ref}
          src={inView ? item.url : undefined}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="p-5">
        <h3 className="text-[18px] uppercase leading-6 text-foreground" style={display}>
          {item.title ?? "Untitled ad"}
        </h3>
        {item.caption && <p className="mt-1 text-[15px] leading-[1.5] text-muted-foreground">{item.caption}</p>}
      </figcaption>
    </figure>
  );
}

export function Community() {
  const items = useCommunity();
  if (items === null) return null;

  return (
    <section id="community" className="px-5 py-[120px]">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[60ch]">
            <h2 className="text-[44px] uppercase leading-[0.95] text-foreground sm:text-[64px]" style={display}>
              Made by the community.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-muted-foreground">
              Every ad here was briefed, prompted and rendered in Unstable Diffusion, then shared by its maker.
            </p>
          </div>
          <Link to="/studio" className={`${pillPrimary} h-12 shrink-0 whitespace-nowrap px-6 text-[16px]`}>
            Make yours <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {items.length ? (
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Clip key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Nothing shared yet. Make an ad, switch on <span className="text-foreground">Share to community</span>, and it shows up here.
          </div>
        )}
      </div>
    </section>
  );
}
