import type { CSSProperties } from "react";

export const serif: CSSProperties = {
  fontFamily: '"Instrument Serif", "Editorial New", Georgia, serif',
  fontWeight: 400,
};

export const sans: CSSProperties = {
  fontFamily: '"Inter Tight", "Inter", system-ui, sans-serif',
};

export const pillPrimary =
  "inline-flex items-center justify-center rounded-full bg-[#f7f4ef] text-[#101012] font-medium transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f4ef]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101012]";

export const pillGhost =
  "inline-flex items-center justify-center rounded-full border border-white/15 text-[#fcfbf9] font-medium transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7f4ef]/60";
