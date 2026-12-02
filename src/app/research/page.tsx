import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { PaperList } from "@/components/PaperList";
import { papers } from "@/content/papers";
import { JsonLd, orgRef } from "@/components/seo/JsonLd";

const papersJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DPULSE AI research papers",
  itemListElement: papers.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "ScholarlyArticle",
      headline: p.title,
      abstract: p.summary,
      datePublished: p.date,
      author: p.authors.split(", ").map((name) => ({ "@type": "Person", name })),
      publisher: orgRef,
      sameAs: `https://doi.org/${p.doi}`,
      identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi },
    },
  })),
};

export const metadata: Metadata = {
  title: "Research Papers on Physical AI & Efficient AI",
  description: "Published research from DPULSE AI: PhysicalMamba, RecursiveMAS and work on efficient language models and ML for finance. Open on Zenodo.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={papersJsonLd} />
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
