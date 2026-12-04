import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/content/site";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Physical AI", href: "/products#physical-ai" },
      { label: "AI Solutions", href: "/products#ai-solutions" },
      { label: "Government projects", href: "/products#government" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/company" },
      { label: "Research", href: "/research" },
      { label: "Developers", href: "/developers" },
      { label: "Internships", href: "/company#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Terms of Service", href: "/terms" }],
  },
];

export function Footer() {
  return (
    <footer className="relative noise overflow-hidden bg-[#050d24] text-white/65">
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(63,111,224,0.22),transparent_65%)]" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Link href="/" aria-label="DPULSE AI home" className="inline-block">
              <Image src="/logo-white.png" alt="DPULSE AI" width={919} height={326} className="h-9 w-auto" />
            </Link>
            <p className="mt-5 text-lg text-white max-w-xs leading-snug tracking-[-0.02em]">
              We build the robots, <span className="font-accent italic text-[#9cc2ff]">and the minds</span> inside them.
            </p>
            <a
              href={`mailto:${siteConfig.email.general}`}
              className="mt-6 inline-flex btn btn-glass !py-2.5 !px-4 !text-sm !font-medium break-all"
            >
              {siteConfig.email.general}
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 mb-5">{c.title}</h3>
                <ul className="space-y-3 text-sm">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Big wordmark */}
        <div
          data-reveal
          aria-hidden
          className="mt-20 select-none text-center font-medium tracking-[-0.06em] leading-[0.8] text-[22vw] lg:text-[250px] bg-gradient-to-b from-white/25 to-white/[0.02] bg-clip-text text-transparent"
        >
          DPULSE AI
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/40">
          <span>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </span>
          <span>
            {siteConfig.address.city}, {siteConfig.address.state}, {siteConfig.address.country}
          </span>
        </div>
      </div>
    </footer>
  );
}
