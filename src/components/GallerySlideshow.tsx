"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL = 4500;

/** Auto-playing photo slideshow with captions — crossfade + slow zoom, so it reads like a short video. */
export function GallerySlideshow({ slides, label }: { slides: { src: string; caption: string }[]; label?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [i, paused, inView, slides.length]);

  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <div
      ref={root}
      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#071330] shadow-[inset_0_0_0_1px_rgba(7,19,48,0.12),0_30px_60px_-30px_rgba(7,19,48,0.4)]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {slides.map((s, n) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={n !== i}
        >
          <Image
            src={s.src}
            alt={s.caption}
            fill
            sizes="(min-width: 1024px) 640px, 100vw"
            priority={n === 0}
            className={`object-cover ${n === i ? "animate-[kenburns_6s_ease-out_forwards]" : ""}`}
          />
        </div>
      ))}

      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#050d24]/85 via-[#050d24]/10 to-transparent" />

      {label && (
        <span className="absolute left-4 top-4 label !text-white rounded-full bg-[#071330]/50 backdrop-blur-md px-3 py-1.5">
          {label}
        </span>
      )}

      {/* Caption */}
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
        <p key={i} className="text-white text-lg sm:text-xl font-medium tracking-[-0.02em] animate-[captionin_0.7s_ease-out]">
          {slides[i].caption}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex gap-1.5">
            {slides.map((s, n) => (
              <button
                key={s.src}
                onClick={() => setI(n)}
                aria-label={`Show photo ${n + 1}`}
                className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-white" : "w-1.5 bg-white/45 hover:bg-white/70"}`}
              />
            ))}
          </div>
          <div className="ml-auto flex gap-2">
            <button
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="w-8 h-8 rounded-full bg-white/15 backdrop-blur text-white flex items-center justify-center hover:bg-white/25"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next photo"
              className="w-8 h-8 rounded-full bg-white/15 backdrop-blur text-white flex items-center justify-center hover:bg-white/25"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress line for the current slide */}
      {!paused && inView && (
        <span
          key={`p-${i}`}
          className="absolute left-0 top-0 h-[3px] bg-[#6ea8ff] origin-left animate-[domainprogress_linear_forwards]"
          style={{ width: "100%", animationDuration: `${INTERVAL}ms` }}
        />
      )}
    </div>
  );
}
