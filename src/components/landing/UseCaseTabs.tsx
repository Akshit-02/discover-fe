"use client";

import { useId, useState } from "react";
import {
  Briefcase,
  Coins,
  Copy,
  Folders,
  Megaphone,
  ShoppingBag,
  Storefront,
  Tag,
  MapPin,
  Translate,
  UsersThree,
} from "@phosphor-icons/react";
import Avatar from "@/components/ui/Avatar";
import { CREDIT_PACKS, formatInr } from "@/lib/constants/creditPacks";
import { SIGNUP_CREDITS, SIGNUP_CREDIT_DAYS } from "@/lib/constants/credits";
import { cn } from "@/lib/utils/cn";
import { fmt, pct, SAMPLE_CREATORS } from "./sampleData";

const byHandle = (h: string) => SAMPLE_CREATORS.find((c) => c.handle === h)!;

const BrandVisual = () => (
  <div className="space-y-3">
    <div className="flex flex-wrap gap-1.5">
      {[
        { icon: Tag, l: "Beauty & Skincare" },
        { icon: MapPin, l: "Delhi" },
        { icon: Translate, l: "Hindi" },
        { icon: UsersThree, l: "5K – 10K" },
      ].map(({ icon: Icon, l }) => (
        <span key={l} className="inline-flex items-center gap-1 rounded-full bg-coral-50 px-2.5 py-1 text-[11.5px] font-semibold text-coral-700">
          <Icon size={11} weight="bold" />
          {l}
        </span>
      ))}
    </div>
    {["farah.mua", "tanvi.skin"].map((h) => {
      const c = byHandle(h);
      return (
        <div key={h} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.06]">
          <Avatar name={c.name} seed={c.handle} size="sm" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-bold text-charcoal">{c.name}</span>
            <span className="block text-[11px] text-charcoal-400">
              {c.niche} · {c.city}
            </span>
          </span>
          <span className="text-[12px] font-bold tabular-nums text-charcoal">{pct(c.er)}</span>
        </div>
      );
    })}
  </div>
);

const TeamVisual = () => (
  <div className="space-y-3">
    <div className="rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.06]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-charcoal-400">Shared search</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-charcoal-500">
          …/discover?niche=health-fitness&amp;er=3
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-charcoal px-2 py-1 text-[11px] font-semibold text-white">
          <Copy size={10} weight="bold" />
          Copy link
        </span>
      </div>
    </div>
    <div className="rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.06]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-charcoal-400">Compare side by side</p>
      {["rohan.lifts", "vik.runs", "neel.fits"].map((h) => {
        const c = byHandle(h);
        return (
          <div key={h} className="mt-2 grid grid-cols-[1fr_50px_44px] items-center gap-2 text-[12px]">
            <span className="truncate font-semibold text-charcoal">@{c.handle}</span>
            <span className="text-right tabular-nums text-charcoal-500">{fmt(c.followers)}</span>
            <span className="text-right font-bold tabular-nums text-coral-700">{pct(c.er)}</span>
          </div>
        );
      })}
    </div>
  </div>
);

const AgencyVisual = () => (
  <div className="space-y-2">
    {[
      { n: "Client: skincare brand", c: 31, g: "from-[#FF9533] to-[#FFD6B0]" },
      { n: "Client: café chain", c: 12, g: "from-[#202124] to-[#55565C]" },
      { n: "Client: sportswear launch", c: 22, g: "from-[#E04E2B] to-[#F7A38A]" },
      { n: "Pitch ideas — festive", c: 8, g: "from-[#F36B4A] to-[#FFAD66]" },
    ].map((l) => (
      <div key={l.n} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-charcoal/[0.06]">
        <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white", l.g)}>
          <Folders size={15} weight="fill" />
        </span>
        <span className="flex-1 truncate text-[12.5px] font-semibold text-charcoal">{l.n}</span>
        <span className="rounded-full bg-coral-50 px-2 py-0.5 text-[11px] font-bold tabular-nums text-coral-700">{l.c}</span>
      </div>
    ))}
  </div>
);

const StartupVisual = () => {
  const starter = CREDIT_PACKS[0];
  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-2xl bg-ink p-4 text-cream">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-cream/50">
          <Coins size={12} weight="fill" className="text-tangerine" />
          Free on signup
        </p>
        <p className="mt-1 font-display text-[34px] leading-none">{SIGNUP_CREDITS} credits</p>
        <p className="mt-1 text-[12px] text-cream/50">Valid for {SIGNUP_CREDIT_DAYS} days · no card needed</p>
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.06]">
        <span>
          <span className="block text-[12.5px] font-semibold text-charcoal">Need more? {starter.name} pack</span>
          <span className="block text-[11.5px] text-charcoal-400">{starter.credits} credits · never expire</span>
        </span>
        <span className="font-display text-[20px] text-charcoal">{formatInr(starter.priceInr)}</span>
      </div>
    </div>
  );
};

const CASES = [
  {
    id: "brands",
    icon: ShoppingBag,
    title: "Brands & D2C businesses",
    text: "Find creators who talk about your product category and reach the cities and languages your customers buy from.",
    points: ["Filter by niche, city and language together", "Check engagement before follower count", "Shortlist per product launch"],
    visual: BrandVisual,
  },
  {
    id: "teams",
    icon: Megaphone,
    title: "Influencer marketing teams",
    text: "Replace ad-hoc scrolling with a repeatable process your whole team can follow.",
    points: ["Share a filtered search as a link", "Compare creators on the same metrics", "Keep shortlists where everyone can find them"],
    visual: TeamVisual,
  },
  {
    id: "agencies",
    icon: Briefcase,
    title: "Marketing agencies",
    text: "Research creators for several clients at once, with a separate list for each client, campaign or pitch.",
    points: ["One list per client or brief", "Larger credit packs at a lower cost per credit", "Briefs and negotiation stay with your team"],
    visual: AgencyVisual,
  },
  {
    id: "startups",
    icon: Storefront,
    title: "Startups & growing businesses",
    text: "Explore creator collaborations on a small budget, without an annual contract or an enterprise plan.",
    points: [`${SIGNUP_CREDITS} free credits to start`, "Basic search is always free", "Small top-ups, no subscription"],
    visual: StartupVisual,
  },
];

const UseCaseTabs = () => {
  const [active, setActive] = useState(0);
  const base = useId();

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowDown" ? 1 : CASES.length - 1)) % CASES.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      {/* tab list: desktop only; on smaller screens every panel is shown */}
      <div role="tablist" aria-orientation="vertical" aria-label="Who Kudozz is for" className="hidden lg:block" onKeyDown={onKey}>
        {CASES.map((c, i) => {
          const Icon = c.icon;
          const on = active === i;
          return (
            <button
              key={c.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group relative flex w-full items-start gap-4 border-t border-charcoal/[0.08] py-6 text-left transition-colors last:border-b focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-coral/50",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute -top-px left-0 h-[2px] bg-coral transition-[width] duration-500 ease-out",
                  on ? "w-full" : "w-0",
                )}
              />
              <Icon size={22} weight="duotone" className={cn("mt-1 shrink-0 transition-colors", on ? "text-coral" : "text-charcoal-300")} aria-hidden />
              <span>
                <span className={cn("block font-display text-[24px] leading-tight tracking-[-0.015em] transition-colors", on ? "text-charcoal" : "text-charcoal-400 group-hover:text-charcoal-600")}>
                  {c.title}
                </span>
                <span
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <span className="overflow-hidden">
                    <span className="block pt-2 text-[15px] leading-relaxed text-charcoal-500">{c.text}</span>
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 lg:space-y-0">
        {CASES.map((c, i) => {
          const Visual = c.visual;
          const Icon = c.icon;
          const on = active === i;
          return (
            <div
              key={c.id}
              id={`${base}-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`${base}-tab-${i}`}
              className={cn(
                "rounded-[28px] bg-[#FBF3EC] p-5 sm:p-7",
                on ? "lg:card-in lg:block" : "lg:hidden",
              )}
            >
              <div className="lg:hidden">
                <Icon size={22} weight="duotone" className="text-coral" aria-hidden />
                <h3 className="mt-3 font-display text-[24px] leading-tight tracking-[-0.015em] text-charcoal">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal-500">{c.text}</p>
              </div>
              <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:mt-0 lg:grid-cols-1 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                <Visual />
                <ul className="space-y-3 self-center">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 border-b border-charcoal/[0.07] pb-3 text-[14.5px] text-charcoal-600 last:border-0">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UseCaseTabs;
