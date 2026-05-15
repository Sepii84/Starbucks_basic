import HeroSection from "@/components/home/HeroSection";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import PromoSection from "@/components/home/PromoSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="page-shell">
      {/* Antigravity: build the final home page UI here. */}
      <HeroSection />
      <FeaturedMenu />
      <PromoSection />
    </div>
  );
}
