import { useEffect, useState } from "react";
import { vexa } from "./styles";

export type SamplePrompts = {
  title: string;
  caption: string;
  sheet_prompt: string;
  video_prompt: string;
  seconds: number;
  format: string;
};

// Used until /showcase/sample-prompts.json loads (or if it fails).
const FALLBACK: SamplePrompts = {
  title: "The Click",
  caption: "Hackathon chaos turns into a clear path forward.",
  sheet_prompt:
    "Create an original character turnaround sheet for Vexa, a young adult developer. Consistent full-body front, side, back and three-quarter views, plus a row of facial expressions: focused, puzzled, relieved, pleased. Plain light-gray background, no props, no logos, no text.",
  video_prompt:
    "@image_1: the character sheet. Keep the character identical to it in every frame. @image_2: what the laptop screen shows. Keep the screen in view the whole time.\nOne continuous shot. A 5-second hackathon moment at a desk. Vexa wrestles with a laptop, then finds her flow.\n0-1.6s: Vexa leans toward the laptop, frustrated keyboard taps. Mouth: mouth stays closed.\n1.6-3.2s: One decisive click; the interface snaps into place. Mouth: mouth stays closed.\n3.2-5s: Vexa sits upright and types with renewed momentum.",
  seconds: 5,
  format: "16:9",
};

let cache: SamplePrompts | null = null;

export function useSamplePrompts() {
  const [data, setData] = useState<SamplePrompts>(cache ?? FALLBACK);
  useEffect(() => {
    if (cache) return;
    let off = false;
    fetch("/showcase/sample-prompts.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((j: SamplePrompts) => {
        cache = {
          ...j,
          title: vexa(j.title),
          caption: vexa(j.caption),
          sheet_prompt: vexa(j.sheet_prompt),
          video_prompt: vexa(j.video_prompt),
        };
        if (!off) setData(cache);
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return data;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}
