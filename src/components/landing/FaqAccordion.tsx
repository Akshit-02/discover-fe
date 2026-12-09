"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Accessible accordion. Answers stay in the DOM (collapsed with grid-rows), so they're crawlable
 * and match the FAQPage structured data.
 */
const FaqAccordion = ({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="border-t border-charcoal/[0.08]">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="border-b border-charcoal/[0.08]">
            <h3>
              <button
                type="button"
                id={`${base}-q-${i}`}
                aria-expanded={on}
                aria-controls={`${base}-a-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral/50"
              >
                <span
                  className={cn(
                    "text-[16.5px] font-semibold leading-snug tracking-[-0.01em] transition-colors sm:text-[17.5px]",
                    on ? "text-charcoal" : "text-charcoal-600 group-hover:text-charcoal",
                  )}
                >
                  {f.q}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    on ? "bg-coral text-white" : "bg-charcoal/[0.05] text-charcoal-500 group-hover:bg-charcoal/[0.08]",
                  )}
                >
                  <span className="absolute h-[1.5px] w-3 rounded bg-current" />
                  <span
                    className={cn(
                      "absolute h-3 w-[1.5px] rounded bg-current transition-transform duration-300 ease-out",
                      on && "rotate-90 scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`${base}-a-${i}`}
              role="region"
              aria-labelledby={`${base}-q-${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" aria-hidden={!on}>
                <p
                  className={cn(
                    "max-w-[680px] pb-6 pr-10 text-[15px] leading-[1.7] text-charcoal-500 transition-opacity duration-500",
                    on ? "opacity-100" : "opacity-0",
                  )}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccordion;
