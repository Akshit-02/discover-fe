import { Check, Folders, MagnifyingGlass, MapPin, SlidersHorizontal, Tag } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Logo from "@/components/ui/Logo";
import { SIGNUP_CREDITS } from "@/lib/constants/credits";
import { cn } from "@/lib/utils/cn";
import { fmt, pct, QUALITY_TONE, qualityOf, SAMPLE_CREATORS } from "@/components/landing/sampleData";

/*
 * Brand side of the auth screens: the landing page's ink surface, headline and a restrained
 * composition of real Discover UI pieces (search → results → shortlist) with sample creators.
 * Everything animates in once; only the "saved" chip has a slow ambient float, off for reduced motion.
 */

const ROWS = ["riya.wears", "sanastyles", "arjun.threads"].map((h) => SAMPLE_CREATORS.find((c) => c.handle === h)!);
const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// Height-aware: secondary pieces drop out on short laptop screens so nothing overflows.
const short = "[@media(max-height:780px)]:hidden";

const Network = () => (
  <svg viewBox="0 0 440 360" className="absolute inset-0 h-full w-full" aria-hidden>
    {[
      [60, 40],
      [400, 70],
      [420, 300],
      [30, 320],
      [220, 350],
    ].map(([x, y], i) => (
      <g key={i}>
        <line x1="220" y1="180" x2={x} y2={y} stroke="rgba(255,247,241,0.07)" strokeDasharray="2 6" />
        <circle cx={x} cy={y} r={i % 2 ? 4 : 3} fill={i === 1 ? "#F36B4A" : "rgba(255,247,241,0.25)"} />
      </g>
    ))}
  </svg>
);

const AuthBrandPanel = () => (
  <aside className="relative hidden h-full min-h-0 flex-col overflow-hidden rounded-[28px] bg-ink text-cream lg:flex">
    <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(243,107,74,0.22),rgba(255,173,102,0.06)_60%,transparent)]" />
    <div aria-hidden className="dot-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_60%_55%,black_15%,transparent_70%)]" />

    <div className="relative flex min-h-0 flex-1 flex-col p-9 xl:p-11">
      <Link href="/" aria-label="Kudozz Influencer Discovery — home" className="self-start rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine/60">
        <Logo tone="light" />
      </Link>

      <div className="auth-in mt-[clamp(28px,6vh,64px)] max-w-[460px]" style={d(60)}>
        <h2 className="font-display text-[clamp(34px,4.6vh,48px)] font-normal leading-[1.02] tracking-[-0.03em]">
          Find the right creators. <span className="text-cream/55">Build</span>{" "}
          <em className="italic text-tangerine">better</em> <span className="text-cream/55">campaigns.</span>
        </h2>
        <p className="mt-4 max-w-[400px] text-[15px] leading-relaxed text-cream/55">
          Discover, evaluate and shortlist relevant creators with a simpler influencer discovery experience.
        </p>
      </div>

      {/* ------------------------------------------------ product composition */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-8" aria-hidden>
        <div className="relative w-full max-w-[440px]">
          <Network />

          {/* search card */}
          <div className="auth-in relative rounded-2xl bg-white p-3 text-charcoal shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]" style={d(200)}>
            <div className="flex items-center gap-2 rounded-xl border border-sand-200 px-3 py-2.5">
              <MagnifyingGlass size={15} weight="bold" className="text-coral" />
              <span className="flex-1 text-[13px] text-charcoal-400">Fashion creators in Maharashtra</span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-charcoal px-2 py-1 text-[10.5px] font-semibold text-white">
                <SlidersHorizontal size={11} weight="bold" className="text-tangerine" />3
              </span>
            </div>
            <div className={cn("mt-2 flex gap-1.5", short)}>
              {[
                { icon: Tag, l: "Fashion & Lifestyle" },
                { icon: MapPin, l: "Maharashtra" },
              ].map(({ icon: Icon, l }) => (
                <span key={l} className="inline-flex items-center gap-1 rounded-full bg-coral-50 px-2.5 py-1 text-[11px] font-semibold text-coral-700">
                  <Icon size={10} weight="bold" />
                  {l}
                </span>
              ))}
            </div>
          </div>

          {/* results */}
          <div className="relative ml-6 mt-3 overflow-hidden rounded-2xl bg-white/[0.06] ring-1 ring-cream/10 backdrop-blur-sm">
            {ROWS.map((c, i) => {
              const q = qualityOf(c);
              return (
                <div
                  key={c.handle}
                  className={cn(
                    "auth-in flex items-center gap-3 border-b border-cream/[0.07] px-3.5 py-3 last:border-0",
                    i === 0 && "bg-cream/[0.06]",
                    i === 2 && short,
                  )}
                  style={d(340 + i * 110)}
                >
                  <Avatar name={c.name} seed={c.handle} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-cream">{c.name}</span>
                    <span className="block truncate text-[11px] text-cream/45">
                      @{c.handle} · {c.city}
                    </span>
                  </span>
                  <span className="text-[12px] font-bold tabular-nums text-cream/80">{fmt(c.followers)}</span>
                  <span className={cn("w-12 rounded-full py-0.5 text-center text-[10px] font-bold tabular-nums", QUALITY_TONE[q.tone])}>
                    {pct(c.er)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* saved-to-list chip */}
          <div className="auth-in absolute -bottom-12 -right-2 xl:-right-6" style={d(760)}>
            <div className="flex animate-float items-center gap-2.5 rounded-2xl bg-white px-3 py-2.5 text-charcoal shadow-[0_18px_40px_-16px_rgba(0,0,0,0.7)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-tangerine text-white">
                <Folders size={16} weight="fill" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10.5px] font-medium text-charcoal-400">Saved to list</span>
                <span className="block text-[12.5px] font-bold">Festive drop — Maharashtra</span>
              </span>
              <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                <Check size={11} weight="bold" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={cn("auth-in flex items-end justify-between gap-6 border-t border-cream/10 pt-5", short)} style={d(500)}>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] text-cream/55">
          {[`${SIGNUP_CREDITS} free credits on signup`, "Basic search is always free", "No subscription"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <Check size={12} weight="bold" className="text-tangerine" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <p className="shrink-0 text-[11px] text-cream/30">Sample creators shown</p>
      </div>
    </div>
  </aside>
);

export default AuthBrandPanel;
