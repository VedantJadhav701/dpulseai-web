"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Numbers that count up when they scroll into view. */
export function Stats({ items }: { items: { value: number; suffix?: string; label: string }[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        if (reduced) return;
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#e3e8f2] border-y border-[#e3e8f2]">
      {items.map((s) => (
        <div key={s.label} className="bg-white py-10 sm:py-12 px-5 sm:px-8">
          <div className="text-5xl sm:text-7xl font-medium tracking-[-0.04em] text-[#071330]">
            <span data-count={s.value}>{s.value}</span>
            {s.suffix && <span className="text-[#1f4fd1]">{s.suffix}</span>}
          </div>
          <p className="mt-2 text-sm sm:text-base text-[#51607a]">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
