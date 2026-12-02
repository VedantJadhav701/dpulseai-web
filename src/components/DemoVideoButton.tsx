"use client";

import React, { useEffect, useState } from "react";
import { Play, X } from "lucide-react";

/** "Watch demo" button that opens the product's demo video in a modal. */
export function DemoVideoButton({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4fd1] hover:underline"
      >
        <span className="w-6 h-6 rounded-full bg-[#1f4fd1] text-white flex items-center justify-center">
          <Play className="w-3 h-3 fill-current" />
        </span>
        Watch demo
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={`${title} demo`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#050d24]/80 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close demo"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <video src={src} poster={poster} controls autoPlay playsInline className="w-full rounded-xl bg-black" />
            <p className="mt-3 text-sm text-white/70">{title} — demo</p>
          </div>
        </div>
      )}
    </>
  );
}
