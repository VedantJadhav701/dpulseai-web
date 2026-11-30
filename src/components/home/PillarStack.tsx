"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Bot, Sparkles, Landmark } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pillars } from "@/content/products";

gsap.registerPlugin(ScrollTrigger);

const look = {
  "physical-ai": { icon: Bot, bg: "bg-[#071330]", glow: "rgba(110,168,255,0.35)" },
  "ai-solutions": { icon: Sparkles, bg: "bg-[#0c1f4d]", glow: "rgba(156,194,255,0.35)" },
  government: { icon: Landmark, bg: "bg-[#13296a]", glow: "rgba(110,168,255,0.3)" },
} as const;

/** The three pillars as sticky cards that stack on top of each other while scrolling. */
export function PillarStack() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-pillar]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // As the next card slides over, push this one back
        gsap.to(card, {
          scale: 0.93,
          filter: "brightness(0.55)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top 75%", end: `top ${96 + (i + 1) * 24}px`, scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative bg-white py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm text-[#1f4fd1] font-medium">What we do</p>
          <h2 className="mt-3 text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.02] text-[#071330]">
            Three ways we <span className="font-accent italic font-normal text-[#1f4fd1]">build</span> with AI.
          </h2>
        </div>

        <div ref={root} className="mt-16 space-y-[18vh] pb-[6vh]">
          {pillars.map((p, i) => {
            const { icon: Icon, bg, glow } = look[p.id];
            const names = p.groups.flatMap((g) => g.products.map((x) => x.name));
            return (
              <article
                key={p.id}
                data-pillar
                className={`sticky noise ${bg} text-white rounded-[32px] overflow-hidden origin-top will-change-transform`}
                style={{ top: `${96 + i * 24}px` }}
              >
                <div
                  aria-hidden
                  className="absolute -right-32 -top-32 w-[520px] h-[520px] rounded-full"
                  style={{ background: `radial-gradient(circle, ${glow}, transparent 65%)` }}
                />
                <div aria-hidden className="absolute inset-0 dot-grid-dark opacity-40 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
                <div className="relative z-10 grid gap-10 p-8 sm:p-12 lg:p-14 md:grid-cols-[1.2fr_1fr] min-h-[420px]">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 text-white/60 text-sm">
                      <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#9cc2ff]" />
                      </span>
                      {p.number}
                    </div>
                    <h3 className="mt-8 text-4xl sm:text-5xl font-medium tracking-[-0.035em]">{p.title}</h3>
                    <p className="mt-4 text-lg text-white/65 max-w-md">{p.summary}</p>
                    <Link href={`/products#${p.id}`} className="mt-auto pt-10 self-start btn btn-light">
                      View {p.title} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <ul className="self-end flex flex-wrap gap-2 md:justify-end">
                    {names.map((n) => (
                      <li key={n} className="rounded-full border border-white/15 bg-white/[0.06] backdrop-blur px-4 py-2 text-sm text-white/85">
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
