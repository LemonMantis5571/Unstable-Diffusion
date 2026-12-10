import { useState } from "react";
import { Link } from "react-router-dom";
import { Aura } from "./Aura";
import { pillGhost, pillPrimary, serif } from "./styles";
import type { FeaturedAd } from "./useFeaturedAd";

const FALLBACK_CAPTION =
  "Lyra builds on Supabase — made during the 90 minutes of Supabase Builder Day San Salvador";

export function Hero({ ad }: { ad: FeaturedAd | null }) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const hasVideo = !!ad?.videoUrl && !videoFailed;
  const showVideo = hasVideo && videoReady;

  const scrollToHow = () =>
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#101012]">
      {/* aura: full strength + animated without video; faint grain tint over video */}
      <Aura animated={!showVideo} intensity={showVideo ? 0.35 : 0.9} className="-z-10" />

      {hasVideo && (
        <video
          key={ad!.videoUrl!}
          src={ad!.videoUrl!}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-1000 ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* dark gradient overlay for legibility */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: showVideo
            ? "linear-gradient(180deg, rgba(16,16,18,0.75) 0%, rgba(16,16,18,0.25) 30%, rgba(16,16,18,0.35) 60%, #101012 100%), radial-gradient(ellipse at 30% 55%, rgba(16,16,18,0.55) 0%, transparent 65%)"
            : "linear-gradient(180deg, rgba(16,16,18,0.55) 0%, rgba(16,16,18,0.1) 35%, rgba(16,16,18,0.3) 70%, #101012 100%)",
        }}
      />

      {/* top bar */}
      <header className="mx-auto flex h-20 w-full max-w-[1240px] items-center justify-between px-5">
        <Link to="/" className="text-[22px] tracking-[-0.2px] text-[#f7f4ef] sm:text-[26px]" style={serif}>
          Unstable Diffusion
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Link to="/login" className={`${pillGhost} h-10 border-transparent px-3 text-[15px] sm:px-4`}>
            Sign in
          </Link>
          <Link to="/studio" className={`${pillPrimary} h-10 px-4 text-[15px]`}>
            Start creating
          </Link>
        </nav>
      </header>

      {/* headline */}
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-5 pb-40 pt-10 sm:pb-44">
        <h1
          className="max-w-[980px] text-[56px] leading-[0.98] tracking-[-1.5px] text-[#f7f4ef] sm:text-[84px] sm:tracking-[-2.2px] lg:text-[112px] lg:tracking-[-3px]"
          style={{ ...serif, textShadow: "0 2px 40px rgba(0,0,0,0.35)" }}
        >
          Make the ad.
          <br />
          <em className="italic">Keep the character.</em>
        </h1>
        <p className="mt-6 max-w-[620px] text-[18px] leading-[28px] text-[#c2c2c1] sm:text-[20px] sm:leading-[30px]">
          Write a brief. Get the character sheet, the script and the Kling video prompt, then
          render it here with your own Kling key.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link to="/studio" className={`${pillPrimary} h-14 px-8 text-[17px]`}>
            Start creating
          </Link>
          <button type="button" onClick={scrollToHow} className={`${pillGhost} h-14 px-8 text-[17px] backdrop-blur-md`}>
            See how it works
          </button>
        </div>
      </div>

      {/* now playing chip */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <div className="mx-auto w-full max-w-[1240px] px-5">
          <div className="max-w-[440px] rounded-[20px] border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-[14px]">
            <div className="flex items-center gap-2 text-[12px] font-medium leading-4 text-[#a3a3a3]">
              <span className="relative flex h-2 w-2">
                {showVideo && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fd429c] opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fd429c]" />
              </span>
              <span className="uppercase tracking-[0.08em]">Now playing</span>
            </div>
            <p className="mt-1.5 text-[15px] font-medium leading-6 text-[#f7f4ef]">
              {ad?.title || "Lyra — the launch spot"}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[14px] leading-5 text-[#c2c2c1]">
              {ad?.caption || FALLBACK_CAPTION}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
