import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { internalProjects } from "@/content/products";

export const metadata: Metadata = {
  title: "Developers — Internal Projects & Proofs of Concept",
  description: "Open internal projects from DPULSE AI: SLM Studio, OpenDot-local, AutoStack, Demand AI and Vidya.",
  alternates: { canonical: "/developers" },
};

export default function DevelopersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          label="Developers"
          headline={
            <>
              Internal projects &amp; <span className="font-accent italic font-normal text-[#1f4fd1]">proofs of concept.</span>
            </>
          }
          description="Experiments and tools our team builds in the open. Explore them — and talk to us if you'd like one built for your organisation."
        />
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div data-reveal-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {internalProjects.map((p) => (
                <div key={p.name} className="h-full">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
