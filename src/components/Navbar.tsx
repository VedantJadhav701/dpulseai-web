"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Robots", href: "/physical-ai" },
  { label: "Agriculture", href: "/agriculture" },
  { label: "Enterprise AI", href: "/enterprise-ai" },
  { label: "Platform", href: "/platform" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Partners", href: "/partners" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0b0d0c]/85 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center shrink-0" aria-label="DPULSE AI home">
          <Image src="/logo-white.png" alt="DPULSE AI" width={919} height={326} priority className="h-8 w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive(l.href) ? "text-[#b8f25c]" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#b8f25c] text-[#0b0d0c] text-sm font-semibold hover:bg-[#cdfa7f] transition-colors"
          >
            Talk to us <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0b0d0c]">
          <ul className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`block py-3 text-base border-b border-white/5 ${
                    isActive(l.href) ? "text-[#b8f25c]" : "text-white/80"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-md bg-[#b8f25c] text-[#0b0d0c] font-semibold"
              >
                Talk to us <ArrowUpRight className="w-4 h-4" />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
