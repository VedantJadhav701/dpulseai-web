import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";

const columns = [
  {
    title: "Robots",
    links: [
      { label: "Physical AI", href: "/physical-ai" },
      { label: "Agriculture", href: "/agriculture" },
      { label: "Work Chips", href: "/platform/work-chips" },
      { label: "Platform", href: "/platform" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Enterprise AI", href: "/enterprise-ai" },
      { label: "Projects", href: "/projects" },
      { label: "Research", href: "/research" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/#careers" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  const { address, email, phone } = siteConfig;

  return (
    <footer className="bg-[#0b0d0c] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/logo-white.png" alt="DPULSE AI" width={919} height={326} className="h-10 w-auto" />
            <p className="mt-5 font-display text-xl text-white leading-snug max-w-xs">
              We build the robots, and the minds inside them.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-[#b8f25c] shrink-0" />
                <a href={`mailto:${email.general}`} className="hover:text-white transition-colors break-all">{email.general}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-[#b8f25c] shrink-0" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors">{phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#b8f25c] shrink-0" />
                <span>{address.city}, {address.state}, {address.country}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs uppercase tracking-widest text-white/40 mb-4">{col.title}</h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-[#b8f25c] transition-colors">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/40">
          <span>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</span>
          <span className="font-mono">Pune, India · Physical AI &amp; Robotics</span>
        </div>
      </div>
    </footer>
  );
}
