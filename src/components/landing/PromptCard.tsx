import { useEffect, useMemo, useRef, useState } from "react";
import { mono } from "./styles";
import { usePrefersReducedMotion, useSamplePrompts } from "./samplePrompts";

const BRIEF =
  "Product: Supabase.\nCharacter: Vexa, android dev.\nThe joke: she's losing a hackathon until Supabase clicks.\nNo dialogue. 5 s, 16:9.";

type Phase = "typing" | "thinking" | "streaming" | "done";

const TYPE_MS = 34;
const THINK_MS = 1500;
const STREAM_MS = 18;
const STREAM_CHUNK = 7;
const HOLD_MS = 5000;

/** Glassy terminal that types a brief, "thinks", then streams the generated prompts. Loops. */
export function PromptCard({ className = "" }: { className?: string }) {
  const sample = useSamplePrompts();
  const reduced = usePrefersReducedMotion();

  const blocks = useMemo(
    () => [
      { label: "title", text: `${sample.title} — ${sample.caption}` },
      { label: "sheet_prompt", text: sample.sheet_prompt },
      { label: "video_prompt", text: sample.video_prompt },
    ],
    [sample],
  );
  const total = blocks.reduce((n, b) => n + b.text.length, 0);

  const [phase, setPhase] = useState<Phase>("typing");
  const [typed, setTyped] = useState(0);
  const [streamed, setStreamed] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // the state machine
  useEffect(() => {
    if (reduced) return;
    let t: number | undefined;
    if (phase === "typing") {
      if (typed < BRIEF.length) {
        const ch = BRIEF[typed];
        const delay = ch === "\n" ? 260 : ch === "." || ch === "," ? 140 : TYPE_MS + Math.random() * 30;
        t = window.setTimeout(() => setTyped((n) => n + 1), delay);
      } else {
        t = window.setTimeout(() => setPhase("thinking"), 450);
      }
    } else if (phase === "thinking") {
      t = window.setTimeout(() => setPhase("streaming"), THINK_MS);
    } else if (phase === "streaming") {
      if (streamed < total) {
        t = window.setTimeout(() => setStreamed((n) => Math.min(total, n + STREAM_CHUNK)), STREAM_MS);
      } else {
        setPhase("done");
      }
    } else {
      t = window.setTimeout(() => {
        setTyped(0);
        setStreamed(0);
        setPhase("typing");
      }, HOLD_MS);
    }
    return () => window.clearTimeout(t);
  }, [phase, typed, streamed, total, reduced]);

  // keep the newest line in view while streaming
  useEffect(() => {
    if (reduced) return;
    const el = scrollRef.current;
    if (!el) return;
    if (phase === "typing" && typed === 0) el.scrollTop = 0;
    else el.scrollTop = el.scrollHeight;
  }, [typed, streamed, phase, reduced]);

  const showBrief = reduced ? BRIEF : BRIEF.slice(0, typed);
  const shownOut = reduced ? total : streamed;
  const showOutputs = reduced || phase === "streaming" || phase === "done";

  // slice the outputs across blocks
  let remaining = shownOut;
  const visible = blocks.map((b) => {
    const n = Math.max(0, Math.min(b.text.length, remaining));
    remaining -= n;
    return { ...b, shown: b.text.slice(0, n), started: n > 0, complete: n === b.text.length };
  });
  const activeIdx = visible.findIndex((b) => !b.complete);

  const status = reduced
    ? "ready"
    : phase === "typing"
      ? "brief"
      : phase === "thinking"
        ? "thinking"
        : phase === "streaming"
          ? "streaming"
          : "ready";

  return (
    <div
      className={`relative overflow-hidden rounded-[20px] border border-white/12 bg-[#101012]/55 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6),-30px_0_60px_-30px_rgba(230,97,33,0.45),30px_0_60px_-30px_rgba(253,66,156,0.5)] backdrop-blur-[16px] ${className}`}
      role="img"
      aria-label={`Demo: a brief for Vexa becomes a character sheet prompt and a Kling video prompt titled ${sample.title}.`}
    >
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fd429c]/80" />
        </div>
        <span className="text-[11px] text-[#a3a3a3]" style={mono}>
          write-prompts
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[#a3a3a3]" style={mono}>
          <span
            className={`h-1.5 w-1.5 rounded-full ${status === "ready" ? "bg-[#02d95c]" : "bg-[#fd429c]"}`}
          />
          {status}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="h-[340px] overflow-y-auto px-4 py-4 text-[12.5px] leading-[1.6] [scrollbar-width:none] sm:h-[400px] sm:px-5 sm:text-[13px] [&::-webkit-scrollbar]:hidden"
        style={mono}
      >
        {/* brief */}
        <div className="text-[#a3a3a3]">
          <span className="text-[#fd429c]">❯</span> brief
        </div>
        <pre className="mt-1 whitespace-pre-wrap break-words text-[#f7f4ef]" style={mono}>
          {showBrief}
          {!reduced && phase === "typing" && <span className="ud-caret" />}
        </pre>

        {/* thinking */}
        {!reduced && phase === "thinking" && (
          <div className="mt-5">
            <div className="ud-shimmer-text">Writing prompts…</div>
            <div className="mt-3 space-y-2">
              <div className="ud-shimmer-bar h-2.5 w-[85%] rounded-full" />
              <div className="ud-shimmer-bar h-2.5 w-[65%] rounded-full" />
              <div className="ud-shimmer-bar h-2.5 w-[75%] rounded-full" />
            </div>
          </div>
        )}

        {/* outputs */}
        {showOutputs &&
          visible.map(
            (b, i) =>
              (b.started || reduced) && (
                <div key={b.label} className="mt-5">
                  <div className="text-[11px] uppercase tracking-[0.1em] text-[#fd429c]">{b.label}</div>
                  <pre
                    className={`mt-1 whitespace-pre-wrap break-words ${
                      i === 0 ? "text-[15px] text-[#fcfbf9]" : "text-[#c2c2c1]"
                    }`}
                    style={mono}
                  >
                    {b.shown}
                    {!reduced && phase === "streaming" && i === activeIdx && <span className="ud-caret" />}
                  </pre>
                </div>
              ),
          )}
        {!reduced && phase === "done" && (
          <div className="mt-4 text-[#a3a3a3]">
            <span className="text-[#02d95c]">✓</span> ready for Kling · {sample.seconds} s · {sample.format}
            <span className="ud-caret" />
          </div>
        )}
      </div>

      {/* bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#101012]/80 to-transparent" />
    </div>
  );
}
