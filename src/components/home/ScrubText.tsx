"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** A big statement whose words light up one by one as you scroll through it. */
export function ScrubText({ text, accent = [] }: { text: string; accent?: string[] }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-sw]",
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <p ref={root} className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.035em] leading-[1.12] text-white">
      {text.split(" ").map((w, i) => {
        const isAccent = accent.includes(w.replace(/[.,]/g, ""));
        return (
          <span key={i} data-sw className={isAccent ? "font-accent italic font-normal text-[#9cc2ff]" : ""}>
            {w}{" "}
          </span>
        );
      })}
    </p>
  );
}
