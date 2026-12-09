"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * One IntersectionObserver for the whole landing page: marks [data-reveal] elements data-shown="true"
 * the first time they enter the viewport (CSS in globals.css does the animating), and reports
 * clicks on [data-cta] links to the existing GTM dataLayer. Only the CTA id and destination path are sent.
 */
const LandingEffects = () => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-live");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "true";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    const observeAll = () =>
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((el) => observer.observe(el));
    observeAll();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cta]");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "cta_click", cta_id: el.dataset.cta, cta_destination: href.split("?")[0] });
    };
    document.addEventListener("click", onClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
};

export default LandingEffects;

/** Inline, render-blocking flag so hidden-until-revealed styles apply before first paint (no flash). */
export const RevealReadyScript = () => (
  <script
    // Static string; adds a class only when the user hasn't asked for reduced motion.
    dangerouslySetInnerHTML={{
      __html:
        "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reveal-ready')}catch(e){}",
    }}
  />
);
