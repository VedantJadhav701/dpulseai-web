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
        className="label !text-[#1f3a8a] rounded-full bg-white/75 backdrop-blur-md px-3.5 py-2 shadow-[inset_0_0_0_1px_rgba(7,19,48,0.08),0_4px_12px_rgba(7,19,48,0.08)]"
      >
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
