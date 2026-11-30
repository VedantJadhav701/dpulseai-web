import React from "react";
import Link from "next/link";
import { Sprout, Factory, Warehouse, Building2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const areas = [
  {
    icon: Sprout,
    title: "Agriculture",
    text: "Our first focus. Farms face severe labour shortages at harvest — our robots pick, weed and monitor crops so growers can keep up.",
    href: "/agriculture",
    lead: true,
  },
  {
    icon: Factory,
    title: "Manufacturing",
    text: "Assembly, inspection and handling tasks that need precise, repeatable hands.",
    href: "/physical-ai",
  },
  {
    icon: Warehouse,
    title: "Warehousing & logistics",
    text: "Picking, sorting and moving goods safely around people.",
    href: "/physical-ai",
  },
  {
    icon: Building2,
    title: "Enterprise operations",
    text: "Private, on-device AI models that automate work inside organisations.",
    href: "/enterprise-ai",
  },
];

export function Applications() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Where our robots work"
          title="Starting in the field. Built for every workplace."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {areas.map(({ icon: Icon, title, text, href, lead }) => (
            <Link
              key={title}
              href={href}
              className={`group flex flex-col rounded-xl p-7 border transition-all hover:-translate-y-0.5 ${
                lead
                  ? "bg-[#0b0d0c] border-[#0b0d0c] text-white md:col-span-3"
                  : "bg-[#f4f4ef] border-black/[0.06] text-[#0b0d0c] hover:border-[#4a7c12]/40"
              }`}
            >
              <Icon className={`w-7 h-7 ${lead ? "text-[#b8f25c]" : "text-[#4a7c12]"}`} />
              {lead && (
                <span className="mt-5 self-start font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#b8f25c] text-[#0b0d0c]">
                  First focus
                </span>
              )}
              <h3 className={`mt-5 font-display font-semibold ${lead ? "text-3xl" : "text-xl"}`}>{title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${lead ? "text-white/70 max-w-2xl text-base sm:text-lg" : "text-[#4b4f4c]"}`}>{text}</p>
              <span className="mt-auto pt-6">
                <ArrowUpRight
                  className={`w-5 h-5 ${lead ? "text-white/60 group-hover:text-[#b8f25c]" : "text-[#0b0d0c]/40 group-hover:text-[#4a7c12]"} transition-colors`}
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
