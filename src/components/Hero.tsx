"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Three.js is loaded only in the browser, in its own chunk
const RoboticsScene = dynamic(() => import("@/components/three/RoboticsScene"), { ssr: false });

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
          .from("[data-hero-scene]", { autoAlpha: 0, y: 60, duration: 1.8 }, 0.3);

        // Text drifts up and fades as the hero scrolls away
        gsap.to("[data-hero-text]", {
          yPercent: -30,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
      // Feed scroll progress into the 3D scene (camera turns and zooms)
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
    <section ref={root} className="relative min-h-[100svh] w-full overflow-hidden hero-wash noise noise-light text-[#071330]">
      {/* Faint dot grid near the bottom, fading out */}
      <div aria-hidden className="absolute inset-0 dot-grid-light opacity-70 [mask-image:linear-gradient(to_bottom,transparent_45%,black_80%,transparent)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 min-h-[100svh] grid lg:grid-cols-[1fr_1.15fr] items-center gap-4 pt-32 pb-10 lg:pt-36 lg:pb-16">
        <div data-hero-text>
          <span
            data-hero-chip
            className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm text-[#1f3a8a] shadow-[0_4px_14px_rgba(16,16,64,0.12)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#1f4fd1] shadow-[0_0_8px_#4c7dff]" />
            Physical AI · AI Solutions · Government
          </span>

          <h1 className="mt-7 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[68px] xl:text-[76px] font-medium tracking-[-0.035em]">
            <Words text="We build the robots," />
            <br />
            <Words text="and the minds" className="font-accent italic font-normal text-[#1f4fd1] tracking-[-0.01em]" />
            <Words text="inside them." />
          </h1>

          <p data-hero-fade className="mt-7 max-w-md text-base sm:text-lg text-[#3d4a66] leading-relaxed">
            Robot arms for factories, autonomous rovers for farms, and the AI that drives them — built in India.
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-dark">
              Explore products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Contact us
            </Link>
          </div>
        </div>

        {/* 3D work-cell diorama */}
        <div data-hero-scene className="relative h-[44vh] sm:h-[56vh] lg:h-[84vh] -mx-4 sm:mx-0 lg:-ml-12 lg:-mr-28">
          <div aria-hidden className="absolute inset-x-[10%] bottom-[12%] h-[30%] rounded-full bg-[radial-gradient(ellipse,rgba(7,19,48,0.22),transparent_70%)] blur-2xl" />
          <RoboticsScene progress={progress} className="relative w-full h-full" />
        </div>
      </div>

      <div data-hero-fade className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-3 text-xs text-[#51607a] z-10">
        <span className="relative w-5 h-8 rounded-full border border-[#071330]/25">
          <span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-1.5 rounded-full bg-[#071330]/60 animate-[scrollhint_1.8s_ease-in-out_infinite]" />
        </span>
        Scroll
      </div>
    </section>
  );
}
