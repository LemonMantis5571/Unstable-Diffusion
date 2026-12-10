import { useId } from "react";

/**
 * Grainy gold / red / magenta aura. Pure CSS gradients + an SVG noise layer.
 * `animated` drifts the blobs slowly (used when there is no video behind it).
 */
export function Aura({
  animated = false,
  intensity = 1,
  className = "",
}: {
  animated?: boolean;
  intensity?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const anim = (name: string, s: number) =>
    animated ? `${name} ${s}s ease-in-out infinite alternate` : undefined;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity: intensity }}
    >
      <style>{`
        @keyframes ud-drift-a { 0% { transform: translate3d(-6%, 4%, 0) scale(1); } 100% { transform: translate3d(8%, -6%, 0) scale(1.15); } }
        @keyframes ud-drift-b { 0% { transform: translate3d(6%, -4%, 0) scale(1.1); } 100% { transform: translate3d(-8%, 6%, 0) scale(0.95); } }
        @keyframes ud-drift-c { 0% { transform: translate3d(0, 6%, 0) scale(0.95); } 100% { transform: translate3d(4%, -8%, 0) scale(1.2); } }
        @media (prefers-reduced-motion: reduce) { .ud-aura-blob { animation: none !important; } }
      `}</style>
      <div
        className="ud-aura-blob absolute -left-[15%] top-[10%] h-[70%] w-[65%] rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(closest-side, #e66121 0%, rgba(230,97,33,0.45) 45%, transparent 100%)",
          animation: anim("ud-drift-a", 18),
        }}
      />
      <div
        className="ud-aura-blob absolute left-[25%] top-[30%] h-[75%] w-[60%] rounded-full blur-[100px]"
        style={{
          background: "radial-gradient(closest-side, #e64468 0%, rgba(230,68,104,0.45) 50%, transparent 100%)",
          animation: anim("ud-drift-b", 22),
        }}
      />
      <div
        className="ud-aura-blob absolute -right-[15%] top-[5%] h-[70%] w-[60%] rounded-full blur-[110px]"
        style={{
          background: "radial-gradient(closest-side, #fd429c 0%, rgba(253,66,156,0.4) 50%, transparent 100%)",
          animation: anim("ud-drift-c", 26),
        }}
      />
      {/* grain */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.22] mix-blend-overlay">
        <filter id={`grain-${id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
      </svg>
    </div>
  );
}
