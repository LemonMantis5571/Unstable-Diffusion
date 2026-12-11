import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Cloud,
  Database,
  Gift,
  KeyRound,
  Lock,
  MessageSquareOff,
  Mic,
  MonitorSmartphone,
  Play,
  Radio,
  ServerCog,
  ShieldOff,
} from "lucide-react";
import { Aura } from "./Aura";
import { Wordmark } from "./Hero";
import { mono, pillPrimary, serif } from "./styles";
import type { FeaturedAd } from "./useFeaturedAd";

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  return (
    <div className="max-w-[760px]">
      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#fd429c]" style={mono}>
        {eyebrow}
      </p>
      <h2
        className="mt-4 text-[42px] leading-[1.04] tracking-[-0.9px] text-[#f7f4ef] sm:text-[66px] sm:tracking-[-1.32px]"
        style={serif}
      >
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-[600px] text-[18px] leading-7 text-[#c2c2c1]">{lead}</p>}
    </div>
  );
}

function StepLabel({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="mt-5">
      <div className="flex items-baseline gap-3">
        <span className="text-[13px] text-[#fd429c]" style={mono}>
          {n}
        </span>
        <h3 className="text-[20px] font-medium leading-6 tracking-[-0.2px] text-[#f7f4ef]">{title}</h3>
      </div>
      <p className="mt-2 text-[15px] leading-6 text-[#a3a3a3]">{body}</p>
    </div>
  );
}

function MockField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.1em] text-[#a3a3a3]" style={mono}>
        {label}
      </div>
      <div className="mt-1 rounded-[12px] border border-white/10 bg-white/[0.04] px-3 py-2 text-[13px] leading-5 text-[#f7f4ef]">
        {value}
      </div>
    </div>
  );
}

/** Brief → Sheet → Video strip, right under the hero. */
export function Showcase({ ad }: { ad: FeaturedAd | null }) {
  return (
    <section id="how-it-works" className="scroll-mt-8 px-5 pb-[120px] pt-20 sm:pt-28">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              Brief <span className="text-[#fd429c]">→</span> Sheet <span className="text-[#fd429c]">→</span> Video
            </>
          }
          lead="One brief in. A character that stays on model and a finished take out. No tab juggling."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-5">
          {/* 1. brief form mock */}
          <div>
            <div className="flex aspect-[4/3] flex-col justify-between gap-3 rounded-[24px] bg-[#252529] p-5">
              <div className="grid grid-cols-2 gap-3">
                <MockField label="Product" value="Supabase" />
                <MockField label="Format" value="16:9 · 5 s" />
              </div>
              <MockField label="Character" value="Vexa, android dev" />
              <MockField label="The joke" value="Losing a hackathon until it clicks" />
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12px] text-[#a3a3a3]">
                  <span className="relative h-4 w-7 rounded-full bg-[#fd429c]">
                    <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full bg-white" />
                  </span>
                  No dialogue
                </span>
                <span className="rounded-full bg-[#f7f4ef] px-3 py-1 text-[12px] font-medium text-[#101012]">
                  Write prompts
                </span>
              </div>
            </div>
            <StepLabel n="01" title="Brief" body="Product, character, the joke, length and format. Thirty seconds of typing." />
          </div>

          {/* 2. character sheet */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/10 bg-[#252529]">
              <img
                src="/showcase/vexa-sheet.webp" decoding="async"
                alt="Character sheet for Vexa: front, side and back views plus four facial expressions."
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span
                className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-[#f7f4ef] backdrop-blur-md"
                style={mono}
              >
                sheet · vexa
              </span>
            </div>
            <StepLabel
              n="02"
              title="Sheet"
              body="A turnaround and expression sheet that locks the character. It rides along as the reference for every take."
            />
          </div>

          {/* 3. video */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white/10 bg-black">
              {ad?.videoUrl ? (
                <video
                  src={ad.videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <img
                    src="/showcase/vexa-sheet.webp" decoding="async"
                    alt=""
                    loading="lazy"
                    className="h-full w-full scale-[1.6] object-cover object-[88%_18%]"
                    style={{ filter: "brightness(0.5) blur(1px)" }}
                  />
                  <div className="ud-scanlines absolute inset-0" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7f4ef]/90 text-[#101012]">
                      <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
                    <div className="h-full w-2/5 bg-[#fd429c]" />
                  </div>
                </>
              )}
              <span
                className="absolute left-3 top-3 rounded-full bg-[#421e32]/85 px-2.5 py-1 text-[11px] text-[#fd9fcb] backdrop-blur-md"
                style={mono}
              >
                Rendered with Kling
              </span>
            </div>
            <StepLabel
              n="03"
              title="Video"
              body="Press Generate. Your key renders the take, and it lands in your library the moment it's done."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const guards = [
  { icon: MessageSquareOff, title: "Silent means silent", body: "Nobody talks, the mouth stays shut." },
  { icon: Mic, title: "Speech in sync", body: "Somebody talks, the lips follow the line." },
  { icon: MonitorSmartphone, title: "Screen in view", body: "Your product's screen stays on camera." },
  { icon: ShieldOff, title: "No logos", body: "No brand marks in the video. Names go on the page." },
];

export function Guards() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-[120px]">
      <Aura intensity={0.28} className="-z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, #101012 0%, rgba(16,16,18,0.4) 50%, #101012 100%)" }}
      />
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          eyebrow="Guards built in"
          title="Rules the model can't forget."
          lead="Every prompt carries the same guard rails, so your take behaves the first time."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guards.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[14px]"
            >
              <Icon className="h-6 w-6 text-[#fd429c]" strokeWidth={1.5} />
              <h3 className="mt-8 text-[18px] font-medium leading-7 text-[#f7f4ef]">{title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-[#a3a3a3]">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BringYourKeys() {
  return (
    <section className="px-5 pb-[120px] pt-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <SectionHead
            eyebrow="Bring your own keys"
            title="Your keys. Our vault. Your first video's on us."
            lead="Paste your Kling and ElevenLabs keys once. They live server-side, behind Edge Functions. The browser never sees them again."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/10 bg-[#19191b] p-6">
              <ServerCog className="h-6 w-6 text-[#f7f4ef]" strokeWidth={1.5} />
              <h3 className="mt-8 text-[18px] font-medium leading-7 text-[#f7f4ef]">Server-side only</h3>
              <p className="mt-1 text-[15px] leading-6 text-[#a3a3a3]">
                Stored encrypted. You only ever see the last four characters.
              </p>
              <div
                className="mt-5 flex items-center justify-between rounded-[12px] border border-white/10 bg-black/30 px-3 py-2 text-[12px] text-[#c2c2c1]"
                style={mono}
              >
                <span>kling_key</span>
                <span className="text-[#f7f4ef]">••••••••3f9a</span>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[24px] border border-[#fd429c]/30 bg-[#171116] p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[60px]"
                style={{ background: "radial-gradient(closest-side, rgba(253,66,156,0.55), transparent)" }}
              />
              <Gift className="relative h-6 w-6 text-[#fd429c]" strokeWidth={1.5} />
              <h3 className="relative mt-8 text-[18px] font-medium leading-7 text-[#f7f4ef]">First video free</h3>
              <p className="relative mt-1 text-[15px] leading-6 text-[#a3a3a3]">
                No key yet? Render your first take on us, then bring your own.
              </p>
              <span
                className="relative mt-5 inline-flex rounded-[6px] bg-[#421e32] px-2 py-0.5 text-[12px] font-medium text-[#fd429c]"
              >
                1 free render
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const stack = [
  { icon: Lock, title: "Auth", body: "Email sign-in. Your ads are yours." },
  { icon: Database, title: "Postgres + RLS", body: "Row level security on every ad and asset." },
  { icon: Cloud, title: "Storage", body: "Sheets, screens and takes in a private bucket." },
  { icon: KeyRound, title: "Edge Functions", body: "They hold the keys. The browser never does." },
  { icon: Radio, title: "Realtime", body: "Your library updates the second a take is ready." },
];

export function BuiltOnSupabase() {
  return (
    <section className="px-5 pb-[120px] pt-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_640px] lg:gap-16">
          <SectionHead eyebrow="Built on Supabase" title="One backend, five jobs." />
          <ul className="divide-y divide-[#28282a] border-y border-[#28282a]">
            {stack.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex items-start gap-4 py-6">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#333335] text-[#f7f4ef]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-[20px] leading-[23px] tracking-[-0.2px] text-[#f7f4ef]">{title}</h3>
                  <p className="mt-1.5 text-[16px] leading-6 text-[#a3a3a3]">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate mt-[120px] flex flex-col items-center overflow-hidden rounded-[36px] border border-white/10 px-6 py-20 text-center">
          <Aura intensity={0.55} className="-z-10" />
          <div aria-hidden className="ud-scanlines pointer-events-none absolute inset-0 -z-10" />
          <h2
            className="max-w-[820px] text-[42px] leading-[1.04] tracking-[-0.9px] text-[#f7f4ef] sm:text-[66px] sm:tracking-[-1.32px]"
            style={serif}
          >
            Slightly unstable. <em className="italic">Very on model.</em>
          </h2>
          <Link to="/studio" className={`${pillPrimary} mt-8 h-14 px-8 text-[17px]`}>
            Make your first ad — free
            <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-5 pb-[15px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 border-t border-[#333335] py-6 text-[12px] leading-[18px] text-[#c2c2c1] sm:flex-row sm:items-center sm:justify-between">
        <Wordmark size="sm" />
        <span style={mono}>Supabase Builder Day · San Salvador · Dec 10, 2026</span>
      </div>
    </footer>
  );
}
