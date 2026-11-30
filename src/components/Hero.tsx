"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Three.js is loaded only in the browser, in its own chunk
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

/** Splits text into words wrapped for a slide-up reveal. */
function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <span data-word className={`inline-block will-change-transform ${className}`}>
            {w}&nbsp;
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-hero-chip]", { y: 20, autoAlpha: 0, duration: 1 })
          .from("[data-word]", { yPercent: 110, duration: 1.3, stagger: 0.06 }, "-=0.7")
          .from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, "-=0.9")
          .from("[data-hero-scene]", { autoAlpha: 0, scale: 0.85, duration: 2.2 }, 0.2);

        // Content drifts up and fades as the hero scrolls away
        gsap.to("[data-hero-content]", {
          yPercent: -25,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
      // Feed scroll progress into the 3D scene
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => (progress.current = self.progress),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] w-full overflow-hidden bg-[#050d24] text-white noise">
      {/* Background: glow + dot grid */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -top-40 right-[-10%] w-[70vw] h-[70vw] max-w-[1100px] max-h-[1100px] rounded-full bg-[radial-gradient(circle,rgba(63,111,224,0.35),transparent_65%)]" />
        <div className="absolute bottom-[-30%] left-[-15%] w-[60vw] h-[60vw] rounded-full bg-[radial-gradient(circle,rgba(110,168,255,0.14),transparent_65%)]" />
        <div className="absolute inset-0 dot-grid-dark [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      {/* 3D scene */}
      <div
        data-hero-scene
        className="absolute inset-0 lg:left-[38%] opacity-60 lg:opacity-100 pointer-events-none"
      >
        <HeroScene progress={progress} className="w-full h-full" />
      </div>

      <div
        data-hero-content
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 min-h-[100svh] flex flex-col justify-center pt-28 pb-20"
      >
        <span
          data-hero-chip
          className="self-start inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm text-white/80"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#6ea8ff] shadow-[0_0_10px_#6ea8ff]" />
          Physical AI · AI Solutions · Government
        </span>

        <h1 className="mt-7 max-w-3xl text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[84px] font-medium tracking-[-0.035em]">
          <Words text="We build the robots," />
          <br />
          <Words text="and the minds" className="font-accent italic font-normal text-[#9cc2ff] tracking-[-0.01em]" />
          <Words text="inside them." />
        </h1>

        <p data-hero-fade className="mt-7 max-w-lg text-base sm:text-lg text-white/65 leading-relaxed">
          An AI startup from India building physical AI robots, practical AI products and systems for government.
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
          <Link href="/products" className="btn btn-light">
            Explore products <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className="btn btn-glass">
            Contact us
          </Link>
        </div>

        <div data-hero-fade className="absolute bottom-8 left-4 sm:left-6 flex items-center gap-3 text-xs text-white/45">
          <span className="relative w-5 h-8 rounded-full border border-white/25">
            <span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-1.5 rounded-full bg-white/70 animate-[scrollhint_1.8s_ease-in-out_infinite]" />
          </span>
          Scroll
        </div>
      </div>
    </section>
  );
}
