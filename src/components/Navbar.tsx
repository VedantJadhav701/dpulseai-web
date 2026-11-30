"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { label: "Products", href: "/products" },
  { label: "Research", href: "/research" },
  { label: "Company", href: "/company" },
];

/** Floating glass pill. Hides while scrolling down, returns when scrolling up. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > 200 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-3 sm:top-4 z-50 px-3 sm:px-6 transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
        hidden && !open ? "-translate-y-[220%]" : "translate-y-0"
      }`}
    >
      <nav
        className={`mx-auto max-w-5xl rounded-full border border-white/80 transition-[background-color,box-shadow] duration-500 backdrop-blur-xl backdrop-saturate-150 ${
          hidden && !open
            ? "bg-white/80 shadow-none"
            : scrolled || open
            ? "bg-white/85 shadow-[0_8px_30px_rgba(16,16,64,0.14),0_0_0_1px_rgba(7,19,48,0.06)]"
            : "bg-white/60 shadow-[0_4px_16px_rgba(16,16,64,0.08)]"
        }`}
      >
        <div className="h-14 pl-5 pr-2 flex items-center justify-between">
          <Link href="/" className="flex items-center" aria-label="DPULSE AI home">
            <Image src="/logo-dark.png" alt="DPULSE AI" width={919} height={326} priority className="h-7 w-auto" />
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    isActive(l.href) ? "text-[#071330] bg-[#071330]/[0.07]" : "text-[#071330]/70 hover:text-[#071330] hover:bg-[#071330]/[0.05]"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <Link href="/contact" className="hidden sm:inline-flex btn btn-dark !py-2.5 !px-4 !text-sm">
              Contact us <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#071330] hover:bg-[#071330]/[0.06]"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="md:hidden mx-auto max-w-5xl mt-2 rounded-3xl border border-[#071330]/10 bg-white/95 backdrop-blur-xl p-3 shadow-[0_12px_40px_rgba(16,16,64,0.15)]">
          {[...links, { label: "Contact us", href: "/contact" }].map((l) => (
            <Link key={l.href} href={l.href} className="block px-4 py-3 rounded-2xl text-[#071330] hover:bg-[#071330]/[0.05]">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
