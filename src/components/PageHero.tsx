import React from "react";

interface PageHeroProps {
  label: string;
  headline: string;
  image?: string;
  alt?: string;
  overlay?: string;
  description?: string;
}

/** Banner at the top of every inner page: dark graphite, optional photo behind. */
const PageHero: React.FC<PageHeroProps> = ({ label, headline, description, image }) => {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b0d0c] text-white">
      {image && (
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-35 grayscale"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d0c] via-[#0b0d0c]/85 to-[#0b0d0c]/40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#b8f25c]">
          <span className="w-2 h-2 rounded-full bg-[#b8f25c]" />
          {label}
        </p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.06] max-w-4xl">
          {headline}
        </h1>
        {description && (
          <p className="mt-5 text-base sm:text-lg text-white/70 max-w-2xl leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
