import type { CSSProperties } from "react";

/** Global keyframes + glitch helpers for the landing page (scoped by ud- prefix). */
export function LandingStyles() {
  return (
    <style>{`
      @keyframes ud-kenburns { 0% { transform: scale(1.08) translate3d(0,0,0); } 100% { transform: scale(1.22) translate3d(-3%, -2%, 0); } }
      @keyframes ud-caret { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
      @keyframes ud-shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      @keyframes ud-scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }
      @keyframes ud-glitch-a {
        0% { clip-path: inset(10% 0 80% 0); transform: translate(-3px, -1px); }
        20% { clip-path: inset(60% 0 10% 0); transform: translate(3px, 1px); }
        40% { clip-path: inset(30% 0 50% 0); transform: translate(-2px, 2px); }
        60% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -2px); }
        80% { clip-path: inset(5% 0 70% 0); transform: translate(-3px, 1px); }
        100% { clip-path: inset(45% 0 35% 0); transform: translate(1px, 0); }
      }
      @keyframes ud-glitch-b {
        0% { clip-path: inset(70% 0 15% 0); transform: translate(3px, 1px); }
        25% { clip-path: inset(15% 0 65% 0); transform: translate(-3px, -1px); }
        50% { clip-path: inset(40% 0 40% 0); transform: translate(2px, 2px); }
        75% { clip-path: inset(85% 0 2% 0); transform: translate(-2px, 0); }
        100% { clip-path: inset(20% 0 60% 0); transform: translate(3px, -1px); }
      }
      @keyframes ud-jitter { 0%,100% { transform: translate(0,0); } 25% { transform: translate(0.5px,-0.5px); } 50% { transform: translate(-0.5px,0.5px); } 75% { transform: translate(0.5px,0.5px); } }

      .ud-glitch { position: relative; display: inline-block; }
      .ud-glitch::before, .ud-glitch::after {
        content: attr(data-text); position: absolute; inset: 0; pointer-events: none; opacity: 0;
      }
      .ud-glitch::before { color: #fd429c; }
      .ud-glitch::after { color: #3ee8ff; }
      .ud-glitch:hover, .ud-glitch:focus-visible { animation: ud-jitter 0.25s steps(2) infinite; }
      .ud-glitch:hover::before, .ud-glitch:focus-visible::before { opacity: 0.85; mix-blend-mode: screen; animation: ud-glitch-a 0.6s steps(6) infinite; }
      .ud-glitch:hover::after, .ud-glitch:focus-visible::after { opacity: 0.85; mix-blend-mode: screen; animation: ud-glitch-b 0.5s steps(5) infinite; }

      .ud-scanlines {
        background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px);
      }
      .ud-shimmer-text {
        background: linear-gradient(90deg, #a3a3a3 0%, #a3a3a3 35%, #fd429c 50%, #a3a3a3 65%, #a3a3a3 100%);
        background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
        animation: ud-shimmer 1.4s linear infinite;
      }
      .ud-shimmer-bar {
        background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(253,66,156,0.25) 50%, rgba(255,255,255,0.04) 100%);
        background-size: 200% 100%; animation: ud-shimmer 1.4s linear infinite;
      }
      .ud-caret { display: inline-block; width: 0.55em; height: 1.05em; vertical-align: -0.15em; background: #fd429c; margin-left: 1px; animation: ud-caret 1s steps(1) infinite; }
      .ud-kenburns { animation: ud-kenburns 28s ease-in-out infinite alternate; transform-origin: 70% 35%; }

      @media (prefers-reduced-motion: reduce) {
        .ud-glitch:hover, .ud-glitch:hover::before, .ud-glitch:hover::after,
        .ud-kenburns, .ud-shimmer-text, .ud-shimmer-bar, .ud-caret, .ud-scanbeam { animation: none !important; }
      }
    `}</style>
  );
}

export function GlitchText({ text, className = "", style }: { text: string; className?: string; style?: CSSProperties }) {
  return (
    <span className={`ud-glitch ${className}`} data-text={text} style={style}>
      {text}
    </span>
  );
}
