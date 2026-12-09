"use client";

import { useMemo, useState } from "react";
import {
  ArrowCounterClockwise,
  ArrowsDownUp,
  Check,
  Coins,
  Eye,
  Folders,
  Heart,
  MapPin,
  Plus,
  Tag,
  UsersThree,
} from "@phosphor-icons/react";
import Avatar from "@/components/ui/Avatar";
import { CREDIT_COSTS, FILTER_UNLOCK_HOURS } from "@/lib/constants/credits";
import { cn } from "@/lib/utils/cn";
import { fmt, pct, QUALITY_TONE, qualityOf, SAMPLE_CREATORS, SampleCreator, tierOf } from "./sampleData";

/*
 * Interactive preview: filters, sorting and a shortlist over a fixed set of sample creators, all in memory.
 * It demonstrates how the Discover screen responds; it is not connected to the creator database.
 */

const NICHE_OPTS = ["Fashion & Lifestyle", "Beauty & Skincare", "Food & Beverages", "Health & Fitness"];
const CITY_OPTS = ["Mumbai", "Pune", "Bengaluru", "Delhi"];
const SIZE_OPTS = ["Nano", "Micro"] as const;
const SORTS = [
  { id: "er", label: "Highest engagement", fn: (a: SampleCreator, b: SampleCreator) => b.er - a.er },
  { id: "followers", label: "Most followers", fn: (a: SampleCreator, b: SampleCreator) => b.followers - a.followers },
  { id: "views", label: "Most avg. views", fn: (a: SampleCreator, b: SampleCreator) => b.views - a.views },
];

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

const Chip = ({
  active,
  onClick,
  children,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-[12.5px] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50",
      active
        ? "border-charcoal bg-charcoal text-cream"
        : "border-sand-200 bg-white text-charcoal-600 hover:border-sand-300 hover:text-charcoal",
    )}
  >
    {active ? <Check size={11} weight="bold" className="text-tangerine" /> : icon}
    {children}
  </button>
);

const Group = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <fieldset className="min-w-0">
    <legend className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-charcoal-400">{label}</legend>
    <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible">{children}</div>
  </fieldset>
);

const DiscoveryShowcase = () => {
  const [niches, setNiches] = useState<string[]>(["Fashion & Lifestyle", "Beauty & Skincare"]);
  const [cities, setCities] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [sort, setSort] = useState(SORTS[0]);
  const [saved, setSaved] = useState<string[]>(["kavya.glow"]);

  const results = useMemo(
    () =>
      SAMPLE_CREATORS.filter(
        (c) =>
          (!niches.length || niches.includes(c.niche)) &&
          (!cities.length || cities.includes(c.city)) &&
          (!sizes.length || sizes.includes(tierOf(c))),
      ).sort(sort.fn),
    [niches, cities, sizes, sort],
  );
  const usesAdvanced = niches.length > 0 || cities.length > 0;
  const resultKey = `${niches}|${cities}|${sizes}|${sort.id}`;
  const savedCreators = saved.map((h) => SAMPLE_CREATORS.find((c) => c.handle === h)!);

  const reset = () => {
    setNiches([]);
    setCities([]);
    setSizes([]);
    setSort(SORTS[0]);
  };

  return (
    <div className="overflow-hidden rounded-[24px] bg-white shadow-frame sm:rounded-[28px]">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* ------------------------------------------------ filters */}
        <div className="space-y-5 border-b border-sand-100 bg-cream/40 p-5 lg:border-b-0 lg:border-r lg:p-6">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-bold text-charcoal">Filters</p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[12px] font-semibold text-charcoal-400 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
            >
              <ArrowCounterClockwise size={12} weight="bold" aria-hidden />
              Reset
            </button>
          </div>
          <Group label="Niche">
            {NICHE_OPTS.map((n) => (
              <Chip key={n} active={niches.includes(n)} onClick={() => setNiches((v) => toggle(v, n))} icon={<Tag size={11} />}>
                {n}
              </Chip>
            ))}
          </Group>
          <Group label="City">
            {CITY_OPTS.map((c) => (
              <Chip key={c} active={cities.includes(c)} onClick={() => setCities((v) => toggle(v, c))} icon={<MapPin size={11} />}>
                {c}
              </Chip>
            ))}
          </Group>
          <Group label="Creator size">
            {SIZE_OPTS.map((s) => (
              <Chip key={s} active={sizes.includes(s)} onClick={() => setSizes((v) => toggle(v, s))} icon={<UsersThree size={11} />}>
                {s === "Nano" ? "Nano · under 10K" : "Micro · 10K–100K"}
              </Chip>
            ))}
          </Group>

          <p
            className={cn(
              "flex gap-2 rounded-xl p-3 text-[12px] leading-relaxed transition-colors duration-300",
              usesAdvanced ? "bg-tangerine-50 text-charcoal-600 ring-1 ring-tangerine-200" : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100",
            )}
          >
            <Coins size={15} weight="fill" className={cn("mt-px shrink-0", usesAdvanced ? "text-tangerine-500" : "text-emerald-600")} aria-hidden />
            {usesAdvanced ? (
              <span>
                In the app, niche and location are advanced filters: {CREDIT_COSTS.advancedFilter} credits per filter set,
                free to re-run for {FILTER_UNLOCK_HOURS} hours.
              </span>
            ) : (
              <span>Follower-size filtering is part of free basic search in the app.</span>
            )}
          </p>
        </div>

        {/* ------------------------------------------------ results */}
        <div className="min-w-0 p-5 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13.5px] text-charcoal-500" aria-live="polite">
              <b className="font-bold text-charcoal">{results.length}</b> sample {results.length === 1 ? "creator" : "creators"}{" "}
              match
            </p>
            <div className="flex items-center gap-1 rounded-full bg-sand-50 p-1 ring-1 ring-sand-200/70">
              <ArrowsDownUp size={13} weight="bold" className="ml-2 text-charcoal-400" aria-hidden />
              {SORTS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={sort.id === s.id}
                  onClick={() => setSort(s)}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50",
                    sort.id === s.id ? "bg-white text-charcoal shadow-soft" : "text-charcoal-400 hover:text-charcoal",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <ul key={resultKey} className="mt-4 grid min-h-[300px] content-start gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {results.length === 0 && (
              <li className="card-in col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-sand-300 p-10 text-center">
                <p className="text-[14px] font-semibold text-charcoal">No sample creators match</p>
                <p className="mt-1 text-[13px] text-charcoal-400">Loosen a filter — just like in the app.</p>
              </li>
            )}
            {results.slice(0, 6).map((c, i) => {
              const q = qualityOf(c);
              const isSaved = saved.includes(c.handle);
              return (
                <li
                  key={c.handle}
                  className="card-in group rounded-[18px] border border-sand-200/80 bg-white p-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-coral/30 hover:shadow-lift"
                  style={{ "--d": `${i * 55}ms` } as React.CSSProperties}
                >
                  <div className="flex items-start gap-3">
                    <Avatar name={c.name} seed={c.handle} size="md" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-bold text-charcoal">{c.name}</p>
                      <p className="truncate text-[11.5px] text-charcoal-400">
                        @{c.handle} · {c.city}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSaved((v) => toggle(v, c.handle))}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${c.name} from shortlist` : `Add ${c.name} to shortlist`}
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50",
                        isSaved ? "bg-coral text-white" : "bg-sand-50 text-charcoal-500 ring-1 ring-sand-200 hover:bg-coral-50 hover:text-coral-700",
                      )}
                    >
                      {isSaved ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    <span className="rounded-full bg-charcoal px-2 py-0.5 text-[10px] font-semibold text-white">{tierOf(c)}</span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", QUALITY_TONE[q.tone])}>
                      {q.label} engagement
                    </span>
                  </div>
                  <dl className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-cream/70 px-3 py-2.5">
                    {[
                      { icon: UsersThree, k: "Followers", v: fmt(c.followers) },
                      { icon: Heart, k: "Eng.", v: pct(c.er) },
                      { icon: Eye, k: "Views", v: fmt(c.views) },
                    ].map(({ icon: Icon, k, v }) => (
                      <div key={k} className="min-w-0">
                        <dt className="flex items-center gap-1 text-[10px] font-medium text-charcoal-400">
                          <Icon size={10} weight="duotone" aria-hidden />
                          {k}
                        </dt>
                        <dd
                          className={cn(
                            "truncate text-[14px] font-bold tabular-nums text-charcoal",
                            sort.id === "er" && k === "Eng." && "text-coral-700",
                            sort.id === "followers" && k === "Followers" && "text-coral-700",
                            sort.id === "views" && k === "Views" && "text-coral-700",
                          )}
                        >
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>
          {results.length > 6 && (
            <p className="mt-3 text-[12px] text-charcoal-400">+{results.length - 6} more sample creators</p>
          )}

          {/* shortlist tray */}
          <div className="mt-5 flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-cream">
            <Folders size={18} weight="duotone" className="shrink-0 text-tangerine" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold">Shortlist · Summer edit</p>
              <p className="text-[11.5px] text-cream/50" aria-live="polite">
                {saved.length} {saved.length === 1 ? "creator" : "creators"} saved
              </p>
            </div>
            <div className="flex -space-x-2">
              {savedCreators.slice(0, 5).map((c) => (
                <span key={c.handle} className="card-in rounded-full ring-2 ring-ink">
                  <Avatar name={c.name} seed={c.handle} size="sm" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscoveryShowcase;
