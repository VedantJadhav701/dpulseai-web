import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { pillars } from "@/content/products";

export const metadata: Metadata = {
  title: "Products | DPULSE AI",
  description: "Physical AI robots, AI solutions (Gen AI, agentic AI, ML/DL) and government projects by DPULSE AI.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          label="Products"
          headline={<>Everything we build, <span className="font-accent italic font-normal text-[#1f4fd1]">in one place.</span></>}
        />

        {/* Jump links */}
        <nav className="relative -mt-8 z-20">
          <ul className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-2">
            {pillars.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="btn btn-outline !py-3 !text-sm">
                  <span className="text-[#1f4fd1]">{p.number}</span>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {pillars.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className={`py-20 sm:py-28 ${i % 2 === 1 ? "bg-[#f5f7fc]" : "bg-white"}`}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div data-reveal>
                <p className="text-sm font-medium text-[#1f4fd1]">{p.number}</p>
                <h2 className="mt-2 text-4xl sm:text-6xl font-medium tracking-[-0.035em] text-[#071330]">{p.title}</h2>
                <p className="mt-4 text-lg text-[#51607a] max-w-xl">{p.summary}</p>
              </div>

              {p.groups.length > 1 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.groups.map((g) => (
                    <li key={g.title} className="px-4 py-2 rounded-full bg-white text-sm text-[#071330] shadow-[inset_0_0_0_1px_#d5ddeb]">
                      {g.title}
                    </li>
                  ))}
                </ul>
              )}

              <div data-reveal-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {p.groups.flatMap((g) =>
                  g.products.map((prod) => (
                    <div key={prod.name} className="h-full">
                      <ProductCard product={prod} category={p.groups.length > 1 ? g.title : undefined} />
                    </div>
                  )),
                )}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
