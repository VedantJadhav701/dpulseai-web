import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/content/products";

const statusStyle: Record<Product["status"], string> = {
  Live: "bg-emerald-50 text-emerald-700",
  "In development": "bg-[#1f4fd1]/10 text-[#1f4fd1]",
  Delivered: "bg-slate-100 text-slate-700",
};

export function ProductCard({ product, category }: { product: Product; category?: string }) {
  const { name, line, status, url, badge } = product;
  const body = (
    <>
      {category && <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-[#51607a]">{category}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[status]}`}>{status}</span>
        {badge && <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-orange-50 text-orange-700">{badge}</span>}
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold text-[#071330]">{name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-[#51607a]">{line}</p>
      {url && (
        <span className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#1f4fd1]">
          Try it <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      )}
    </>
  );
  const cls = "group flex flex-col h-full rounded-2xl border border-[#e3e8f2] bg-white p-6 transition-all";
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} hover:border-[#1f4fd1]/40 hover:shadow-[0_8px_30px_rgba(7,19,48,0.08)]`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
