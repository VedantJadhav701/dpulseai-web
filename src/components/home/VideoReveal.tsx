"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media } from "@/content/media";
import { SafeVideo } from "@/components/SafeMedia";

gsap.registerPlugin(ScrollTrigger);

/** Pinned section: a small rounded video window grows to fill the screen as you scroll. */
export function VideoReveal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=140%", scrub: 1, pin: true },
      });
      tl.fromTo(
        "[data-vr-frame]",
        { clipPath: "inset(18% 22% 18% 22% round 40px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
      )
        .fromTo("[data-vr-video]", { scale: 1.35 }, { scale: 1, ease: "none" }, 0)
        .fromTo("[data-vr-title]", { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, ease: "power2.out" }, 0.45)
        .fromTo("[data-vr-sub]", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "power2.out" }, 0.6);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] bg-white overflow-hidden">
      <div data-vr-frame className="absolute inset-0 bg-[#071330]" style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}>
        <SafeVideo
          data-vr-video
          fallback={null}
          src={media.reveal.video}
          poster={media.reveal.poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale contrast-[1.1]"
        />
        {/* Navy duotone so the footage matches the brand */}
        <div className="absolute inset-0 bg-[#1f4fd1] mix-blend-color opacity-60" />
        <div className="absolute inset-0 bg-[#071330] mix-blend-multiply opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050d24] via-[#050d24]/40 to-[#050d24]/10" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-12 lg:p-16 text-white">
          <div className="max-w-6xl mx-auto">
            <h2 data-vr-title className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.035em] leading-[1.02] max-w-3xl">
              Robots that <span className="font-accent italic font-normal text-[#9cc2ff]">see, think</span> and act.
            </h2>
            <p data-vr-sub className="mt-5 max-w-md text-white/70 text-base sm:text-lg">
              Our physical AI brings perception and on-device intelligence to machines that work in the real world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
