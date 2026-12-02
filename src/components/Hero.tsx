"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media } from "@/content/media";
import { SafeVideo } from "@/components/SafeMedia";

gsap.registerPlugin(ScrollTrigger);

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

const videoClass = "w-full h-full object-cover grayscale contrast-[1.25] brightness-[1.1] mix-blend-luminosity";

/**
 * Hero: a large rounded card inset from the page edges. The footage is washed in a single
 * bold brand blue (luminosity blend over solid blue = monochrome duotone), with fine scan lines,
 * and a big centred headline on top.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-card]", { scale: 0.96, borderRadius: "56px", duration: 1.6, ease: "power3.out" }, 0)
        .from("[data-hero-media]", { scale: 1.15, duration: 2.4, ease: "power3.out" }, 0)
        .from("[data-hero-chip]", { y: 20, autoAlpha: 0, duration: 1 }, 0.3)
        .from("[data-word]", { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.45)
        .from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.9);

      // On scroll: card corners grow and it shrinks slightly; text lifts away
      gsap.to("[data-hero-card]", {
        scale: 0.94,
        borderRadius: "56px",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-media]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-text]", {
        yPercent: -25,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative w-full bg-white p-2.5 sm:p-4 md:p-5">
      <div
        data-hero-card
        className="relative min-h-[calc(100svh-20px)] sm:min-h-[calc(100svh-32px)] md:min-h-[calc(100svh-40px)] overflow-hidden rounded-[22px] sm:rounded-[32px] bg-[#4a78f0] text-[#071330] will-change-transform noise"
      >
        {/* Footage, washed in brand blue */}
        <div data-hero-media className="absolute inset-0 bg-[#4a78f0] will-change-transform">
          <SafeVideo
            // If the hero clip can't load, fall back to our own self-hosted clip
            fallback={
              <video src={media.agri.video} poster={media.agri.poster} autoPlay loop muted playsInline className={videoClass} />
            }
            src={media.hero.video}
            poster={media.hero.poster}
            autoPlay
            loop
            muted
            playsInline
            className={videoClass}
          />
        </div>
        {/* Even out the tone so the type always reads */}
        <div aria-hidden className="absolute inset-0 bg-[#5a86f7]/45" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(120,160,255,0.55),transparent_75%)]" />
        <div aria-hidden className="absolute inset-0 scanlines mix-blend-overlay" />

        <div
          data-hero-text
          className="relative z-10 min-h-[inherit] flex flex-col items-center justify-center text-center px-5 pt-28 pb-28"
        >
          <span
            data-hero-chip
            className="label !text-[#071330] !text-[10px] sm:!text-[0.72rem] !tracking-[0.06em] sm:!tracking-[0.14em] whitespace-nowrap rounded-full bg-white/35 backdrop-blur-md px-3.5 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)]"
          >
            Physical AI · AI Solutions · Government Projects
          </span>

          <h1 className="mt-7 max-w-5xl text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[88px] font-medium tracking-[-0.04em]">
            <Words text="We build the robots," />
            <br />
            <Words text="and the minds" className="font-accent italic font-normal text-white tracking-[-0.01em]" />
            <Words text="inside them." />
          </h1>

          <p data-hero-fade className="mt-7 max-w-xl text-base sm:text-xl text-[#0b1a44]/85 leading-relaxed">
            Robots that plant, pick and assemble — and the AI that drives them. Built in India.
          </p>

          <div data-hero-fade className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="btn btn-dark">
              Explore products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="btn btn-light">
              Contact us
            </Link>
          </div>

          <a
            data-hero-fade
            href="#what-we-do"
            className="absolute bottom-7 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#071330]"
          >
            See what we build
            <span className="w-6 h-6 rounded-full bg-[#071330] text-white flex items-center justify-center">
              <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
