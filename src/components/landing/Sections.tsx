import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Cloud,
  Database,
  FileText,
  KeyRound,
  Lock,
  MessageSquareOff,
  Mic,
  MonitorSmartphone,
  Radio,
  ShieldOff,
  Sparkles,
  Clapperboard,
} from "lucide-react";
import { Aura } from "./Aura";
import { pillPrimary, serif } from "./styles";

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  return (
    <div className="max-w-[760px]">
      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#a3a3a3]">{eyebrow}</p>
      <h2
        className="mt-4 text-[44px] leading-[1.04] tracking-[-0.9px] text-[#f7f4ef] sm:text-[66px] sm:tracking-[-1.32px]"
        style={serif}
      >
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-[600px] text-[18px] leading-7 text-[#c2c2c1]">{lead}</p>}
    </div>
  );
}

const steps = [
  {
    n: "01",
    icon: FileText,
    title: "Brief",
    body: "Product, what it does, who the character is, the joke, length and format. A few lines is enough.",
  },
  {
    n: "02",
    icon: Sparkles,
    title: "Prompts",
    body: "You get a character sheet prompt, the spoken script and a Kling video prompt built to keep that character on model.",
  },
  {
    n: "03",
    icon: Clapperboard,
    title: "Generate",
    body: "Add the sheet and a screen shot, press Generate. Your own Kling key renders the take and it lands in your library.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-8 px-5 pb-[120px] pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead eyebrow="How it works" title="Brief in. Ad out." />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map(({ n, icon: Icon, title, body }) => (
            <article key={n} className="flex flex-col rounded-[24px] bg-[#252529] p-6">
              <div className="flex items-center justify-between">
                <span className="text-[56px] leading-none text-[#f7f4ef]" style={serif}>
                  {n}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#333335] text-[#f7f4ef]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
              </div>
              <h3 className="mt-10 text-[20px] font-medium leading-6 tracking-[-0.2px] text-[#f7f4ef]">{title}</h3>
              <p className="mt-2 text-[16px] leading-6 text-[#a3a3a3]">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const guards = [
  {
    icon: MessageSquareOff,
    title: "Silent means silent",
    body: "When nobody talks, the mouth stays shut. No phantom lip flaps.",
  },
  {
    icon: Mic,
    title: "Speech in sync",
    body: "When someone does speak, the mouth moves with the line, not before or after it.",
  },
  {
    icon: MonitorSmartphone,
    title: "The screen stays in view",
    body: "If your product lives on a screen, the shot keeps it visible and readable.",
  },
  {
    icon: ShieldOff,
    title: "No logos",
    body: "No brand marks drawn into the video. Your product name goes on the page, in text.",
  },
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
          lead="Every prompt we write carries the same guard rails, so the take you render behaves."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guards.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-[14px]"
            >
              <Icon className="h-6 w-6 text-[#f7f4ef]" strokeWidth={1.5} />
              <h3 className="mt-8 text-[18px] font-medium leading-7 text-[#f7f4ef]">{title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-[#a3a3a3]">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const stack = [
  { icon: Lock, title: "Auth", body: "Email sign-in. Your ads are yours." },
  { icon: Database, title: "Postgres + RLS", body: "Row level security on every ad and asset." },
  { icon: Cloud, title: "Storage", body: "Sheets, screens and takes in a private bucket." },
  { icon: KeyRound, title: "Edge Functions", body: "They hold the keys. The browser never sees them." },
  { icon: Radio, title: "Realtime", body: "Your library updates the moment a take is ready." },
];

export function BuiltOnSupabase() {
  return (
    <section className="px-5 pb-[120px] pt-24">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_680px] lg:gap-16">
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

        <div className="mt-[120px] flex flex-col items-center text-center">
          <h2
            className="max-w-[820px] text-[44px] leading-[1.04] tracking-[-0.9px] text-[#f7f4ef] sm:text-[66px] sm:tracking-[-1.32px]"
            style={serif}
          >
            Your character, in every take.
          </h2>
          <Link to="/studio" className={`${pillPrimary} mt-8 h-12 px-8 text-[17px]`}>
            Start creating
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
        <span className="text-[16px] text-[#f7f4ef]" style={serif}>
          Unstable Diffusion
        </span>
        <span>Supabase Builder Day · San Salvador · Dec 10, 2026</span>
      </div>
    </footer>
  );
}
