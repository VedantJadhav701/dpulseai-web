"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ArrowUpRight, ChevronRight } from "lucide-react";
import { papers, formatPaperDate } from "@/content/papers";

const links = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Government projects", href: "/products#government" },
  { label: "Research", href: "/research" },
  { label: "Developers", href: "/developers" },
  { label: "About us", href: "/company" },
  { label: "Contact", href: "/contact" },
];

const pageTitle = (path: string | null) => {
  if (!path || path === "/") return "Home";
  if (path.startsWith("/company")) return "About us";
  const seg = path.split("/")[1];
  return seg.charAt(0).toUpperCase() + seg.slice(1);
};

/** Concave corner that makes the tab look notched into the page. */
function Fillet({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`absolute top-0 w-4 h-4 fill-white ${side === "left" ? "-left-4" : "-right-4"}`}
    >
      <path d={side === "left" ? "M16 0 L16 16 A16 16 0 0 0 0 0 Z" : "M0 0 L0 16 A16 16 0 0 1 16 0 Z"} />
    </svg>
  );
}

/**
 * Notched tab navbar. The white tab hangs from the top of the page; hovering it (or tapping on touch)
 * opens a large menu panel over a dimmed page.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const closeTimer = useRef<number | null>(null);
  const latest = papers[0];

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMenu = () => {
    cancelClose();
    setOpen(true);
  };
  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 220);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Hide the tab while scrolling down, bring it back when scrolling up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 160 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y < 160) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hoverCapable = () => window.matchMedia("(hover: hover)").matches;

  return (
    <>
      {/* Dimmed page behind the open menu */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-[#050d24]/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      <header
        className="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none"
        onPointerLeave={() => hoverCapable() && scheduleClose()}
      >
        {/* The notched tab */}
        <div
          onPointerEnter={() => hoverCapable() && openMenu()}
          className={`pointer-events-auto relative transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
            hidden && !open ? "-translate-y-full" : "translate-y-0"
          } ${open ? "opacity-0" : "opacity-100"}`}
        >
          <div className="relative flex items-center gap-3 sm:gap-4 bg-white pl-5 pr-3 sm:pl-6 sm:pr-4 h-14 rounded-b-[20px] shadow-[0_6px_20px_rgba(7,19,48,0.08)]">
            <Fillet side="left" />
            <Fillet side="right" />
            <Link href="/" aria-label="DPULSE AI home" className="flex items-center">
              <Image src="/logo-dark.png" alt="DPULSE AI" width={919} height={326} priority className="h-7 w-auto" />
            </Link>
            <span className="w-px h-5 bg-[#071330]/15" />
            <span className="text-sm text-[#51607a] min-w-[3.5rem]">{pageTitle(pathname)}</span>
            <button
              onClick={() => (open ? setOpen(false) : openMenu())}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="ml-2 w-9 h-9 rounded-full flex flex-col items-center justify-center gap-[5px] hover:bg-[#071330]/[0.05] transition-colors"
            >
              <span className={`block h-[2px] w-4 bg-[#071330] rounded-full transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-4 bg-[#071330] rounded-full transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {/* Menu panel */}
        <div
          onPointerEnter={() => hoverCapable() && openMenu()}
          className={`pointer-events-auto absolute top-2 left-1/2 w-[calc(100%-24px)] max-w-[900px] -translate-x-1/2 origin-top rounded-[22px] bg-white shadow-[0_40px_100px_rgba(5,13,36,0.35)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] ${
            open ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-3 scale-[0.98] pointer-events-none"
          }`}
          role="dialog"
          aria-label="Site menu"
          aria-hidden={!open}
        >
          <div className="p-5 sm:p-8">
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-label="DPULSE AI home">
                <Image src="/logo-dark.png" alt="DPULSE AI" width={919} height={326} className="h-7 sm:h-8 w-auto" />
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#071330] hover:bg-[#071330]/[0.05]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 md:mt-6 grid gap-5 md:gap-8 md:grid-cols-[1fr_1.05fr]">
              <ol className="space-y-1">
                {links.map((l, i) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      tabIndex={open ? 0 : -1}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-0.5"
                    >
                      <span className="font-mono text-xs text-[#8a97ad] w-5">0{i + 1}</span>
                      <span className="text-xl sm:text-2xl lg:text-[30px] font-medium tracking-[-0.03em] text-[#071330] transition-colors group-hover:text-[#1f4fd1]">
                        {l.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>

              {/* Featured: latest research */}
              <Link
                href="/research"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="group relative block overflow-hidden rounded-xl bg-[#071330] min-h-[150px] md:min-h-[240px]"
              >
                <Image
                  src="/videos/factory-arm.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 440px, 100vw"
                  className="object-cover grayscale opacity-60 transition-transform duration-700 group-hover:scale-105"
                />
                <div aria-hidden className="absolute inset-0 bg-[#1f4fd1] mix-blend-color opacity-60" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050d24] via-[#050d24]/40 to-transparent" />
                <div className="relative h-full min-h-[150px] md:min-h-[240px] p-4 sm:p-6 flex flex-col justify-between text-white">
                  <span className="label !text-[#9cc2ff]">Latest research · {formatPaperDate(latest.date)}</span>
                  <div className="flex items-end justify-between gap-4">
                    <p className="text-lg sm:text-2xl lg:text-[28px] font-medium tracking-[-0.03em] leading-[1.1]">
                      {latest.title.split(":")[0]}
                      <span className="block text-base sm:text-lg font-normal text-white/70 mt-1 tracking-normal">
                        {latest.title.split(":")[1]?.trim() ?? latest.area}
                      </span>
                    </p>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-white text-[#071330] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#e3e8f2] px-6 sm:px-8 py-4">
            <span className="text-sm text-[#51607a]">
              We build the robots, <span className="font-accent italic text-[#1f4fd1]">and the minds</span> inside them.
            </span>
            <span className="text-sm text-[#51607a]">Physical AI · AI Solutions · Government · Pune, India</span>
            <Link
              href="/contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="btn btn-dark !py-2.5 !px-4 !text-sm self-start sm:self-auto"
            >
              Talk to us <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
