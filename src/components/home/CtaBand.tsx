import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CtaBand() {
  return (
    <section className="bg-[#b8f25c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#0b0d0c] tracking-tight leading-tight max-w-2xl">
            Want a robot for your farm or facility?
          </h2>
          <p className="mt-3 text-[#0b0d0c]/75 text-lg">Pilot partners, investors and engineers — we&apos;d love to hear from you.</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-md bg-[#0b0d0c] text-white font-semibold hover:bg-[#16191a] transition-colors shrink-0"
        >
          Talk to us <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
