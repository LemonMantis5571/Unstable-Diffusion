import type { CSSProperties } from "react";

export const serif: CSSProperties = {
  fontFamily: '"Instrument Serif", "Editorial New", Georgia, serif',
  fontWeight: 400,
};

export const sans: CSSProperties = {
  fontFamily: '"Inter Tight", "Inter", system-ui, sans-serif',
};

export const mono: CSSProperties = {
  fontFamily: 'ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace',
};

export const MAGENTA = "#fd429c";

export const pillPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#f7f4ef] text-[#101012] font-medium transition-[background-color,box-shadow] hover:bg-white hover:shadow-[0_0_0_4px_rgba(253,66,156,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fd429c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101012]";

export const pillGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 text-[#fcfbf9] font-medium transition-colors hover:bg-white/10 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fd429c]";

export function vexa(text: string) {
  return text.replace(/lyra/gi, "Vexa");
}
