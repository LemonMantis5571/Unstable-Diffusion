import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Aura } from "./Aura";
import { GlitchText } from "./LandingStyles";
import { PromptCard } from "./PromptCard";
import { mono, pillGhost, pillPrimary, serif } from "./styles";
import type { FeaturedAd } from "./useFeaturedAd";

const COMING_UP = "Vexa builds on Supabase — rendering live at Supabase Builder Day";

export function Wordmark({ size = "md" }: { size?: "sm" | "md" }) {
  return (
    <Link
      to="/"
      aria-label="Unstable Diffusion, home"
      className={`text-[#f7f4ef] outline-none ${size === "sm" ? "text-[18px]" : "text-[22px] sm:text-[26px]"}`}
      style={serif}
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
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#101012]">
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
            ? "linear-gradient(180deg, rgba(16,16,18,0.75) 0%, rgba(16,16,18,0.2) 30%, rgba(16,16,18,0.35) 65%, #101012 100%), linear-gradient(90deg, rgba(16,16,18,0.7) 0%, transparent 60%)"
            : "linear-gradient(180deg, rgba(16,16,18,0.7) 0%, rgba(16,16,18,0.25) 35%, rgba(16,16,18,0.45) 70%, #101012 100%), linear-gradient(90deg, rgba(16,16,18,0.85) 0%, rgba(16,16,18,0.2) 70%)",
        }}
      />
      <div aria-hidden className="ud-scanlines pointer-events-none absolute inset-0 -z-10 opacity-60" />

      {/* --- top bar --- */}
      <header className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between gap-3 px-5">
        <Wordmark />
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/login" className={`${pillGhost} h-10 border-transparent px-3 text-[15px] sm:px-4`}>
            Sign in
          </Link>
          <Link to="/studio" className={`${pillPrimary} hidden h-10 px-4 text-[15px] sm:inline-flex`}>
            Make an ad
          </Link>
        </nav>
      </header>

      {/* --- copy + prompt card --- */}
      <div className="mx-auto grid w-full max-w-[1240px] flex-1 items-center gap-10 px-5 pb-10 pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-16">
        <div>
          <p
            className="inline-flex items-center gap-2 rounded-full border border-[#fd429c]/30 bg-[#421e32]/60 px-3 py-1 text-[12px] font-medium text-[#fd9fcb] backdrop-blur-md"
            style={mono}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#fd429c]" />
            brief → sheet → video
          </p>
          <h1
            className="mt-6 text-[54px] leading-[0.98] tracking-[-1.4px] text-[#f7f4ef] sm:text-[80px] sm:tracking-[-2px] lg:text-[96px] lg:tracking-[-2.88px]"
            style={{ ...serif, textShadow: "0 2px 40px rgba(0,0,0,0.4)" }}
          >
            Your character.
            <br />
            Your ad.
            <br />
            <em className="italic text-[#fd9fcb]">One brief.</em>
          </h1>
          <p className="mt-6 max-w-[540px] text-[18px] leading-[28px] text-[#c2c2c1] sm:text-[20px] sm:leading-[30px]">
            Stop juggling four AI tools. Write one brief, get the character sheet, the script and the
            Kling prompt, then render it right here. Same face in every frame.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to="/studio" className={`${pillPrimary} h-14 px-8 text-[17px]`}>
              Make your first ad — free
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </Link>
            <Link to="/login" className={`${pillGhost} h-14 px-8 text-[17px] backdrop-blur-md`}>
              Sign in
            </Link>
          </div>
        </div>

        <PromptCard className="w-full lg:max-w-[560px] lg:justify-self-end" />
      </div>

      {/* --- now playing / coming up chip --- */}
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-6 sm:pb-8">
        <div className="max-w-[460px] rounded-[20px] border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-[14px]">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase leading-4 tracking-[0.1em] text-[#a3a3a3]" style={mono}>
            <span className="relative flex h-2 w-2">
              {showVideo && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd429c] opacity-60 motion-reduce:animate-none" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fd429c]" />
            </span>
            {hasVideo ? "Now playing" : "Coming up"}
          </div>
          {hasVideo ? (
            <>
              <p className="mt-1.5 text-[15px] font-medium leading-6 text-[#f7f4ef]">{ad?.title || "Untitled ad"}</p>
              {ad?.caption && <p className="mt-0.5 line-clamp-2 text-[14px] leading-5 text-[#c2c2c1]">{ad.caption}</p>}
            </>
          ) : (
            <p className="mt-1.5 text-[14px] leading-5 text-[#f7f4ef]">{COMING_UP}</p>
          )}
        </div>
      </div>
    </section>
  );
}
