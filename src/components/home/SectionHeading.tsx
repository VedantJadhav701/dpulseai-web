import React from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`font-mono text-xs uppercase tracking-[0.2em] ${dark ? "text-[#b8f25c]" : "text-[#4a7c12]"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08] ${
          dark ? "text-white" : "text-[#0b0d0c]"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${dark ? "text-white/65" : "text-[#4b4f4c]"}`}>{intro}</p>
      )}
    </div>
  );
}
