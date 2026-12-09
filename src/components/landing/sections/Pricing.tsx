import Link from "next/link";
import { Coins, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { CREDIT_PACKS, formatInr, perCredit, savingsPercent } from "@/lib/constants/creditPacks";
import { CREDIT_COSTS, FILTER_UNLOCK_HOURS, SIGNUP_CREDITS, SIGNUP_CREDIT_DAYS } from "@/lib/constants/credits";
import { cn } from "@/lib/utils/cn";
import { SIGNUP_HREF } from "../content";
import { Accent, Container, Eyebrow, Heading, Lead } from "../ui";

const COSTS = [
  { label: "Basic search", note: "Name, @username, follower range and sorting", cost: 0 },
  { label: "Advanced filter search", note: `Same filter set free to re-run for ${FILTER_UNLOCK_HOURS} hours`, cost: CREDIT_COSTS.advancedFilter },
  { label: "Open a creator profile", note: "Re-opening it later is free", cost: CREDIT_COSTS.openProfile },
  { label: "Reveal an email", note: "Not charged if none is on file", cost: CREDIT_COSTS.revealEmail },
  { label: "Reveal a phone number", note: "Not charged if none is on file", cost: CREDIT_COSTS.revealPhone },
];

const Pricing = () => (
  <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-16 bg-white py-24 sm:py-32">
    <Container>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end" data-reveal>
        <div>
          <Eyebrow index="07">Pricing</Eyebrow>
          <Heading id="pricing-title" className="mt-6">
            Pay for what you unlock. <Accent>Nothing else.</Accent>
          </Heading>
        </div>
        <Lead>
          No subscription and no annual contract. Start with {SIGNUP_CREDITS} free credits, then buy a credit pack when you
          need more. Purchased credits never expire.
        </Lead>
      </div>

      <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        {/* ------------------------------------------------ how credits work */}
        <div data-reveal className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-[28px] bg-ink p-7 text-cream">
            <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgba(255,173,102,0.35),transparent)]" />
            <p className="relative flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-cream/55">
              <Coins size={15} weight="fill" className="text-tangerine" aria-hidden />
              On signup
            </p>
            <p className="relative mt-4 font-display text-[64px] leading-none tracking-[-0.03em]">
              {SIGNUP_CREDITS}
              <span className="ml-2 text-[22px] tracking-normal text-cream/60">free credits</span>
            </p>
            <p className="relative mt-3 text-[14px] leading-relaxed text-cream/60">
              Valid for {SIGNUP_CREDIT_DAYS} days, no card required. Free credits are always used before purchased ones.
            </p>
          </div>

          <div className="rounded-[28px] bg-[#FBF3EC] p-6 sm:p-7">
            <h3 className="text-[15px] font-semibold text-charcoal">What uses credits</h3>
            <p className="mt-1 text-[13.5px] text-charcoal-500">You only spend when you unlock something, and never twice for the same thing.</p>
            <dl className="mt-5">
              {COSTS.map((c) => (
                <div key={c.label} className="flex items-baseline gap-3 border-t border-dashed border-charcoal/15 py-3.5">
                  <dt className="min-w-0">
                    <span className="block text-[14px] font-semibold text-charcoal">{c.label}</span>
                    <span className="block text-[12.5px] text-charcoal-400">{c.note}</span>
                  </dt>
                  <dd className="ml-auto shrink-0 text-right">
                    {c.cost === 0 ? (
                      <span className="text-[14px] font-bold text-emerald-700">Free</span>
                    ) : (
                      <span className="font-display text-[22px] leading-none tabular-nums text-charcoal">
                        {c.cost}
                        <span className="ml-1 font-sans text-[12px] text-charcoal-400">{c.cost === 1 ? "credit" : "credits"}</span>
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* ------------------------------------------------ packs */}
        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
          <h3 className="sr-only">Credit packs</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {CREDIT_PACKS.map((pack) => {
              const savings = savingsPercent(pack);
              return (
                <li
                  key={pack.id}
                  className={cn(
                    "group relative flex flex-col rounded-[24px] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1",
                    pack.popular
                      ? "bg-white shadow-[0_0_0_1.5px_#F36B4A,0_30px_60px_-30px_rgba(243,107,74,0.55)]"
                      : "bg-white ring-1 ring-charcoal/[0.08] hover:shadow-lift",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] font-semibold text-charcoal">{pack.name}</p>
                    {pack.popular && (
                      <span className="rounded-full bg-coral px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-charcoal-400">{pack.tagline}</p>
                  <p className="mt-6 font-display text-[44px] leading-none tracking-[-0.03em] text-charcoal">
                    {formatInr(pack.priceInr)}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-charcoal-600">
                    {pack.credits.toLocaleString("en-IN")} credits
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-[12.5px] text-charcoal-400">
                    {formatInr(perCredit(pack), 2)} per credit
                    {savings > 0 && (
                      <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700">Save {savings}%</span>
                    )}
                  </p>
                  <ul className="mb-6 mt-5 space-y-1.5 border-t border-charcoal/[0.07] pt-4 text-[13px] text-charcoal-500">
                    <li>Up to {Math.floor(pack.credits / CREDIT_COSTS.openProfile).toLocaleString("en-IN")} profile opens</li>
                    <li>or up to {Math.floor(pack.credits / CREDIT_COSTS.advancedFilter).toLocaleString("en-IN")} advanced searches</li>
                  </ul>
                  <Link
                    href={SIGNUP_HREF}
                    data-cta={`pricing-${pack.id}`}
                    className={cn(
                      "mt-auto inline-flex h-11 items-center justify-center rounded-full text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2",
                      pack.popular ? "bg-coral text-white hover:bg-coral-600" : "bg-charcoal/[0.05] text-charcoal hover:bg-charcoal hover:text-cream",
                    )}
                  >
                    Get Started
                    <span className="sr-only"> with the {pack.name} pack</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-charcoal-400">
            <ShieldCheck size={16} weight="fill" className="mt-0.5 shrink-0 text-emerald-600" aria-hidden />
            Prices in INR. Packs are bought inside the app after sign-up, with secure payment by Razorpay (UPI, cards,
            netbanking). When credits run out, basic search stays free and you can top up any time.
          </p>
        </div>
      </div>
    </Container>
  </section>
);

export default Pricing;
