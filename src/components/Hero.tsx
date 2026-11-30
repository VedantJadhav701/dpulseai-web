"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

/**
 * Full-bleed video hero. The footage is duotoned into the brand blue
 * (grayscale video multiplied over a pale-blue base), with a white fade
 * on the left for the headline and at the bottom into the page.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-media]", { scale: 1.12, duration: 2.4, ease: "power3.out" }, 0)
        .from("[data-hero-chip]", { y: 20, autoAlpha: 0, duration: 1 }, 0.2)
        .from("[data-word]", { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.35)
        .from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.8);

      // Parallax: video drifts slower than the page; text lifts and fades
      gsap.to("[data-hero-media]", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-text]", {
        yPercent: -30,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] w-full overflow-hidden bg-[#dbe6ff] text-[#071330] noise noise-light">
      {/* Video, duotoned into the brand blue (the wrapper carries the pale-blue base the video multiplies over) */}
      <div data-hero-media className="absolute inset-0 bg-[#dbe6ff] will-change-transform">
        <SafeVideo
          // If the hero clip can't load, fall back to our own self-hosted agriculture clip
          fallback={
            <video
              src={media.agri.video}
              poster={media.agri.poster}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover grayscale contrast-[1.15] brightness-[1.05] mix-blend-multiply"
            />
          }
          src={media.hero.video}
          poster={media.hero.poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale contrast-[1.15] brightness-[1.05] mix-blend-multiply"
        />
      </div>
      {/* Brand tint + readability fades */}
      <div aria-hidden className="absolute inset-0 bg-[#2f5be0] mix-blend-color opacity-35" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-white/0 lg:via-white/40" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 min-h-[100svh] flex flex-col justify-center pt-32 pb-24 lg:pt-36">
        <div data-hero-text className="max-w-2xl">
          <span
            data-hero-chip
            className="label !text-[#1f3a8a] !tracking-[0.06em] sm:!tracking-[0.14em] rounded-full bg-white/75 backdrop-blur-md px-3.5 py-2 shadow-[inset_0_0_0_1px_rgba(7,19,48,0.08),0_4px_12px_rgba(7,19,48,0.08)]"
          >
            Physical AI · AI Solutions · Government
          </span>

          <h1 className="mt-7 text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[80px] font-medium tracking-[-0.04em]">
            <Words text="We build the robots," />
            <br />
            <Words text="and the minds" className="font-accent italic font-normal text-[#1f4fd1] tracking-[-0.01em]" />
            <Words text="inside them." />
          </h1>

          <p data-hero-fade className="mt-7 max-w-lg text-base sm:text-lg text-[#2c3854] leading-relaxed">
            Robots that plant, pick and assemble — and the AI that drives them. Built in India for farms, factories and
            government.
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
      </div>

      <div
        data-hero-fade
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-3 text-xs text-[#51607a] z-10"
      >
        <span className="relative w-5 h-8 rounded-full border border-[#071330]/25">
          <span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-1.5 rounded-full bg-[#071330]/60 animate-[scrollhint_1.8s_ease-in-out_infinite]" />
        </span>
        Scroll
      </div>
    </section>
  );
}
