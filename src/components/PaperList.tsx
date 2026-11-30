import React from "react";
import { ArrowUpRight } from "lucide-react";
import { formatPaperDate, type Paper } from "@/content/papers";

/** A clean list of papers; each row links to its DOI. */
export function PaperList({ papers, showSummary = true }: { papers: Paper[]; showSummary?: boolean }) {
  return (
    <ul className="divide-y divide-[#e3e8f2] border-y border-[#e3e8f2]">
      {papers.map((p) => (
        <li key={p.doi}>
          <a
            href={`https://doi.org/${p.doi}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-2 py-6 sm:grid-cols-[140px_1fr_auto] sm:gap-8 items-start"
          >
            <div className="text-sm text-[#51607a]">
              <div>{formatPaperDate(p.date)}</div>
              <div className="mt-1 text-[#1f4fd1] font-medium">{p.area}</div>
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#071330] leading-snug group-hover:text-[#1f4fd1] transition-colors">
                {p.title}
              </h3>
              {showSummary && <p className="mt-2 text-[15px] text-[#51607a] leading-relaxed">{p.summary}</p>}
              <p className="mt-2 text-xs text-[#8a97ad]">
                {p.authors} · DOI {p.doi}
              </p>
            </div>
            <ArrowUpRight className="hidden sm:block w-5 h-5 text-[#8a97ad] group-hover:text-[#1f4fd1] transition-colors" />
          </a>
        </li>
      ))}
    </ul>
  );
}
