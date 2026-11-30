"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Products", href: "/products" },
  { label: "Research", href: "/research" },
  { label: "Company", href: "/company" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#071330]/90 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="DPULSE AI home">
          <Image src="/logo-white.png" alt="DPULSE AI" width={919} height={326} priority className="h-8 w-auto" />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm transition-colors ${isActive(l.href) ? "text-white" : "text-white/65 hover:text-white"}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden sm:inline-flex px-4 py-2 rounded-full bg-white text-[#071330] text-sm font-semibold hover:bg-[#dbe7ff] transition-colors"
          >
            Contact us
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-md text-white hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden border-t border-white/10 bg-[#071330] px-4 py-3">
          {[...links, { label: "Contact us", href: "/contact" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block py-3 text-white/85 border-b border-white/5 last:border-0">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
