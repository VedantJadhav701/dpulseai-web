import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { media } from "@/content/media";
import { SafeVideo } from "@/components/SafeMedia";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#0b0d0c] text-white flex items-end">
      {/* Background video (falls back to plain graphite if it can't load) */}
      <div className="absolute inset-0 pointer-events-none">
        <SafeVideo
          fallback={null}
          src={media.hero.video}
          poster={media.hero.poster}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover grayscale-[35%] contrast-110"
        />
        <div className="absolute inset-0 bg-[#0b0d0c]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0c] via-[#0b0d0c]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d0c]/80 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-16 sm:pb-24">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/70">
          <span className="w-2 h-2 rounded-full bg-[#b8f25c] animate-pulse" />
          Physical AI · Robotics · Pune, India
        </p>

        <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[88px] font-semibold tracking-tight max-w-5xl">
          We build the robots,
          <br />
          and the <span className="text-[#b8f25c]">minds</span> inside them.
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-xl text-white/75 max-w-2xl leading-relaxed">
          DPULSE AI is a physical AI startup building complete robots — the hardware, the robotics brain, and the
          on-device AI that runs it — for agriculture, industry, and the enterprise.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link
            href="#robots"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#b8f25c] text-[#0b0d0c] font-semibold hover:bg-[#cdfa7f] transition-colors"
          >
            See what we&apos;re building <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md border border-white/30 text-white font-medium hover:bg-white/10 transition-colors"
          >
            Talk to us <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <dl className="mt-16 grid grid-cols-3 max-w-xl border-t border-white/15 pt-6 text-sm">
          {[
            ["Body", "Robot hardware"],
            ["Brain", "VLA + world models"],
            ["Edge", "On-device AI"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-[#b8f25c]">{k}</dt>
              <dd className="mt-1 text-white/70">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
