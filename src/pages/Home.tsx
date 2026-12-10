import { Hero } from "@/components/landing/Hero";
import { BuiltOnSupabase, Footer, Guards, HowItWorks } from "@/components/landing/Sections";
import { sans } from "@/components/landing/styles";
import { useFeaturedAd } from "@/components/landing/useFeaturedAd";

export default function Home() {
  const { ad } = useFeaturedAd();

  return (
    <div
      className="min-h-screen bg-[#101012] text-[#f7f4ef] antialiased selection:bg-[#fd429c]/40"
      style={sans}
    >
      <Hero ad={ad} />
      <main>
        <HowItWorks />
        <Guards />
        <BuiltOnSupabase />
      </main>
      <Footer />
    </div>
  );
}
