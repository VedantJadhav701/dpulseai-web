import React from "react";
import Link from "next/link";
import { ArrowUpRight, Lock, ServerCog, Workflow } from "lucide-react";

const points = [
  { icon: Lock, text: "Private models that run on your own hardware" },
  { icon: ServerCog, text: "Small language models tuned to your domain" },
  { icon: Workflow, text: "Automation for records, workflows and operations" },
];

export function EnterpriseBand() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-[#16191a] p-8 sm:p-12 lg:p-14 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#b8f25c]">Enterprise AI</p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
              The same AI that runs our robots, working for your organisation.
            </h2>
            <Link
              href="/enterprise-ai"
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white text-[#0b0d0c] font-semibold hover:bg-[#b8f25c] transition-colors"
            >
              Explore Enterprise AI <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <ul className="space-y-4">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 rounded-lg border border-white/10 p-4">
                <span className="w-10 h-10 rounded-md bg-white/5 text-[#b8f25c] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-white/80">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
