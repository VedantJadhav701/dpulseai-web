import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { PaperList } from "@/components/PaperList";
import { papers } from "@/content/papers";

export const metadata: Metadata = {
  title: "Research | DPULSE AI",
  description: "Published research from DPULSE AI on physical AI, multi-agent systems, efficient language models and ML for finance.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          label="Research"
          headline={<>Published <span className="font-accent italic font-normal text-[#1f4fd1]">research.</span></>}
          description="Preprints from our team, openly available on Zenodo."
        />
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <PaperList papers={papers} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
