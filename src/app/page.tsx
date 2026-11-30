import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { PaperList } from "@/components/PaperList";
import { Marquee } from "@/components/home/Marquee";
import { PillarStack } from "@/components/home/PillarStack";
import { VideoReveal } from "@/components/home/VideoReveal";
import { DomainsSection } from "@/components/home/DomainsSection";
import { Stats } from "@/components/home/Stats";
import { ScrubText } from "@/components/home/ScrubText";
import { pillars } from "@/content/products";
import { papers } from "@/content/papers";

const allProducts = pillars.flatMap((p) => p.groups.flatMap((g) => g.products));
// Products with a live link (Vidya has its own "Built for India" panel below)
const liveProducts = allProducts.filter((p) => p.url && p.name !== "Vidya");

function Heading({ eyebrow, children, action }: { eyebrow: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="label">{eyebrow}</p>
        <h2 className="mt-3 text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.02] text-[#071330]">{children}</h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#071330]">
      <Navbar />
      <main>
        <Hero />

        <Marquee items={allProducts.map((p) => p.name)} />

        <PillarStack />

        <VideoReveal />

        <DomainsSection />

        {/* Numbers */}
        <section className="py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Heading eyebrow="At a glance">
              Small team. <span className="font-accent italic font-normal text-[#1f4fd1]">Real</span> products.
            </Heading>
            <div className="mt-14">
              <Stats
                items={[
                  { value: allProducts.length, label: "Products & projects" },
                  { value: pillars.length, label: "Focus areas" },
                  { value: papers.length, label: "Research papers" },
                  { value: 11, label: "Indian languages in Vidya" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Live products */}
        <section className="relative py-24 sm:py-32 bg-[#f5f7fc] overflow-hidden">
          <div aria-hidden className="absolute inset-0 dot-grid-light [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <Heading
              eyebrow="Products"
              action={
                <Link href="/products" className="btn btn-outline self-start sm:self-auto">
                  All products <ArrowRight className="w-4 h-4" />
                </Link>
              }
            >
              Try what we&apos;ve <span className="font-accent italic font-normal text-[#1f4fd1]">built.</span>
            </Heading>
            <div data-reveal-stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {liveProducts.map((p) => (
                <div key={p.name} className="h-full">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Built for India */}
        <section className="py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              data-reveal
              className="noise relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1f4d] via-[#071330] to-[#050d24] text-white p-8 sm:p-14 lg:p-16"
            >
              <div aria-hidden className="absolute -right-20 -bottom-40 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(110,168,255,0.35),transparent_65%)]" />
              <div className="relative z-10 grid gap-10 md:grid-cols-[1.4fr_1fr] items-end">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs text-white/80">
                    🇮🇳 Built for India
                  </span>
                  <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
                    Every student, in <span className="font-accent italic font-normal text-[#9cc2ff]">their own</span> language.
                  </h2>
                  <p className="mt-5 text-white/65 max-w-lg text-lg">
                    Vidya is a multilingual NCERT learning companion with step-by-step answers in 11 Indian languages.
                  </p>
                </div>
                <div className="md:justify-self-end">
                  <a href="https://vidya-edu.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-light">
                    Try Vidya <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Research */}
        <section className="pb-24 sm:pb-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Heading
              eyebrow="Research"
              action={
                <Link href="/research" className="btn btn-outline self-start sm:self-auto">
                  All research <ArrowRight className="w-4 h-4" />
                </Link>
              }
            >
              Latest <span className="font-accent italic font-normal text-[#1f4fd1]">papers.</span>
            </Heading>
            <div className="mt-12">
              <PaperList papers={papers.slice(0, 3)} showSummary={false} />
            </div>
          </div>
        </section>

        {/* Statement + CTA */}
        <section className="noise relative overflow-hidden bg-[#071330] py-28 sm:py-40">
          <div aria-hidden className="absolute inset-0 dot-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
            <ScrubText
              text="We believe the next wave of AI will not live only on screens. It will work in fields, factories and offices — built right here in India."
              accent={["fields", "factories", "India"]}
            />
            <div data-reveal className="mt-14 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-light">
                Talk to us <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/products" className="btn btn-glass">
                See all products
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
