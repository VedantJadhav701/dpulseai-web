import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/content/products";

const statusStyle: Record<Product["status"], string> = {
  Live: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  "In development": "bg-[#1f4fd1]/[0.08] text-[#1f4fd1] ring-[#1f4fd1]/15",
  Delivered: "bg-slate-100 text-slate-700 ring-slate-500/15",
};

export function ProductCard({ product, category }: { product: Product; category?: string }) {
  const { name, line, status, url, badge } = product;
  const body = (
    <>
      {category && <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-[#51607a]">{category}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full ring-1 ${statusStyle[status]}`}>
          {status === "Live" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
          {status}
        </span>
        {badge && (
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 ring-1 ring-orange-600/15">
            {badge}
          </span>
        )}
      </div>
      <h3 className="mt-6 text-2xl font-medium tracking-[-0.03em] text-[#071330]">{name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[#51607a]">{line}</p>
      {url && (
        <span className="mt-auto pt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#071330] group-hover:text-[#1f4fd1] transition-colors">
          Try it
          <span className="w-7 h-7 rounded-full bg-[#071330] text-white flex items-center justify-center transition-all group-hover:bg-[#1f4fd1] group-hover:rotate-45">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </span>
      )}
    </>
  );
  const cls =
    "spotlight group flex flex-col h-full rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(7,19,48,0.05),inset_0_0_0_1px_#e3e8f2] transition-[transform,box-shadow] duration-500";
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-spotlight
      className={`${cls} hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(7,19,48,0.25),inset_0_0_0_1px_rgba(31,79,209,0.35)]`}
    >
      {body}
    </a>
  ) : (
    <div data-spotlight className={cls}>
      {body}
    </div>
  );
}
