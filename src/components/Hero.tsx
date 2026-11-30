import React from "react";
import Link from "next/link";
import { media } from "@/content/media";
import { SafeVideo } from "@/components/SafeMedia";

export default function Hero() {
  return (
    <section className="relative min-h-[88svh] w-full overflow-hidden bg-[#071330] text-white flex items-center">
      {/* Background video (falls back to plain navy if it can't load) */}
      <div className="absolute inset-0 pointer-events-none">
        <SafeVideo
          fallback={null}
          src={media.hero.video}
          poster={media.hero.poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale-[60%]"
        />
        <div className="absolute inset-0 bg-[#071330]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#071330]/40 via-transparent to-[#071330]" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-20 text-center">
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#6ea8ff]">
          Physical AI · AI Solutions · Government
        </p>
        <h1 className="mt-6 font-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]">
          We build the robots, and the minds inside them.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-white/70 max-w-xl mx-auto">
          An AI startup from India building physical AI robots and practical AI products.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/products"
            className="px-6 py-3.5 rounded-full bg-white text-[#071330] font-semibold hover:bg-[#dbe7ff] transition-colors"
          >
            Explore products
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3.5 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
