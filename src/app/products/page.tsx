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
        <PageHero label="Products" headline="Everything we build, in one place." />

        {/* Jump links */}
        <nav className="sticky top-16 z-30 bg-white/90 backdrop-blur border-b border-[#e3e8f2]">
          <ul className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-6 overflow-x-auto text-sm">
            {pillars.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="block py-4 whitespace-nowrap text-[#51607a] hover:text-[#071330]">
                  <span className="text-[#1f4fd1] mr-1.5">{p.number}</span>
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
            className={`scroll-mt-28 py-16 sm:py-24 ${i % 2 === 1 ? "bg-[#f4f6fb]" : "bg-white"}`}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <p className="text-sm font-medium text-[#1f4fd1]">{p.number}</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071330]">{p.title}</h2>
              <p className="mt-3 text-[#51607a] max-w-xl">{p.summary}</p>

              {p.groups.length > 1 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.groups.map((g) => (
                    <li key={g.title} className="px-3 py-1.5 rounded-full border border-[#d5ddeb] text-sm text-[#071330]">
                      {g.title}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {p.groups.flatMap((g) =>
                  g.products.map((prod) => (
                    <ProductCard key={prod.name} product={prod} category={p.groups.length > 1 ? g.title : undefined} />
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
