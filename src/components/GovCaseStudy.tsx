import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Trophy } from "lucide-react";
import type { ProductGroup } from "@/content/products";
import { caseStudies } from "@/content/caseStudies";
import { GallerySlideshow } from "@/components/GallerySlideshow";

/** Featured government deployment: overview, the applications, training photos and the ERMS workflow. */
export function GovCaseStudy({ group }: { group: ProductGroup }) {
  const cs = group.caseStudy ? caseStudies[group.caseStudy] : undefined;
  if (!cs) return null;

  return (
    <article className="rounded-2xl bg-white shadow-[inset_0_0_0_1px_#e3e8f2,0_20px_50px_-30px_rgba(7,19,48,0.25)] overflow-hidden">
      {/* Header */}
      <div className="p-6 sm:p-10 border-b border-[#e3e8f2]">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full ring-1 bg-emerald-50 text-emerald-700 ring-emerald-600/15">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {cs.label}
        </span>
        <h3 className="mt-5 text-3xl sm:text-4xl font-medium tracking-[-0.035em] text-[#071330] max-w-3xl">{cs.title}</h3>
        <p className="mt-4 text-lg text-[#51607a] leading-relaxed max-w-3xl">{cs.summary}</p>
        {cs.award && (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-amber-50 px-4 py-3.5 ring-1 ring-amber-500/25 max-w-3xl">
            <span className="shrink-0 w-9 h-9 rounded-full bg-amber-400/90 text-white flex items-center justify-center">
              <Trophy className="w-4.5 h-4.5" />
            </span>
            <p className="text-[15px] font-medium text-amber-900 leading-snug pt-1">{cs.award}</p>
          </div>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {cs.highlights.map((h) => (
            <li key={h} className="px-3.5 py-1.5 rounded-full bg-[#f5f7fc] text-sm text-[#071330] shadow-[inset_0_0_0_1px_#e3e8f2]">
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* Training slideshow + applications */}
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr]">
        <GallerySlideshow slides={cs.gallery} label="On-site training" />

        <div>
          <p className="label">The applications</p>
          <ul className="mt-4 divide-y divide-[#e3e8f2] border-y border-[#e3e8f2]">
            {group.products.map((app, n) => (
              <li key={app.name} className="py-4">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#8a97ad] pt-1.5 w-5">0{n + 1}</span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-xl font-medium tracking-[-0.02em] text-[#071330]">{app.name}</h4>
                      {app.platforms?.map((pl) => (
                        <span
                          key={pl}
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ring-1 ${
                            pl === "Mobile app"
                              ? "bg-[#1f4fd1]/[0.08] text-[#1f4fd1] ring-[#1f4fd1]/20"
                              : "bg-slate-50 text-slate-600 ring-slate-400/20"
                          }`}
                        >
                          {pl === "Mobile app" ? <Smartphone className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                          {pl}
                        </span>
                      ))}
                    </div>
                    <p className="mt-1 text-[15px] text-[#51607a] leading-relaxed">{app.line}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href={`/contact?topic=${encodeURIComponent("E-governance applications")}`}
            className="mt-6 btn btn-dark"
          >
            Talk to us about this <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ERMS workflow */}
      <div className="p-6 sm:p-10 bg-[#f5f7fc] border-t border-[#e3e8f2]">
        <p className="label">{cs.workflowTitle}</p>
        <ol data-reveal-stagger className="mt-6 grid gap-px bg-[#e3e8f2] rounded-xl overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
          {cs.workflow.map((step, n) => (
            <li key={step.title} className="bg-white p-6">
              <span className="font-mono text-sm text-[#1f4fd1]">0{n + 1}</span>
              <h5 className="mt-3 text-lg font-medium tracking-[-0.02em] text-[#071330]">{step.title}</h5>
              <p className="mt-1.5 text-[15px] text-[#51607a] leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </article>
  );
}
