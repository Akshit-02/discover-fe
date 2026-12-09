"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  ArrowsDownUp,
  ChartLineUp,
  Check,
  Coins,
  Compass,
  EnvelopeSimple,
  Eye,
  Folders,
  Heart,
  ImagesSquare,
  Lifebuoy,
  LockSimple,
  MagnifyingGlass,
  MapPin,
  Phone,
  Plus,
  SlidersHorizontal,
  Tag,
  UsersThree,
} from "@phosphor-icons/react";
import Avatar from "@/components/ui/Avatar";
import { CREDIT_COSTS, SIGNUP_CREDITS } from "@/lib/constants/credits";
import { cn } from "@/lib/utils/cn";
import { fmt, pct, QUALITY_TONE, qualityOf, SAMPLE_CREATORS, tierOf } from "./sampleData";

/*
 * Scripted, non-interactive walkthrough of the real Discover flow with sample creators:
 * apply advanced filters (−2 credits) → results → open a profile (−1 credit) → save to a list.
 * Plays once, then holds; reduced-motion users see the final state immediately.
 */

const FILTER_CHIPS = [
  { icon: Tag, label: "Fashion & Lifestyle" },
  { icon: MapPin, label: "Maharashtra" },
  { icon: ChartLineUp, label: "ER ≥ 3%" },
];
const RESULTS = SAMPLE_CREATORS.filter(
  (c) => c.niche === "Fashion & Lifestyle" && c.state === "Maharashtra" && c.er >= 3,
).sort((a, b) => b.er - a.er);
const PICK = RESULTS[0];

// step → ms after start
const TIMELINE = [0, 700, 1350, 2200, 3500, 4150, 5600, 6250, 7400];
const FINAL = TIMELINE.length - 1;
const SAVED_STEP = 7;
type Target = "filters" | "row" | "save" | null;
const CURSOR_TARGET: Record<number, Target> = { 1: "filters", 2: "filters", 4: "row", 5: "row", 6: "save", 7: "save" };

const HeroDemo = () => {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [reduced, setReduced] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLSpanElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const saveRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setStep(FINAL);
      return;
    }
    const timers = TIMELINE.map((t, i) => window.setTimeout(() => setStep(i), t + 400));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  const place = useCallback(() => {
    const target = CURSOR_TARGET[step];
    const el = target === "filters" ? filtersRef.current : target === "row" ? rowRef.current : target === "save" ? saveRef.current : null;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;
    const a = el.getBoundingClientRect();
    const b = wrap.getBoundingClientRect();
    const x = target === "row" ? a.left - b.left + Math.min(150, a.width * 0.35) : a.left - b.left + a.width * 0.55;
    setCursor({ x, y: a.top - b.top + a.height * 0.6 });
  }, [step]);

  useLayoutEffect(() => {
    place();
  }, [place]);
  useEffect(() => {
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  const filtered = step >= 2;
  const showRows = step >= 3;
  const opened = step >= 5;
  const saved = step >= SAVED_STEP;
  const credits = SIGNUP_CREDITS - (filtered ? CREDIT_COSTS.advancedFilter : 0) - (opened ? CREDIT_COSTS.openProfile : 0);
  const clicking = step === 2 || step === 5 || step === SAVED_STEP;
  const q = qualityOf(PICK);

  const replay = () => {
    setStep(0);
    setCursor(null);
    setRun((r) => r + 1);
  };

  return (
    <div className="relative">
      <div ref={wrapRef} className="relative" aria-hidden>
      {/* ---------------------------------------------------------------- app window */}
      <div className="relative overflow-hidden rounded-[20px] bg-white shadow-frame sm:rounded-[24px]">
        <div className="flex items-center gap-3 border-b border-sand-100 bg-sand-50/70 px-4 py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
          </span>
          <span className="mx-auto truncate rounded-md bg-white px-3 py-1 text-[11px] font-medium text-charcoal-400 ring-1 ring-sand-200/80">
            discover.kudozz.in/dashboard/discover
          </span>
          <span className="w-[42px]" />
        </div>

        <div className="flex">
          {/* icon rail, mirrors the dashboard sidebar */}
          <div className="hidden w-[52px] shrink-0 flex-col items-center gap-2 border-r border-sand-100 bg-cream/40 py-4 sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-charcoal text-cream">
              <Compass size={16} weight="duotone" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-charcoal-300">
              <Folders size={16} weight="duotone" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-charcoal-300">
              <Lifebuoy size={16} weight="duotone" />
            </span>
          </div>

          <div className="min-h-[392px] min-w-0 flex-1 p-3.5 sm:min-h-[470px] sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-[19px] leading-none tracking-[-0.01em] text-charcoal sm:text-[22px]">
                Discover <em className="text-coral">creators</em>
              </p>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full bg-tangerine-50 px-2.5 py-1 text-[11px] font-bold tabular-nums text-charcoal ring-1 ring-tangerine-200 transition-transform duration-300",
                  (step === 2 || step === 5) && "scale-110",
                )}
              >
                <Coins size={12} weight="fill" className="text-tangerine-500" />
                {credits} credits
              </span>
            </div>

            <div className="mt-3.5 flex gap-2">
              <div className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-sand-200 bg-white px-3">
                <MagnifyingGlass size={15} weight="bold" className="shrink-0 text-charcoal-300" />
                <span className="truncate text-[12.5px] text-charcoal-300">Search by name or @username…</span>
              </div>
              <span className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-sand-200 bg-white px-3 text-[12px] font-semibold text-charcoal md:inline-flex">
                <UsersThree size={14} weight="duotone" className="text-coral" />
                5K – 100K
              </span>
              <span
                ref={filtersRef}
                className={cn(
                  "inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 text-[12px] font-semibold transition-colors duration-300",
                  filtered ? "border-charcoal bg-charcoal text-white" : "border-sand-200 bg-white text-charcoal",
                )}
              >
                <SlidersHorizontal size={14} weight="duotone" className={filtered ? "text-tangerine" : "text-coral"} />
                <span className="hidden sm:inline">Advanced filters</span>
                <span className="sm:hidden">Filters</span>
                {filtered && (
                  <span className="card-in rounded-full bg-coral px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
                    {FILTER_CHIPS.length}
                  </span>
                )}
              </span>
            </div>

            <div className="mt-2.5 flex min-h-[26px] flex-wrap gap-1.5">
              {filtered &&
                FILTER_CHIPS.map(({ icon: Icon, label }, i) => (
                  <span
                    key={label}
                    className="card-in inline-flex items-center gap-1 rounded-full bg-coral-50 px-2.5 py-1 text-[11px] font-semibold text-coral-700"
                    style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                  >
                    <Icon size={11} weight="bold" />
                    {label}
                  </span>
                ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11.5px] text-charcoal-400">
              <span>
                {showRows ? (
                  <>
                    <b className="font-bold text-charcoal">{RESULTS.length}</b> sample creators match
                  </>
                ) : (
                  "Loading creators…"
                )}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-sand-200 px-2 py-1 font-semibold text-charcoal-600">
                <ArrowsDownUp size={11} weight="bold" />
                Highest engagement
              </span>
            </div>

            <div className="mt-2 overflow-hidden rounded-2xl border border-sand-100">
              <div className="grid grid-cols-[minmax(0,1fr)_64px_84px] gap-2 border-b border-sand-100 bg-sand-50/60 px-3 py-2 text-[9.5px] font-bold uppercase tracking-[0.08em] text-charcoal-400 sm:grid-cols-[minmax(0,1fr)_70px_96px_70px] sm:px-4">
                <span>Creator</span>
                <span className="text-right">Followers</span>
                <span className="text-right">Eng. rate</span>
                <span className="hidden text-right sm:block">Avg. views</span>
              </div>
              {showRows
                ? RESULTS.map((c, i) => {
                    const cq = qualityOf(c);
                    return (
                      <div
                        key={c.handle}
                        ref={i === 0 ? rowRef : undefined}
                        className={cn(
                          "card-in grid grid-cols-[minmax(0,1fr)_64px_84px] items-center gap-2 border-b border-sand-100 px-3 py-2.5 transition-colors duration-300 last:border-0 sm:grid-cols-[minmax(0,1fr)_70px_96px_70px] sm:px-4",
                          i === 0 && step >= 4 && "bg-coral-50/60",
                        )}
                        style={{ "--d": `${i * 110}ms` } as React.CSSProperties}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <Avatar name={c.name} seed={c.handle} size="sm" />
                          <span className="min-w-0">
                            <span className="block truncate text-[12.5px] font-bold text-charcoal">{c.name}</span>
                            <span className="block truncate text-[10.5px] text-charcoal-400">
                              @{c.handle} · {c.city}
                            </span>
                          </span>
                        </span>
                        <span className="text-right text-[12.5px] font-bold tabular-nums text-charcoal">
                          {fmt(c.followers)}
                          <span className="block text-[9.5px] font-medium text-charcoal-300">{tierOf(c)}</span>
                        </span>
                        <span className="flex flex-col items-end gap-0.5">
                          <span className="text-[12.5px] font-bold tabular-nums text-charcoal">{pct(c.er)}</span>
                          <span className={cn("rounded-full px-1.5 py-px text-[9px] font-bold", QUALITY_TONE[cq.tone])}>
                            {cq.label}
                          </span>
                        </span>
                        <span className="hidden text-right text-[12.5px] font-semibold tabular-nums text-charcoal-600 sm:block">
                          {fmt(c.views)}
                        </span>
                      </div>
                    );
                  })
                : [0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-2.5 border-b border-sand-100 px-3 py-3 last:border-0 sm:px-4">
                      <span className="h-8 w-8 rounded-full bg-sand-100" />
                      <span className="space-y-1.5">
                        <span className="block h-2.5 w-24 rounded bg-sand-100" />
                        <span className="block h-2 w-16 rounded bg-sand-100/70" />
                      </span>
                      <span className="ml-auto h-2.5 w-10 rounded bg-sand-100" />
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------------------- profile drawer (layered) */}
      <div
        className={cn(
          "relative z-10 mx-3 -mt-14 rounded-[20px] bg-white p-4 shadow-float transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:absolute sm:-right-4 sm:top-[148px] sm:mx-0 sm:mt-0 sm:w-[272px] lg:-right-6 xl:-right-12",
          opened ? "translate-x-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0 sm:translate-x-8 sm:translate-y-0",
        )}
      >
        <div className="flex items-center gap-3">
          <Avatar name={PICK.name} seed={PICK.handle} size="md" />
          <div className="min-w-0">
            <p className="truncate text-[14px] font-bold text-charcoal">{PICK.name}</p>
            <p className="truncate text-[11px] text-charcoal-400">
              @{PICK.handle} · {PICK.city}, {PICK.state}
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-2xl border border-sand-100 p-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10.5px] font-medium text-charcoal-400">Engagement rate</p>
              <p className="font-display text-[26px] leading-tight tracking-tight text-charcoal">{PICK.er.toFixed(2)}%</p>
            </div>
            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", QUALITY_TONE[q.tone])}>{q.label}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand-100">
            <div
              className="h-full origin-left rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-transform delay-300 duration-1000 ease-out"
              style={{ width: `${Math.min(PICK.er * 10, 100)}%`, transform: opened ? "scaleX(1)" : "scaleX(0)" }}
            />
          </div>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-1.5">
          {[
            { icon: UsersThree, k: "Followers", v: fmt(PICK.followers) },
            { icon: ImagesSquare, k: "Posts", v: String(PICK.posts) },
            { icon: Eye, k: "Avg. views", v: fmt(PICK.views) },
            { icon: Heart, k: "Avg. likes", v: String(PICK.likes) },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="rounded-xl bg-cream/70 px-2.5 py-1.5">
              <dt className="flex items-center gap-1 text-[9.5px] font-medium text-charcoal-400">
                <Icon size={10} weight="duotone" />
                {k}
              </dt>
              <dd className="text-[13.5px] font-bold tabular-nums text-charcoal">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-2 space-y-1.5">
          {[
            { icon: EnvelopeSimple, cost: CREDIT_COSTS.revealEmail },
            { icon: Phone, cost: CREDIT_COSTS.revealPhone },
          ].map(({ icon: Icon, cost }, i) => (
            <div key={i} className="flex items-center gap-2 rounded-xl border border-sand-100 px-2.5 py-1.5">
              <Icon size={13} weight="duotone" className="text-coral" />
              <span className="text-[11px] tracking-[0.2em] text-charcoal-300">••••••••</span>
              <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-charcoal px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                <LockSimple size={9} weight="bold" />
                {cost} {cost === 1 ? "credit" : "credits"}
              </span>
            </div>
          ))}
          <span
            ref={saveRef}
            className={cn(
              "flex h-9 items-center justify-center gap-1.5 rounded-xl text-[12px] font-semibold transition-colors duration-300",
              saved ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-coral text-white",
            )}
          >
            {saved ? <Check size={12} weight="bold" /> : <Plus size={12} weight="bold" />}
            {saved ? "Saved to list" : "Save to list"}
          </span>
        </div>
      </div>

      {/* ---------------------------------------------------------------- toast */}
      <div
        className={cn(
          "absolute left-3 top-3 z-20 flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[11.5px] font-medium text-cream shadow-float transition-[opacity,transform] duration-500 sm:bottom-5 sm:left-[72px] sm:top-auto",
          saved ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500">
          <Check size={9} weight="bold" className="text-white" />
        </span>
        Added to <b className="font-semibold">Festive drop — Maharashtra</b>
      </div>

      {/* ---------------------------------------------------------------- cursor */}
      {!reduced && cursor && (
        <span
          className={cn(
            "pointer-events-none absolute left-0 top-0 z-30 hidden transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] sm:block",
            step >= FINAL && "opacity-0",
          )}
          style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
        >
          <span
            className={cn(
              "absolute -left-3 -top-3 h-6 w-6 rounded-full bg-coral/30 transition-[transform,opacity] duration-300",
              clicking ? "scale-100 opacity-100" : "scale-0 opacity-0",
            )}
          />
          <svg width="18" height="20" viewBox="0 0 18 20" className="relative drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]">
            <path d="M1 1l6.2 17 2.4-7.2L17 8.4z" fill="#202124" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </span>
      )}

      </div>

      {step === FINAL && !reduced && (
        <button
          type="button"
          onClick={replay}
          aria-label="Replay the product demo"
          className="card-in absolute -bottom-12 left-0 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[12px] font-semibold text-charcoal-400 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 sm:bottom-auto sm:left-auto sm:right-0 sm:-top-9"
          style={{ "--d": "600ms" } as React.CSSProperties}
        >
          <ArrowClockwise size={13} weight="bold" />
          Replay
        </button>
      )}
    </div>
  );
};

export default HeroDemo;
