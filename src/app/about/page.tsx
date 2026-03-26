import { AboutHero } from "@/components/about/AboutHero";
import { MembershipCarousel } from "@/components/about/MembershipCarousel";
import { VisionMission } from "@/components/about/VisionMission";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { TopBar } from "@/components/site/TopBar";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main>
        <AboutHero />
        <VisionMission />
        <WhatWeDo />
        <MembershipCarousel />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

