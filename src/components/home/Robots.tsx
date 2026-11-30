import React from "react";
import Link from "next/link";
import { Tractor, BrainCircuit, Cpu, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const products = [
  {
    icon: Tractor,
    name: "Agricultural Robot",
    line: "Autonomous field robot for selective harvesting, precision weeding and crop monitoring.",
    points: ["Canopy perception", "Non-destructive picking", "Works alongside farm crews"],
    href: "/agriculture",
  },
  {
    icon: BrainCircuit,
    name: "DPULSE Robotics Brain",
    line: "The AI that drives our robots — vision-language-action models that see, plan and act.",
    points: ["VLA + world models", "Real-time on-device inference", "Also runs on partner machines"],
    href: "/physical-ai",
  },
  {
    icon: Cpu,
    name: "Work Chips",
    line: "Swappable skill modules that teach one robot many jobs without retraining the whole brain.",
    points: ["One brain, many skills", "Task router", "Add skills in the field"],
    href: "/platform/work-chips",
  },
];

export function Robots() {
  return (
    <section id="robots" className="scroll-mt-16 bg-[#f4f4ef] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="What we're building"
          title="Complete robots. Body and brain, built in-house."
          intro="We design the hardware and the intelligence together, so every robot is engineered as one system — not a machine with AI bolted on."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {products.map(({ icon: Icon, name, line, points, href }) => (
            <Link
              key={name}
              href={href}
              className="group relative flex flex-col rounded-xl bg-white border border-black/[0.07] p-7 hover:border-[#4a7c12]/40 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-lg bg-[#0b0d0c] text-[#b8f25c] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#4a7c12]/10 text-[#4a7c12]">
                  In development
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-[#0b0d0c]">{name}</h3>
              <p className="mt-3 text-[15px] text-[#4b4f4c] leading-relaxed">{line}</p>
              <ul className="mt-5 space-y-2 text-sm text-[#2b2f2c]">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4a7c12]" /> {p}
                  </li>
                ))}
              </ul>
              <span className="mt-8 pt-5 border-t border-black/[0.06] inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b0d0c] group-hover:text-[#4a7c12] transition-colors">
                Learn more <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
