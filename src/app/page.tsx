import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { JobsSection } from "@/components/site/JobsSection";
import { Navbar } from "@/components/site/Navbar";
import { NewsSection } from "@/components/site/NewsSection";
import { ScrollToTop } from "@/components/site/ScrollToTop";
import { SectorsSection } from "@/components/site/SectorsSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { TopBar } from "@/components/site/TopBar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-slate-900">
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <SectorsSection />
        <NewsSection />
        <JobsSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
