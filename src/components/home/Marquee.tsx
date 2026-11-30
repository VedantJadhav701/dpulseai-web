"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Endless strip of words that speeds up (and skews slightly) with scroll velocity. */
export function Marquee({ items }: { items: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const loop = gsap.to(track.current, { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
      const skew = gsap.quickTo(track.current, "skewX", { duration: 0.4, ease: "power3" });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          loop.timeScale(1 + Math.min(Math.abs(v) / 300, 6));
          skew(gsap.utils.clamp(-8, 8, v / -250));
          gsap.to(loop, { timeScale: 1, duration: 1.2, overwrite: true, delay: 0.1 });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const row = [...items, ...items];
  return (
    <div ref={root} className="relative overflow-hidden border-y border-[#e3e8f2] bg-white py-6 sm:py-8">
      <div ref={track} className="flex w-max items-center gap-10 sm:gap-14 will-change-transform">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 sm:gap-14 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#071330]">
            {i % 3 === 1 ? <span className="font-accent italic font-normal text-[#1f4fd1]">{t}</span> : t}
            <span className="w-2 h-2 rounded-full bg-[#6ea8ff]" aria-hidden />
          </span>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
