import React from "react";
import { ArrowUpRight } from "lucide-react";
import { formatPaperDate, type Paper } from "@/content/papers";

/** A clean list of papers; each row links to its DOI. */
export function PaperList({ papers, showSummary = true }: { papers: Paper[]; showSummary?: boolean }) {
  return (
    <ul data-reveal-stagger className="divide-y divide-[#e3e8f2] border-y border-[#e3e8f2]">
      {papers.map((p) => (
        <li key={p.doi}>
          <a
            href={`https://doi.org/${p.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-2 py-7 sm:grid-cols-[140px_1fr_auto] sm:gap-8 items-start rounded-2xl transition-colors hover:bg-[#f5f7fc] sm:px-4 sm:-mx-4"
          >
            <div className="text-sm text-[#51607a]">
              <div>{formatPaperDate(p.date)}</div>
              <div className="mt-1 text-[#1f4fd1] font-medium">{p.area}</div>
            </div>
            <div>
              <h3 className="text-lg sm:text-2xl font-medium tracking-[-0.02em] text-[#071330] leading-snug group-hover:text-[#1f4fd1] transition-colors">
                {p.title}
              </h3>
              {showSummary && <p className="mt-2 text-[15px] text-[#51607a] leading-relaxed">{p.summary}</p>}
              <p className="mt-2 text-xs text-[#8a97ad]">
                {p.authors} · DOI {p.doi}
              </p>
            </div>
            <span className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center shadow-[inset_0_0_0_1px_#e3e8f2] text-[#071330] transition-all group-hover:bg-[#071330] group-hover:text-white group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
