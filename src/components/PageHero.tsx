import React from "react";

interface PageHeroProps {
  label: string;
  headline: React.ReactNode;
  description?: string;
  image?: string;
  alt?: string;
  overlay?: string;
}

/** Navy banner at the top of inner pages, with glow, dot grid and grain. */
const PageHero: React.FC<PageHeroProps> = ({ label, headline, description }) => (
  <section className="noise relative overflow-hidden bg-[#050d24] text-white">
    <div aria-hidden className="absolute -top-56 right-[-10%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(63,111,224,0.32),transparent_65%)]" />
    <div aria-hidden className="absolute inset-0 dot-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" />
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-40 pb-20 sm:pt-48 sm:pb-24">
      <span
        data-reveal
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-1.5 text-sm text-white/80"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#6ea8ff] shadow-[0_0_10px_#6ea8ff]" />
        {label}
      </span>
      <h1 data-reveal className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.04em] leading-[1.02] max-w-4xl">
        {headline}
      </h1>
      {description && (
        <p data-reveal className="mt-5 text-base sm:text-lg text-white/65 max-w-2xl">
          {description}
        </p>
      )}
    </div>
  </section>
);

export default PageHero;
