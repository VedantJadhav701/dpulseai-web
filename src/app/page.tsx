import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { PaperList } from "@/components/PaperList";
import { pillars } from "@/content/products";
import { papers } from "@/content/papers";

// Products with a live link (Vidya has its own "Built for India" panel below)
const liveProducts = pillars
  .flatMap((p) => p.groups.flatMap((g) => g.products))
  .filter((p) => p.url && p.name !== "Vidya");

function SectionTitle({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-[#1f4fd1]">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071330]">{title}</h2>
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

        {/* What we do */}
        <section className="py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle eyebrow="What we do" title="Three ways we build with AI." />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {pillars.map((p) => (
                <Link
                  key={p.id}
                  href={`/products#${p.id}`}
                  className="group flex flex-col rounded-2xl bg-[#f4f6fb] p-7 hover:bg-[#071330] transition-colors"
                >
                  <span className="text-sm font-medium text-[#1f4fd1] group-hover:text-[#6ea8ff]">{p.number}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-[#071330] group-hover:text-white">{p.title}</h3>
                  <p className="mt-2 text-[15px] text-[#51607a] group-hover:text-white/70">{p.summary}</p>
                  <p className="mt-6 text-sm text-[#071330]/80 group-hover:text-white/80">
                    {p.groups.flatMap((g) => g.products.map((x) => x.name)).join(" · ")}
                  </p>
                  <span className="mt-auto pt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071330] group-hover:text-white">
                    View <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Live products */}
        <section className="py-20 sm:py-28 bg-[#f4f6fb]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              eyebrow="Products"
              title="Try what we've built."
              action={
                <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4fd1]">
                  All products <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {liveProducts.map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Built for India */}
        <section className="py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-[#071330] text-white p-8 sm:p-14 grid gap-8 md:grid-cols-[1.3fr_1fr] items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#6ea8ff]">Built for India</p>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                  Vidya teaches every student in their own language.
                </h2>
                <p className="mt-4 text-white/70 max-w-lg">
                  A multilingual NCERT learning companion with step-by-step answers in 11 Indian languages.
                </p>
              </div>
              <div className="md:justify-self-end">
                <a
                  href="https://vidya-edu.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#071330] font-semibold hover:bg-[#dbe7ff] transition-colors"
                >
                  Try Vidya <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Research */}
        <section className="pb-20 sm:pb-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <SectionTitle
              eyebrow="Research"
              title="Latest papers."
              action={
                <Link href="/research" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4fd1]">
                  All research <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
            <div className="mt-10">
              <PaperList papers={papers.slice(0, 3)} showSummary={false} />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0c1f4d] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight max-w-xl">
              Have a problem AI or robots could solve?
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#071330] font-semibold hover:bg-[#dbe7ff] transition-colors shrink-0"
            >
              Talk to us <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
