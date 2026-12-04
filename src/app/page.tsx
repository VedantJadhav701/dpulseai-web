import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/home/Marquee";
import { PillarStack } from "@/components/home/PillarStack";
import { VideoReveal } from "@/components/home/VideoReveal";
import { DomainsSection } from "@/components/home/DomainsSection";
import { Stats } from "@/components/home/Stats";
import { ScrubText } from "@/components/home/ScrubText";
import { VidyaBenchmarks } from "@/components/home/VidyaBenchmarks";
import { pillars } from "@/content/products";
import { papers } from "@/content/papers";
import { siteConfig } from "@/content/site";

// The homepage only carries what isn't on other pages: products live on /products, papers on /research.
const allProducts = pillars.flatMap((p) => p.groups.flatMap((g) => g.products));
const delivered = allProducts.filter((p) => p.status === "Deployed" || p.status === "Delivered").length;
const challenges = allProducts.filter((p) => p.status === "Participated").length;

const capabilities = [
  "Physical AI",
  "Agriculture robots",
  "Manufacturing",
  "Logistics",
  "Government systems",
  "Custom RAG",
  "Agentic AI",
  `${siteConfig.languages} Indian languages`,
];

function Heading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="max-w-2xl">
      <p className="label">{eyebrow}</p>
      <h2 className="mt-3 text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.02] text-[#071330]">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#071330]">
      <Navbar />
      <main>
        <Hero />

        <Marquee items={capabilities} />

        <PillarStack />

        <VideoReveal />

        <DomainsSection />

        {/* Numbers */}
        <section className="py-24 sm:py-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <Heading eyebrow="At a glance">
              Small team. <span className="font-accent italic font-normal text-[#1f4fd1]">Real</span> deployments.
            </Heading>
            <div className="mt-14">
              <Stats
                items={[
                  { value: delivered, label: "Projects deployed & delivered" },
                  { value: challenges, label: "National AI challenges" },
                  { value: papers.length, label: "Research papers" },
                  { value: siteConfig.languages, label: "Indian languages supported" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Product spotlight: Vidya (links to vidya.dpulsai.com, which links back here) */}
        <section className="pb-24 sm:pb-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              data-reveal
              className="noise relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0c1f4d] via-[#071330] to-[#050d24] text-white p-8 sm:p-14 lg:p-16"
            >
              <div aria-hidden className="absolute -right-20 -bottom-40 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(110,168,255,0.35),transparent_65%)]" />
              <div className="relative z-10 grid gap-10 md:grid-cols-[1.4fr_1fr] items-end">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs text-white/80">
                    🇮🇳 A DPULSE AI product · Built for India
                  </span>
                  <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.03]">
                    Vidya: AI tutor for Indian students, <span className="font-accent italic font-normal text-[#9cc2ff]">in their own language.</span>
                  </h2>
                  <p className="mt-5 text-white/65 max-w-lg text-lg">
                    Step-by-step NCERT Maths and Science answers in {siteConfig.languages} Indian languages — powered by our own
                    open model, Vidya-4B.
                  </p>
                </div>
                <div className="md:justify-self-end flex flex-col sm:flex-row md:flex-col gap-3">
                  <a href="https://vidya.dpulsai.com" target="_blank" rel="noopener" className="btn btn-light">
                    Try Vidya <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://huggingface.co/vedantjadhav701/Vidya-4B-v1"
                    target="_blank"
                    rel="noopener"
                    className="btn btn-glass"
                  >
                    Vidya-4B on Hugging Face <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
            <div data-reveal>
              <VidyaBenchmarks />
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
                See our products
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
