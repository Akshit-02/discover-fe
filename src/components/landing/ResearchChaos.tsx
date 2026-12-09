"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Funnel, Table } from "@phosphor-icons/react";
import Avatar from "@/components/ui/Avatar";
import { cn } from "@/lib/utils/cn";
import { fmt, pct, QUALITY_TONE, qualityOf, SAMPLE_CREATORS } from "./sampleData";

/*
 * "Manual research" → "With Kudozz": the same four creator fragments move from a cluttered desk of
 * hashtag tabs, a half-filled sheet and a sticky note into one filtered, sorted list.
 * Transform/opacity only; positions are fractions of the measured stage.
 */

const CREATORS = ["riya.wears", "sanastyles", "arjun.threads", "aditi.kitchen"]
  .map((h) => SAMPLE_CREATORS.find((c) => c.handle === h)!)
  .sort((a, b) => b.er - a.er);

const SCATTER = [
  { x: 0.03, y: 0.6, r: -6, s: 0.78 },
  { x: 0.33, y: 0.09, r: 5, s: 0.72 },
  { x: 0.3, y: 0.79, r: 3, s: 0.74 },
  { x: 0.02, y: 0.31, r: -3, s: 0.72 },
];

type Mode = "manual" | "kudozz";

const ResearchChaos = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [mode, setMode] = useState<Mode>("manual");
  const touched = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        window.setTimeout(() => !touched.current && setMode("kudozz"), 1400);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };

  const { w, h } = size;
  const ready = w > 0;
  const W = Math.min(w * 0.86, 440);
  const ordered = mode === "kudozz";
  const panelX = (w - W) / 2;
  const rowH = w < 420 ? 58 : 62;
  const listTop = h * 0.5 - (rowH * CREATORS.length) / 2 + 18;

  const clutter = (x: number, y: number, r: number) =>
    ({
      transform: ordered
        ? `translate(${x * w}px, ${y * h}px) rotate(${r}deg) scale(0.9)`
        : `translate(${x * w}px, ${y * h}px) rotate(${r}deg)`,
    }) as React.CSSProperties;

  const piece = "absolute left-0 top-0 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]";

  return (
    <div>
      <div role="group" aria-label="Compare research methods" className="mb-4 inline-flex rounded-full bg-cream/[0.06] p-1 ring-1 ring-cream/10">
        {(
          [
            ["manual", "Manual research"],
            ["kudozz", "With Kudozz"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => choose(m)}
            className={cn(
              "rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/60",
              mode === m ? "bg-cream text-ink" : "text-cream/60 hover:text-cream",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        ref={stageRef}
        role="img"
        aria-label={
          ordered
            ? "Four creators arranged in one list, filtered by niche, state and engagement and sorted by engagement rate."
            : "Creator research spread across hashtag tabs, a half-filled spreadsheet and sticky notes."
        }
        className="dot-grid-light relative h-[440px] overflow-hidden rounded-[28px] bg-ink-800 ring-1 ring-cream/10 sm:h-[480px]"
      >
        <div className={cn("transition-opacity duration-300", ready ? "opacity-100" : "opacity-0")} aria-hidden>
          {/* hashtag tab */}
          <div className={cn(piece, "w-[230px] sm:w-[260px]", ordered && "opacity-0")} style={clutter(0.5, 0.36, 4)}>
            <div className="overflow-hidden rounded-xl bg-[#2A241F] ring-1 ring-cream/10">
              <div className="flex items-center gap-1.5 border-b border-cream/10 px-3 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cream/25" />
                <span className="truncate text-[10.5px] text-cream/50">instagram.com/explore/tags/mumbaifashion</span>
              </div>
              <div className="grid grid-cols-3 gap-1 p-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className={cn("aspect-square rounded-md", i % 3 === 1 ? "bg-coral/25" : "bg-cream/10")} />
                ))}
              </div>
            </div>
          </div>

          {/* spreadsheet */}
          <div className={cn(piece, "w-[240px] sm:w-[270px]", ordered && "opacity-0")} style={clutter(0.05, 0.05, -4)}>
            <div className="overflow-hidden rounded-xl bg-[#F4F1EC] text-[10px] text-charcoal-600 shadow-lg">
              <div className="flex items-center gap-1.5 bg-emerald-700 px-3 py-1.5 text-[10px] font-semibold text-white">
                <Table size={11} weight="bold" />
                creators_FINAL_v3.xlsx
              </div>
              {[
                ["handle", "followers", "ER?", "contacted"],
                ["@riya.wears", "8.4k", "??", "DM'd"],
                ["@sanastyles", "6k-ish", "", ""],
                ["@arjun.thr…", "", "check", "?"],
              ].map((row, i) => (
                <div key={i} className={cn("grid grid-cols-[1.4fr_1fr_0.7fr_1fr] border-b border-charcoal/10", i === 0 && "font-bold text-charcoal-400")}>
                  {row.map((c, j) => (
                    <span key={j} className="truncate border-r border-charcoal/10 px-1.5 py-1 last:border-0">
                      {c}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* sticky note */}
          <div className={cn(piece, "w-[140px]", ordered && "opacity-0")} style={clutter(0.62, 0.68, 7)}>
            <div className="rounded-md bg-tangerine-300 p-3 text-[11px] font-semibold leading-snug text-ink shadow-lg">
              who was that Pune food creator from last month??
            </div>
          </div>

          {/* filtered list panel (Kudozz state) */}
          <div
            className={cn(piece, "rounded-[22px] bg-white/[0.04] ring-1 ring-cream/10", ordered ? "opacity-100" : "opacity-0")}
            style={{
              width: W + 24,
              height: rowH * CREATORS.length + 74,
              transform: `translate(${panelX - 12}px, ${listTop - 62}px) scale(${ordered ? 1 : 0.96})`,
            }}
          >
            <div className="flex items-center gap-2 px-4 pt-3.5 text-[11px] font-semibold text-cream/70">
              <Funnel size={12} weight="fill" className="text-tangerine" />
              <span className="truncate">Fashion · Food · Maharashtra · ER ≥ 3%</span>
              <span className="ml-auto whitespace-nowrap text-cream/40">By engagement</span>
            </div>
          </div>

          {/* creator fragments */}
          {CREATORS.map((c, i) => {
            const s = SCATTER[i];
            const q = qualityOf(c);
            return (
              <div
                key={c.handle}
                className={piece}
                style={{
                  width: W,
                  transitionDelay: ordered ? `${i * 70}ms` : "0ms",
                  transform: ordered
                    ? `translate(${panelX}px, ${listTop + i * rowH}px)`
                    : `translate(${s.x * w}px, ${s.y * h}px) rotate(${s.r}deg) scale(${s.s})`,
                  transformOrigin: "top left",
                }}
              >
                <div
                  className={cn(
                    "flex h-[50px] items-center gap-3 rounded-2xl bg-white px-3 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] transition-[border-radius] sm:h-[54px]",
                  )}
                >
                  <Avatar name={c.name} seed={c.handle} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-bold text-charcoal">{c.name}</span>
                    <span className="block truncate text-[10.5px] text-charcoal-400">
                      @{c.handle} · {c.city}
                    </span>
                  </span>
                  <span className="relative flex h-full items-center">
                    <span
                      className={cn(
                        "absolute right-0 whitespace-nowrap rounded-full bg-sand-100 px-2 py-0.5 text-[10px] font-semibold text-charcoal-400 transition-opacity duration-500",
                        ordered && "opacity-0",
                      )}
                    >
                      followers?
                    </span>
                    <span
                      className={cn(
                        "flex items-center gap-2 transition-opacity duration-500",
                        ordered ? "opacity-100 delay-500" : "opacity-0",
                      )}
                    >
                      <span className="hidden text-right text-[11.5px] font-bold tabular-nums text-charcoal min-[400px]:block">
                        {fmt(c.followers)}
                      </span>
                      <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums", QUALITY_TONE[q.tone])}>
                        {pct(c.er)}
                      </span>
                      <span
                        className={cn(
                          "flex h-5 w-5 items-center justify-center rounded-md",
                          i < 2 ? "bg-coral text-white" : "ring-1 ring-sand-300",
                        )}
                      >
                        {i < 2 && <Check size={11} weight="bold" />}
                      </span>
                    </span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mt-3 text-[12px] text-cream/40">Illustration with sample creators.</p>
    </div>
  );
};

export default ResearchChaos;
