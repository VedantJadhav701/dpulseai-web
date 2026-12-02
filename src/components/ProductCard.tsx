import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { Product, ProductStatus } from "@/content/products";
import { DemoVideoButton } from "@/components/DemoVideoButton";

const statusStyle: Record<ProductStatus, string> = {
  Deployed: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Delivered: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  Participated: "bg-amber-50 text-amber-700 ring-amber-600/15",
  "In development": "bg-[#1f4fd1]/[0.08] text-[#1f4fd1] ring-[#1f4fd1]/15",
  POC: "bg-slate-100 text-slate-700 ring-slate-500/15",
};

/**
 * Product / project card.
 *  - Client-facing products (no `url`): "Talk to us about this" → contact page with the topic pre-filled.
 *  - Internal projects (`url`, used on /developers): "Open project" → external link.
 *  - `demo` set: adds a "Watch demo" button.
 */
export function ProductCard({ product, category }: { product: Product; category?: string }) {
  const { name, line, status, client, url, badge, demo, demoPoster } = product;

  return (
    <div
      data-spotlight
      className="spotlight group flex flex-col h-full rounded-xl bg-white p-7 shadow-[0_1px_2px_rgba(7,19,48,0.05),inset_0_0_0_1px_#e3e8f2] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(7,19,48,0.25),inset_0_0_0_1px_rgba(31,79,209,0.35)]"
    >
      {category && <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-[#51607a]">{category}</p>}
      {(status || badge) && (
        <div className="flex flex-wrap items-center gap-2">
          {status && (
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full ring-1 ${statusStyle[status]}`}>
              {(status === "Deployed" || status === "Delivered") && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
              {status}
            </span>
          )}
          {badge && (
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 ring-1 ring-orange-600/15">
              {badge}
            </span>
          )}
        </div>
      )}
      <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-[#071330]">{name}</h3>
      {client && <p className="mt-1 text-sm font-medium text-[#1f4fd1]">{client}</p>}
      <p className="mt-2 text-[15px] leading-relaxed text-[#51607a]">{line}</p>

      <div className="mt-auto pt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        {demo && <DemoVideoButton src={demo} poster={demoPoster} title={name} />}
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071330] hover:text-[#1f4fd1] transition-colors"
          >
            Open project
            <span className="w-7 h-7 rounded-full bg-[#071330] text-white flex items-center justify-center transition-all group-hover:bg-[#1f4fd1] group-hover:rotate-45">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </a>
        ) : (
          <Link
            href={`/contact?topic=${encodeURIComponent(name)}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071330] hover:text-[#1f4fd1] transition-colors"
          >
            Talk to us about this <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
