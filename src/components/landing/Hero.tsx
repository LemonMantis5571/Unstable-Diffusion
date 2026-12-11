import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Aura } from "./Aura";
import { GlitchText } from "./LandingStyles";
import { PromptCard } from "./PromptCard";
import { display, pillGhost, pillPrimary } from "./styles";
import type { FeaturedAd } from "./useFeaturedAd";

const COMING_UP = "Vexa builds on Supabase — rendering live at Supabase Builder Day";

export function Wordmark({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Link
      to="/"
      aria-label="Unstable Diffusion, home"
      className={`whitespace-nowrap uppercase leading-none tracking-[-0.01em] text-foreground outline-none ${size === "sm" ? "text-[17px]" : "text-[20px] sm:text-[24px]"}`}
      style={display}
    >
      <GlitchText text="Unstable Diffusion" />
    </Link>
  );
}

export function Hero({ ad }: { ad: FeaturedAd | null }) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const hasVideo = !!ad?.videoUrl && !videoFailed;
  const showVideo = hasVideo && videoReady;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background">
      {/* --- background stack --- */}
      {!showVideo && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-30 overflow-hidden">
          <img
            src="/showcase/vexa-sheet-768.webp"
            alt=""
            className="ud-kenburns absolute inset-0 h-full w-full object-cover object-[78%_20%] opacity-60 sm:object-[85%_25%]"
            style={{ filter: "blur(3px) brightness(0.42) saturate(0.9) contrast(1.1)" }}
          />
        </div>
      )}
      {hasVideo && (
        <video
          key={ad!.videoUrl!}
          src={ad!.videoUrl!}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/showcase/vexa-poster.webp"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 -z-30 h-full w-full object-cover transition-opacity duration-1000 ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <Aura animated={!showVideo} intensity={showVideo ? 0.3 : 0.7} className="-z-20 mix-blend-screen" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: showVideo
            ? "linear-gradient(180deg, oklch(0.17 0.005 285 / 0.7) 0%, oklch(0.17 0.005 285 / 0.3) 35%, oklch(0.17 0.005 285 / 0.45) 70%, var(--canvas) 100%), linear-gradient(90deg, oklch(0.17 0.005 285 / 0.75) 0%, transparent 65%)"
            : "linear-gradient(180deg, oklch(0.17 0.005 285 / 0.7) 0%, oklch(0.17 0.005 285 / 0.35) 35%, oklch(0.17 0.005 285 / 0.55) 70%, var(--canvas) 100%), linear-gradient(90deg, oklch(0.17 0.005 285 / 0.85) 0%, oklch(0.17 0.005 285 / 0.3) 70%)",
        }}
      />
      <div aria-hidden className="ud-scanlines pointer-events-none absolute inset-0 -z-10 opacity-50" />

      {/* --- top bar --- */}
      <header className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between gap-3 px-5">
        <Wordmark />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/login" className={`${pillGhost} h-10 whitespace-nowrap border-transparent px-3 text-[15px] sm:px-4`}>
            Sign in
          </Link>
          <Link to="/studio" className={`${pillPrimary} h-10 whitespace-nowrap px-4 text-[15px] max-sm:hidden`}>
            Make an ad
          </Link>
        </nav>
      </header>

      {/* --- copy + prompt card --- */}
      <div className="mx-auto grid w-full max-w-[1240px] flex-1 items-center gap-10 px-5 pb-10 pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-16">
        <div>
          <h1
            className="text-[56px] uppercase leading-[0.9] tracking-[-0.02em] text-foreground sm:text-[80px] lg:text-[96px]"
            style={display}
          >
            Your character.
            <br />
            Your ad.
            <br />
            One brief.
          </h1>
          <p className="mt-6 max-w-[54ch] text-[18px] leading-[1.6] tracking-[0.005em] text-foreground/85 sm:text-[19px]">
            Stop juggling four AI tools. Write one brief, get the character sheet, the script and the
            Kling prompt, then render it right here. Same face in every frame.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/studio" className={`${pillPrimary} h-14 px-8 text-[17px]`}>
              Make your first ad — free
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </Link>
            <Link to="/login" className={`${pillGhost} h-14 bg-background/60 px-8 text-[17px]`}>
              Sign in
            </Link>
          </div>
        </div>

        <PromptCard className="w-full lg:max-w-[560px] lg:justify-self-end" />
      </div>

      {/* --- now playing / coming up chip --- */}
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-6 sm:pb-8">
        <div className="max-w-[460px] rounded-lg border border-border bg-card px-4 py-3">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-muted-foreground">
            <span className="relative flex h-2 w-2">
              {showVideo && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rec opacity-60 motion-reduce:animate-none" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-rec" />
            </span>
            {hasVideo ? "Now playing" : "Coming up"}
          </div>
          {hasVideo ? (
            <>
              <p className="mt-1.5 text-[15px] font-medium leading-6 text-foreground">{ad?.title || "Untitled ad"}</p>
              {ad?.caption && <p className="mt-0.5 line-clamp-2 text-[15px] leading-[1.5] text-muted-foreground">{ad.caption}</p>}
            </>
          ) : (
            <p className="mt-1.5 text-[15px] leading-[1.5] text-foreground">{COMING_UP}</p>
          )}
        </div>
      </div>
    </section>
  );
}
