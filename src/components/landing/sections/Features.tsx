import {
  ArrowSquareOut,
  Check,
  Copy,
  EnvelopeSimple,
  Folders,
  InstagramLogo,
  LinkSimple,
  LockSimple,
  LockSimpleOpen,
  Phone,
  Plus,
  SlidersHorizontal,
} from "@phosphor-icons/react/dist/ssr";
import { CREDIT_COSTS, FILTER_UNLOCK_HOURS } from "@/lib/constants/credits";
import { MAX_CREATORS_PER_LIST, MAX_LISTS_PER_USER } from "@/lib/models/list";
import { cn } from "@/lib/utils/cn";
import { FOLLOWER_BANDS } from "@/lib/utils/creatorFilters";
import { TIERS } from "@/lib/utils/format";
import { ADVANCED_FILTER_LABELS } from "../content";
import { Accent, Container, Eyebrow, Heading, Lead } from "../ui";

const Panel = ({
  id,
  className,
  dark,
  tint,
  title,
  kicker,
  children,
  visual,
  delay = 0,
}: {
  id?: string;
  className?: string;
  dark?: boolean;
  tint?: boolean;
  title: string;
  kicker: string;
  children: React.ReactNode;
  visual: React.ReactNode;
  delay?: number;
}) => (
  <article
    id={id}
    data-reveal
    style={{ "--d": `${delay}ms` } as React.CSSProperties}
    className={cn(
      "group/panel relative flex scroll-mt-24 flex-col overflow-hidden rounded-[28px] p-6 sm:p-8",
      dark ? "bg-ink text-cream" : tint ? "bg-[#FBF3EC]" : "bg-white ring-1 ring-charcoal/[0.06]",
      className,
    )}
  >
    <p className={cn("text-[12px] font-semibold uppercase tracking-[0.16em]", dark ? "text-tangerine" : "text-coral-600")}>
      {kicker}
    </p>
    <h3 className={cn("mt-3 font-display text-[26px] leading-[1.12] tracking-[-0.02em] sm:text-[30px]", dark ? "text-cream" : "text-charcoal")}>
      {title}
    </h3>
    <div className={cn("mt-3 max-w-[480px] text-[15px] leading-relaxed", dark ? "text-cream/60" : "text-charcoal-500")}>{children}</div>
    <div className="mt-8 flex flex-1 items-end">{visual}</div>
  </article>
);

/* ------------------------------------------------------------ visuals */

const ON = new Set(["Niche", "City", "Language", "Minimum engagement rate", "Has an email on file"]);
const FiltersVisual = () => (
  <div className="w-full rounded-[20px] bg-cream/[0.04] p-3 ring-1 ring-cream/10 sm:p-4">
    <div className="mb-3 flex items-center justify-between px-1">
      <span className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-cream">
        <SlidersHorizontal size={15} weight="duotone" className="text-tangerine" aria-hidden />
        Advanced filters
        <span className="rounded-full bg-coral px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">{ON.size}</span>
      </span>
      <span className="text-[11px] text-cream/45">One search · {CREDIT_COSTS.advancedFilter} credits</span>
    </div>
    <ul className="grid gap-1.5 sm:grid-cols-2">
      {ADVANCED_FILTER_LABELS.map((f, i) => {
        const on = ON.has(f);
        return (
          <li
            key={f}
            className={cn(
              "rv-pop flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] font-medium transition-colors duration-300",
              on ? "bg-cream/[0.09] text-cream" : "text-cream/45 hover:bg-cream/[0.05] hover:text-cream/75",
            )}
            style={{ "--d": `${200 + i * 45}ms` } as React.CSSProperties}
          >
            <span
              className={cn(
                "flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px]",
                on ? "bg-tangerine text-ink" : "ring-1 ring-cream/25",
              )}
            >
              {on && <Check size={10} weight="bold" aria-hidden />}
            </span>
            {f}
          </li>
        );
      })}
    </ul>
  </div>
);

const TIER_WIDTH = [22, 46, 66, 82, 100];
const TiersVisual = () => (
  <div className="w-full">
    <ol className="space-y-2">
      {TIERS.map((t, i) => (
        <li key={t.label} className="grid grid-cols-[72px_1fr_76px] items-center gap-3 text-[12.5px]">
          <span className="font-semibold text-charcoal">{t.label}</span>
          <span className="h-2 overflow-hidden rounded-full bg-sand-100">
            <span
              className={cn("rv-fill block h-full rounded-full", i < 2 ? "bg-gradient-to-r from-coral to-tangerine" : "bg-charcoal-200")}
              style={{ width: `${TIER_WIDTH[i]}%`, "--d": `${300 + i * 90}ms` } as React.CSSProperties}
            />
          </span>
          <span className="text-right tabular-nums text-charcoal-400">{t.hint}</span>
        </li>
      ))}
    </ol>
    <div className="mt-5 flex flex-wrap gap-1.5">
      {FOLLOWER_BANDS.map((b, i) => (
        <span
          key={b.id}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
            i === 3 || i === 4 ? "bg-charcoal text-cream" : "border border-sand-200 text-charcoal-500",
          )}
        >
          {b.label}
        </span>
      ))}
      <span className="rounded-full border border-dashed border-sand-300 px-2.5 py-1 text-[11.5px] font-semibold text-charcoal-400">
        Custom min – max
      </span>
    </div>
  </div>
);

const BANDS = [
  { label: "Exceptional", range: "6%+", w: 92, cls: "from-emerald-400 to-emerald-500" },
  { label: "Strong", range: "3–6%", w: 66, cls: "from-coral to-tangerine" },
  { label: "Average", range: "1–3%", w: 40, cls: "from-tangerine-300 to-tangerine" },
  { label: "Low", range: "under 1%", w: 14, cls: "from-sand-300 to-sand-400" },
];
const InsightsVisual = () => (
  <div className="w-full rounded-[20px] bg-cream/60 p-4 ring-1 ring-charcoal/[0.05]">
    {BANDS.map((b, i) => (
      <div key={b.label} className="py-1.5">
        <div className="mb-1 flex justify-between text-[12px]">
          <span className="font-semibold text-charcoal">{b.label}</span>
          <span className="tabular-nums text-charcoal-400">{b.range}</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white">
          <div
            className={cn("rv-fill h-full rounded-full bg-gradient-to-r", b.cls)}
            style={{ width: `${b.w}%`, "--d": `${300 + i * 110}ms` } as React.CSSProperties}
          />
        </div>
      </div>
    ))}
  </div>
);

const ContactVisual = () => (
  <ul className="w-full space-y-2">
    {[
      { icon: EnvelopeSimple, label: "Email on file", cost: CREDIT_COSTS.revealEmail, ok: true },
      { icon: Phone, label: "Phone on file", cost: CREDIT_COSTS.revealPhone, ok: true },
      { icon: Phone, label: "Not available", cost: 0, ok: false },
    ].map(({ icon: Icon, label, cost, ok }) => (
      <li
        key={label}
        className={cn(
          "group/row flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors duration-300",
          ok ? "bg-cream/70 hover:bg-coral-50" : "border border-dashed border-sand-300 text-charcoal-400",
        )}
      >
        <Icon size={18} weight="duotone" className={ok ? "text-coral" : ""} aria-hidden />
        <span className="text-[13.5px] font-semibold">{label}</span>
        {ok && (
          <span className="hidden text-[12px] tracking-[0.24em] text-charcoal-300 sm:inline" aria-hidden>
            ••••••••••
          </span>
        )}
        <span className="ml-auto">
          {ok ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-charcoal px-2.5 py-1 text-[11.5px] font-semibold text-white">
              <LockSimple size={11} weight="bold" className="group-hover/row:hidden" aria-hidden />
              <LockSimpleOpen size={11} weight="bold" className="hidden text-tangerine group-hover/row:inline" aria-hidden />
              {cost} {cost === 1 ? "credit" : "credits"}
            </span>
          ) : (
            <span className="text-[12px] font-bold text-emerald-700">0 credits charged</span>
          )}
        </span>
      </li>
    ))}
  </ul>
);

const LISTS = [
  { n: "Festive drop — Maharashtra", d: "Fashion · Marathi + Hindi", c: 18, g: "from-[#F36B4A] to-[#FFAD66]" },
  { n: "Café launch — Bengaluru", d: "Food creators · 5K–50K", c: 9, g: "from-[#202124] to-[#55565C]" },
  { n: "Fitness reels — Q1", d: "Health & Fitness · ER ≥ 3%", c: 24, g: "from-[#E04E2B] to-[#F7A38A]" },
  { n: "Client: skincare brand", d: "Beauty · Tier 2 cities", c: 31, g: "from-[#FF9533] to-[#FFD6B0]" },
];
const ListsVisual = () => (
  <div className="w-full">
    <div className="mb-3 flex items-center justify-between">
      <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-charcoal">
        <Folders size={16} weight="duotone" className="text-coral" aria-hidden />
        My lists
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-charcoal px-2.5 py-1 text-[11.5px] font-semibold text-white">
        <Plus size={11} weight="bold" aria-hidden />
        New list
      </span>
    </div>
    <ul className="grid gap-2 sm:grid-cols-2">
      {LISTS.map((l, i) => (
        <li
          key={l.n}
          className="rv-pop flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.06] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-soft"
          style={{ "--d": `${250 + i * 90}ms` } as React.CSSProperties}
        >
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white", l.g)}>
            <Folders size={18} weight="fill" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold text-charcoal">{l.n}</span>
            <span className="block truncate text-[11.5px] text-charcoal-400">{l.d}</span>
          </span>
          <span className="rounded-full bg-coral-50 px-2 py-0.5 text-[11px] font-bold tabular-nums text-coral-700">{l.c}</span>
        </li>
      ))}
    </ul>
    <p className="mt-3 text-[11.5px] text-charcoal-400">Example lists for illustration.</p>
  </div>
);

const ShareVisual = () => (
  <div className="w-full space-y-3">
    <div className="flex items-center gap-2 rounded-2xl bg-white p-2 pl-3.5 ring-1 ring-charcoal/[0.07]">
      <LinkSimple size={15} className="shrink-0 text-charcoal-400" aria-hidden />
      <span className="min-w-0 flex-1 truncate font-mono text-[11.5px] text-charcoal-500">
        /dashboard/discover?<b className="font-semibold text-coral-700">niche=beauty-skincare&amp;er=3</b>&amp;sort=ENGAGEMENT_DESC
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-charcoal px-2.5 py-1.5 text-[11.5px] font-semibold text-white">
        <Copy size={11} weight="bold" aria-hidden />
        Copy
      </span>
    </div>
    <div className="flex items-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-charcoal/[0.07]">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#F36B4A] to-[#FFAD66] text-[11px] font-bold text-white">
        KR
      </span>
      <span className="text-[12.5px] font-semibold text-charcoal">@kavya.glow</span>
      <span className="ml-auto inline-flex items-center gap-1 text-[12px] font-semibold text-coral-700">
        <InstagramLogo size={14} weight="duotone" aria-hidden />
        View on Instagram
        <ArrowSquareOut size={11} aria-hidden />
      </span>
    </div>
  </div>
);

/* ------------------------------------------------------------ section */

const Features = () => (
  <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-24 sm:py-32">
    <Container>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end" data-reveal>
        <div>
          <Eyebrow index="04">Features</Eyebrow>
          <Heading id="features-title" className="mt-6">
            The influencer discovery platform, <Accent>piece by piece.</Accent>
          </Heading>
        </div>
        <Lead>
          Every feature below exists in the product today. Nothing here is a roadmap promise — and where something costs
          credits, we say how many.
        </Lead>
      </div>

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-12 lg:gap-5">
        <Panel
          id="advanced-filters"
          dark
          className="lg:col-span-7"
          kicker="Advanced filters"
          title="Stack every filter the brief needs."
          visual={<FiltersVisual />}
        >
          Niche, state, city, language, gender, engagement, views, likes, posting frequency and contact availability. One
          search costs {CREDIT_COSTS.advancedFilter} credits however many filters you combine, and re-running the same set
          within {FILTER_UNLOCK_HOURS} hours is free.
        </Panel>

        <Panel
          className="lg:col-span-5"
          kicker="Follower range · free"
          title="From nano to mega, by exact range."
          visual={<TiersVisual />}
          delay={80}
        >
          Pick follower presets or type your own minimum and maximum. Follower filtering is part of basic search, so it
          never uses credits.
        </Panel>

        <Panel
          className="lg:col-span-5"
          kicker="Creator insights"
          title="Go beyond follower counts."
          visual={<InsightsVisual />}
        >
          Engagement rate, average views, average likes and total posts on every profile, with a quality label to compare
          creators quickly. Labels are a comparison aid, not a prediction of campaign results.
        </Panel>

        <Panel
          id="contact-details"
          className="lg:col-span-7"
          kicker="Contact details"
          title="Know what's on file before you spend."
          visual={<ContactVisual />}
          delay={80}
        >
          Results show whether an email or phone number is available. Reveal an email for {CREDIT_COSTS.revealEmail} credit
          or a phone for {CREDIT_COSTS.revealPhone}; if nothing is on file you aren&apos;t charged, and revealed contacts stay
          unlocked on your account.
        </Panel>

        <Panel
          id="creator-lists"
          tint
          className="lg:col-span-7"
          kicker="Creator lists"
          title="Shortlists that outlive the spreadsheet."
          visual={<ListsVisual />}
        >
          Save creators from results or their profile into up to {MAX_LISTS_PER_USER} named lists of {MAX_CREATORS_PER_LIST}{" "}
          creators each — by campaign, client, niche or city.
        </Panel>

        <Panel
          className="lg:col-span-5"
          kicker="Share & verify"
          title="Send a search, not a screenshot."
          visual={<ShareVisual />}
          delay={80}
        >
          Filters live in the page URL, so a colleague can open the same search. Every creator links straight to their
          Instagram profile so you can review recent content yourself.
        </Panel>
      </div>
    </Container>
  </section>
);

export default Features;
