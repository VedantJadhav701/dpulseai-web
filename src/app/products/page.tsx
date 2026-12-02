import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { GovCaseStudy } from "@/components/GovCaseStudy";
import { pillars } from "@/content/products";
import { JsonLd, orgRef } from "@/components/seo/JsonLd";

const productsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DPULSE AI products and projects",
  itemListElement: pillars
    .flatMap((p) => p.groups.flatMap((g) => g.products.map((x) => ({ ...x, category: p.title }))))
    .map((x, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: x.name, description: x.line, category: x.category, provider: orgRef },
    })),
};

export const metadata: Metadata = {
  title: "Physical AI Robots, AI Solutions & Government Projects",
  description: "Agricultural and industrial robots, custom RAG and AI analytical bots, and AI systems deployed for government in India — by DPULSE AI, Pune.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={productsJsonLd} />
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
                <p className="label">{p.number} / {p.title}</p>
                <h2 className="mt-2 text-4xl sm:text-6xl font-medium tracking-[-0.035em] text-[#071330]">{p.title}</h2>
                <p className="mt-4 text-lg text-[#51607a] max-w-xl">{p.summary}</p>
              </div>

              {(() => {
                // Groups flagged as a case study render as a featured block; the rest as cards
                const studies = p.groups.filter((g) => g.caseStudy);
                const cards = p.groups.filter((g) => !g.caseStudy);
                return (
                  <>
                    {cards.length > 1 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {cards.map((g) => (
                          <li key={g.title} className="px-4 py-2 rounded-full bg-white text-sm text-[#071330] shadow-[inset_0_0_0_1px_#d5ddeb]">
                            {g.title}
                          </li>
                        ))}
                      </ul>
                    )}

                    {studies.map((g) => (
                      <div key={g.title} className="mt-10">
                        <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-[#51607a]">Deployed &amp; delivered</p>
                        <GovCaseStudy group={g} />
                      </div>
                    ))}

                    <div data-reveal-stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {cards.flatMap((g) =>
                        g.products.map((prod) => (
                          <div key={prod.name} className="h-full">
                            <ProductCard product={prod} category={cards.length > 1 ? g.title : undefined} />
                          </div>
                        )),
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
