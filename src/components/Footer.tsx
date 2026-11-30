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
      { label: "Government", href: "/products#government" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Research", href: "/research" },
      { label: "Careers", href: "/company#careers" },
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
    <footer className="bg-[#071330] text-white/65">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <div>
            <Image src="/logo-white.png" alt="DPULSE AI" width={919} height={326} className="h-9 w-auto" />
            <p className="mt-4 text-sm max-w-xs leading-relaxed">Physical AI and AI solutions, built in Pune, India.</p>
            <a
              href={`mailto:${siteConfig.email.general}`}
              className="mt-4 inline-block text-sm text-white hover:text-[#6ea8ff] break-all"
            >
              {siteConfig.email.general}
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs uppercase tracking-widest text-white/40 mb-4">{c.title}</h3>
                <ul className="space-y-2.5 text-sm">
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
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-2 justify-between text-xs text-white/40">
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
