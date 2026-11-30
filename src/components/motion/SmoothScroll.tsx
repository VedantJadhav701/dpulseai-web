"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Site-wide motion:
 *  - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
 *  - Generic scroll reveals: add `data-reveal` to any element (fades up as it enters),
 *    or `data-reveal-stagger` to a container to reveal its children one after another.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  // Lenis — created once for the whole app
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      anchors: { offset: -96 },
      stopInertiaOnNavigate: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Recalculate trigger positions once web fonts have loaded and changed line heights
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // Cursor spotlight for any element with [data-spotlight] (see .spotlight in globals.css)
    const onPointer = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Reveal animations — re-scanned on every route change
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {});
    // Created after the page's own ScrollTriggers (pins etc.) so positions include pin spacing
    const setup = window.setTimeout(() => ctx.add(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }), 60);

    // Layout can shift after the page paints (images, fonts) — re-measure shortly after
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      window.clearTimeout(setup);
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
