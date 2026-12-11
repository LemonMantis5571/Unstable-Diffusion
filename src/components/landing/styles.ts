import type { CSSProperties } from "react";

/** Condensed, heavy Archivo for display lines. */
export const display: CSSProperties = {
  fontFamily: '"Archivo", ui-sans-serif, system-ui, sans-serif',
  fontStretch: "68%",
  fontWeight: 800,
};

export const sans: CSSProperties = {
  fontFamily: '"Archivo", ui-sans-serif, system-ui, sans-serif',
};

/** Only for real prompt / code text. */
export const mono: CSSProperties = {
  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
};

export const pillPrimary =
  "inline-flex items-center justify-center gap-2 rounded-md bg-rec text-rec-foreground font-semibold transition-colors hover:bg-[color-mix(in_oklch,var(--rec),white_10%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rec focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const pillGhost =
  "inline-flex items-center justify-center gap-2 rounded-md border border-border text-foreground font-medium transition-colors hover:bg-secondary hover:border-muted-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rec";

export function vexa(text: string) {
  return text.replace(/lyra/gi, "Vexa");
}
