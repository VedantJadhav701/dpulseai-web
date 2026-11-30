import React from "react";

interface PageHeroProps {
  label: string;
  headline: React.ReactNode;
  description?: string;
  image?: string;
  alt?: string;
  overlay?: string;
}

/** Light banner at the top of inner pages: soft blue wash fading to white, with grain. */
const PageHero: React.FC<PageHeroProps> = ({ label, headline, description }) => (
  <section className="relative overflow-hidden hero-wash-soft noise noise-light text-[#071330]">
    <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-40 pb-16 sm:pt-48 sm:pb-20 text-center">
      <span
        data-reveal
        className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 backdrop-blur-md px-4 py-1.5 text-sm text-[#1f3a8a] shadow-[0_4px_14px_rgba(16,16,64,0.12)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#1f4fd1] shadow-[0_0_8px_#4c7dff]" />
        {label}
      </span>
      <h1
        data-reveal
        className="mt-6 mx-auto text-5xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.04em] leading-[1.02] max-w-4xl"
      >
        {headline}
      </h1>
      {description && (
        <p data-reveal className="mt-5 mx-auto text-base sm:text-lg text-[#3d4a66] max-w-2xl">
          {description}
        </p>
      )}
    </div>
  </section>
);

export default PageHero;
