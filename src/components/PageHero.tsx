import React from "react";

interface PageHeroProps {
  label: string;
  headline: string;
  description?: string;
  image?: string;
  alt?: string;
  overlay?: string;
}

/** Short navy banner at the top of inner pages. */
const PageHero: React.FC<PageHeroProps> = ({ label, headline, description }) => (
  <section className="bg-[#071330] text-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-36 pb-16 sm:pt-40 sm:pb-20">
      <p className="text-xs uppercase tracking-[0.25em] text-[#6ea8ff]">{label}</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] max-w-3xl">
        {headline}
      </h1>
      {description && <p className="mt-4 text-base sm:text-lg text-white/65 max-w-2xl">{description}</p>}
    </div>
  </section>
);

export default PageHero;
