import {
  ArrowSquareOut,
  EnvelopeSimple,
  Eye,
  Heart,
  ImagesSquare,
  InstagramLogo,
  LockSimple,
  Phone,
  Plus,
  Translate,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import Avatar from "@/components/ui/Avatar";
import { CREDIT_COSTS } from "@/lib/constants/credits";
import { NICHES } from "@/lib/constants/niches";
import { cn } from "@/lib/utils/cn";
import { PRODUCT_DEFINITION } from "../content";
import { fmt, pct, QUALITY_TONE, qualityOf, SAMPLE_CREATORS, tierOf } from "../sampleData";
import { Accent, Container, Eyebrow, Heading, ProductFrame, SampleNote } from "../ui";

const OUTCOMES = [
  { title: "Discover relevant creators", text: "Search a structured Instagram creator database and sort by the metric that matters." },
  { title: "See engagement at a glance", text: "Every profile carries an engagement rate and a Low → Exceptional quality label." },
  { title: "Compare like for like", text: "Followers, posts, average views and average likes in one consistent layout." },
  { title: "Unlock contacts when ready", text: "Reveal an email or phone number on file, and see what's available before you spend." },
  { title: "Build organised shortlists", text: "Save creators to named lists by campaign, client or city and come back any time." },
];

const Marker = ({ n, className }: { n: number; className?: string }) => (
  <span
    aria-hidden
    className={cn(
      "rv-pop absolute z-10 flex h-6 w-6 items-center justify-center rounded-full bg-coral text-[11px] font-bold text-white shadow-[0_0_0_4px_rgba(243,107,74,0.18)]",
      className,
    )}
    style={{ "--d": `${300 + n * 120}ms` } as React.CSSProperties}
  >
    {n}
  </span>
);

const ROWS = SAMPLE_CREATORS.filter((c) => c.niche === "Beauty & Skincare" || c.handle === "riya.wears").slice(0, 4);
const PICK = SAMPLE_CREATORS.find((c) => c.handle === "kavya.glow")!;
const niches = NICHES.filter((n) => n.isActive && n.slug !== "other");

const Introducing = () => {
  const q = qualityOf(PICK);
  return (
    <section id="product" aria-labelledby="product-title" className="scroll-mt-16 py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <div data-reveal>
              <Eyebrow index="02">Introducing Kudozz</Eyebrow>
              <Heading id="product-title" className="mt-6">
                Everything you need to discover the <Accent>right creators.</Accent>
              </Heading>
              <p className="mt-6 text-pretty text-[16.5px] leading-[1.7] text-charcoal-600 sm:text-[17.5px]">
                {PRODUCT_DEFINITION}
              </p>
            </div>
            <ol className="mt-10 space-y-1">
              {OUTCOMES.map((o, i) => (
                <li
                  key={o.title}
                  data-reveal
                  style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
                  className="grid grid-cols-[28px_1fr] gap-3 rounded-2xl py-3"
                >
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-coral-50 text-[11px] font-bold text-coral-700 ring-1 ring-coral-100">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-charcoal">{o.title}</h3>
                    <p className="mt-0.5 text-[14.5px] leading-relaxed text-charcoal-500">{o.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* ------------------------------------------------ annotated product composition */}
          <figure data-reveal="none" className="relative lg:sticky lg:top-24 lg:self-start lg:pt-6">
            <div data-reveal className="relative">
              <Marker n={1} className="-left-2 top-[96px] sm:-left-3" />
              <ProductFrame className="sm:mr-16 lg:mr-24">
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between text-[11px] text-charcoal-400">
                    <span>
                      <b className="text-charcoal">4</b> sample creators · sorted by highest engagement
                    </span>
                  </div>
                  <div className="mt-3 overflow-hidden rounded-2xl border border-sand-100">
                    {[...ROWS].sort((a, b) => b.er - a.er).map((c) => {
                      const cq = qualityOf(c);
                      return (
                        <div
                          key={c.handle}
                          className={cn(
                            "flex items-center gap-3 border-b border-sand-100 px-3.5 py-3 last:border-0",
                            c.handle === PICK.handle && "bg-coral-50/50",
                          )}
                        >
                          <Avatar name={c.name} seed={c.handle} size="sm" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[12.5px] font-bold text-charcoal">{c.name}</span>
                            <span className="block truncate text-[10.5px] text-charcoal-400">
                              @{c.handle} · {tierOf(c)}
                            </span>
                          </span>
                          <span className="text-[12px] font-bold tabular-nums text-charcoal">{fmt(c.followers)}</span>
                          <span className={cn("w-12 rounded-full py-0.5 text-center text-[10px] font-bold", QUALITY_TONE[cq.tone])}>
                            {pct(c.er)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 space-y-2.5 px-1 opacity-60" aria-hidden>
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="h-7 w-7 rounded-full bg-sand-100" />
                        <span className="h-2 w-28 rounded bg-sand-100" />
                        <span className="ml-auto h-2 w-10 rounded bg-sand-100" />
                      </div>
                    ))}
                  </div>
                  <div className="h-10 sm:h-16" />
                </div>
              </ProductFrame>

              {/* profile drawer layered over the results */}
              <div className="relative z-[5] -mt-28 ml-auto w-[92%] rounded-[22px] bg-white p-4 shadow-float sm:absolute sm:right-0 sm:top-16 sm:mt-0 sm:w-[300px] sm:p-5">
                <div className="flex items-start gap-3">
                  <Avatar name={PICK.name} seed={PICK.handle} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14.5px] font-bold text-charcoal">{PICK.name}</p>
                    <p className="flex items-center gap-1 truncate text-[11px] text-charcoal-400">
                      <InstagramLogo size={11} weight="duotone" aria-hidden />@{PICK.handle}
                      <ArrowSquareOut size={10} aria-hidden />
                    </p>
                  </div>
                </div>

                <div className="relative mt-3.5 rounded-2xl border border-sand-100 p-3">
                  <Marker n={2} className="-right-3 -top-3" />
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[10.5px] font-medium text-charcoal-400">Engagement rate</p>
                      <p className="font-display text-[26px] leading-tight tracking-tight text-charcoal">{PICK.er.toFixed(2)}%</p>
                    </div>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold", QUALITY_TONE[q.tone])}>{q.label}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand-100">
                    <div
                      className="rv-fill h-full rounded-full bg-gradient-to-r from-coral to-tangerine"
                      style={{ width: `${PICK.er * 10}%`, "--d": "500ms" } as React.CSSProperties}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[9.5px] text-charcoal-300">
                    <span>0%</span>
                    <span>Avg. 1–3%</span>
                    <span>10%+</span>
                  </div>
                </div>

                <dl className="relative mt-2 grid grid-cols-2 gap-1.5">
                  <Marker n={3} className="-right-3 top-1/2 -translate-y-1/2" />
                  {[
                    { icon: UsersThree, k: "Followers", v: fmt(PICK.followers) },
                    { icon: ImagesSquare, k: "Posts", v: String(PICK.posts) },
                    { icon: Eye, k: "Avg. views", v: fmt(PICK.views) },
                    { icon: Heart, k: "Avg. likes", v: fmt(PICK.likes) },
                  ].map(({ icon: Icon, k, v }) => (
                    <div key={k} className="rounded-xl bg-cream/70 px-2.5 py-1.5">
                      <dt className="flex items-center gap-1 text-[9.5px] font-medium text-charcoal-400">
                        <Icon size={10} weight="duotone" aria-hidden />
                        {k}
                      </dt>
                      <dd className="text-[13.5px] font-bold tabular-nums text-charcoal">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-2 flex flex-wrap gap-1">
                  <span className="rounded-full bg-coral-50 px-2 py-0.5 text-[10px] font-semibold text-coral-700">{PICK.niche}</span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-sand-200 px-2 py-0.5 text-[10px] font-semibold text-charcoal-500">
                    <Translate size={10} aria-hidden />
                    {PICK.language}, English
                  </span>
                </div>

                <div className="relative mt-2.5 space-y-1.5">
                  <Marker n={4} className="-right-3 top-1" />
                  {[
                    { icon: EnvelopeSimple, cost: CREDIT_COSTS.revealEmail },
                    { icon: Phone, cost: CREDIT_COSTS.revealPhone },
                  ].map(({ icon: Icon, cost }, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-xl border border-sand-100 px-2.5 py-1.5">
                      <Icon size={13} weight="duotone" className="text-coral" aria-hidden />
                      <span className="text-[11px] tracking-[0.2em] text-charcoal-300">••••••••</span>
                      <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-charcoal px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                        <LockSimple size={9} weight="bold" aria-hidden />
                        {cost} {cost === 1 ? "credit" : "credits"}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="relative mt-2">
                  <Marker n={5} className="-right-3 top-1.5" />
                  <span className="flex h-9 items-center justify-center gap-1.5 rounded-xl bg-coral text-[12px] font-semibold text-white">
                    <Plus size={12} weight="bold" aria-hidden />
                    Save to list
                  </span>
                </div>
              </div>
            </div>
            <figcaption className="mt-5">
              <SampleNote>A creator profile in Kudozz, shown with a sample creator. Numbers are illustrative.</SampleNote>
            </figcaption>
          </figure>
        </div>

        <div data-reveal className="mt-20 border-t border-charcoal/[0.07] pt-10">
          <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-charcoal-400">
            Search across {niches.length} creator categories
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {niches.map((n) => (
              <li
                key={n.slug}
                className="rounded-full border border-charcoal/[0.08] bg-white/70 px-3.5 py-1.5 text-[13.5px] font-medium text-charcoal-600"
              >
                {n.label}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-charcoal-400">
            Creators can belong to more than one category. Kudozz covers Instagram creators today; YouTube and other
            platforms aren&apos;t available yet.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Introducing;
