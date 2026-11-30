"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { media } from "@/content/media";

const DURATION = 8000; // ms each domain stays on screen

const domains = [
  {
    key: "agriculture",
    title: "Agriculture",
    line: "Autonomous sprayers and field robots that water, spray and monitor crops row by row.",
    ...media.domains.agriculture,
  },
  {
    key: "greenhouse",
    title: "Greenhouse",
    line: "Robotic planting and handling of seedlings, pot by pot, without damaging the plant.",
    ...media.domains.greenhouse,
  },
  {
    key: "manufacturing",
    title: "Manufacturing",
    line: "Precise pick-and-place for parts, vials and assemblies on the production line.",
    ...media.domains.manufacturing,
  },
  {
    key: "logistics",
    title: "Logistics",
    line: "Sorting and moving parcels through warehouses, around the clock.",
    ...media.domains.logistics,
  },
] as const;

/** "Where our robots work": domain list + large crossfading video, auto-advancing. */
export function DomainsSection() {
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const root = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  // Only run while the section is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // Play the active clip, pause the rest
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && inView) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else v.pause();
    });
  }, [active, inView]);

  // Auto-advance
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % domains.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, inView, cycle]);

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  return (
    <section ref={root} className="py-24 sm:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="label">Where our robots work</p>
            <h2 className="mt-3 text-4xl sm:text-6xl font-medium tracking-[-0.035em] leading-[1.02] text-[#071330]">
              Built for <span className="font-accent italic font-normal text-[#1f4fd1]">real</span> work.
            </h2>
          </div>
          <Link href="/products#physical-ai" className="btn btn-outline self-start sm:self-auto">
            See Physical AI <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.55fr] items-start">
          {/* Domain list */}
          <ol className="flex lg:flex-col gap-2 overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0 pb-1 lg:pb-0">
            {domains.map((d, i) => {
              const on = i === active;
              return (
                <li key={d.key} className="shrink-0 lg:shrink">
                  <button
                    onClick={() => select(i)}
                    aria-pressed={on}
                    className={`w-full text-left rounded-xl px-5 py-4 transition-colors ${
                      on ? "bg-[#f5f7fc] shadow-[inset_0_0_0_1px_rgba(7,19,48,0.1)]" : "hover:bg-[#f5f7fc]/70"
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className={`font-mono text-xs ${on ? "text-[#1f4fd1]" : "text-[#8a97ad]"}`}>0{i + 1}</span>
                      <span
                        className={`text-xl lg:text-2xl font-medium tracking-[-0.02em] whitespace-nowrap ${
                          on ? "text-[#071330]" : "text-[#071330]/45"
                        }`}
                      >
                        {d.title}
                      </span>
                    </span>
                    {/* Description + progress, only on the active item (desktop) */}
                    <span
                      className={`hidden lg:grid transition-[grid-template-rows,opacity] duration-500 ${
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-2 pl-7 text-[15px] text-[#51607a] leading-relaxed">{d.line}</span>
                      </span>
                    </span>
                    <span className="mt-3 ml-7 hidden lg:block h-[2px] rounded-full bg-[#e3e8f2] overflow-hidden">
                      {on && inView && (
                        <span
                          key={`${active}-${cycle}`}
                          className="block h-full bg-[#1f4fd1] origin-left animate-[domainprogress_linear_forwards]"
                          style={{ animationDuration: `${DURATION}ms` }}
                        />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Video frame */}
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#071330] shadow-[inset_0_0_0_1px_rgba(7,19,48,0.12),0_30px_60px_-30px_rgba(7,19,48,0.35)]">
              {domains.map((d, i) => (
                <video
                  key={d.key}
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={d.video}
                  poster={d.poster}
                  muted
                  loop
                  playsInline
                  preload={i === 0 ? "auto" : "metadata"}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071330]/55 via-transparent to-transparent" />
              <span className="absolute left-4 bottom-4 label !text-white rounded-full bg-[#071330]/45 backdrop-blur-md px-3 py-1.5">
                {domains[active].title}
              </span>
            </div>
            {/* Mobile description */}
            <p className="lg:hidden mt-4 text-[15px] text-[#51607a] leading-relaxed">{domains[active].line}</p>
            <p className="mt-3 text-xs text-[#8a97ad]">Illustrative footage.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
