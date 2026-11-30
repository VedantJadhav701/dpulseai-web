import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Robots } from "@/components/home/Robots";
import { BodyBrain } from "@/components/home/BodyBrain";
import { Applications } from "@/components/home/Applications";
import { HowWeBuild } from "@/components/home/HowWeBuild";
import { ResearchPapersSection } from "@/components/ResearchPapersSection";
import { EnterpriseBand } from "@/components/home/EnterpriseBand";
import { CareersSection } from "@/components/CareersSection";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0b0d0c]">
      <Navbar />
      <main>
        <Hero />
        <Robots />
        <BodyBrain />
        <Applications />
        <HowWeBuild />
        <ResearchPapersSection />
        <EnterpriseBand />
        <div id="careers" className="scroll-mt-16">
          <CareersSection />
        </div>
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
