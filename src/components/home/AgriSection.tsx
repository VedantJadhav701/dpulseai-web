"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sprout, ScanEye, Leaf } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media } from "@/content/media";
import { SafeVideo } from "@/components/SafeMedia";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { icon: Sprout, title: "Selective harvesting", text: "Picks only what's ready, without damaging the plant." },
  { icon: Leaf, title: "Precision weeding", text: "Tells crop from weed and removes weeds row by row." },
  { icon: ScanEye, title: "Crop monitoring", text: "Tracks plant health and growth across the field." },
];

/** Agriculture feature: framed video that grows into place, with what the robot does. */
export function AgriSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-agri-frame]",
        { scale: 0.88, borderRadius: "28px" },
        {
          scale: 1,
          borderRadius: "16px",
          ease: "none",
          scrollTrigger: { trigger: "[data-agri-frame]", start: "top bottom", end: "center center", scrub: true },
        },
      );
      gsap.fromTo(
        "[data-agri-video]",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: "[data-agri-frame]", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="py-24 sm:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-12 lg:grid-cols-[1.15fr_1fr] items-center">
        <div
          data-agri-frame
          className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#dbe6ff] shadow-[inset_0_0_0_1px_rgba(7,19,48,0.12),0_30px_60px_-30px_rgba(7,19,48,0.35)] will-change-transform"
        >
          <SafeVideo
            data-agri-video
            src={media.agri.video}
            poster={media.agri.poster}
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-[116%] -top-[8%] object-cover saturate-[0.9]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071330]/45 via-transparent to-transparent" />
          <span className="absolute left-4 bottom-4 label !text-white rounded-full bg-[#071330]/45 backdrop-blur-md px-3 py-1.5">
            Robotics · Agriculture
          </span>
        </div>

        <div data-reveal>
          <p className="label">Agriculture</p>
          <h2 className="mt-3 text-4xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.04] text-[#071330]">
            Robots for the <span className="font-accent italic font-normal text-[#1f4fd1]">field.</span>
          </h2>
          <p className="mt-5 text-lg text-[#51607a] leading-relaxed">
            Farms face severe labour shortages at harvest. Our agricultural robot is built to pick, weed and monitor crops
            alongside farm crews.
          </p>

          <ul className="mt-8 divide-y divide-[#e3e8f2] border-y border-[#e3e8f2]">
            {capabilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 py-4">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-[#eef3ff] text-[#1f4fd1] flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5" />
                </span>
                <div>
                  <h3 className="font-medium text-[#071330]">{title}</h3>
                  <p className="text-sm text-[#51607a]">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/products#physical-ai" className="btn btn-dark">
              See Physical AI <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#1f4fd1]/[0.08] text-[#1f4fd1] ring-1 ring-[#1f4fd1]/15">
              In development
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
