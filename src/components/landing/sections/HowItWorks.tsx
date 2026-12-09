import { Check, EnvelopeSimple, Folders, MagnifyingGlass, MapPin, Tag } from "@phosphor-icons/react/dist/ssr";
import Avatar from "@/components/ui/Avatar";
import { CREDIT_COSTS, SIGNUP_CREDITS } from "@/lib/constants/credits";
import { Accent, Container, Eyebrow, Heading, Lead, PrimaryCta } from "../ui";

const G = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-[132px] flex-col justify-center gap-2 rounded-[20px] bg-white p-4 ring-1 ring-charcoal/[0.06]">{children}</div>
);

const STEPS = [
  {
    title: "Discover",
    text: `Sign up free with ${SIGNUP_CREDITS} credits, then explore creators by name, follower range and campaign filters.`,
    graphic: (
      <G>
        <div className="flex items-center gap-2 rounded-xl border border-sand-200 px-3 py-2 text-[11.5px] text-charcoal-300">
          <MagnifyingGlass size={13} weight="bold" aria-hidden />
          Search creators…
        </div>
        <div className="flex gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-coral-50 px-2 py-0.5 text-[10.5px] font-semibold text-coral-700">
            <Tag size={10} weight="bold" aria-hidden /> Travel
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-coral-50 px-2 py-0.5 text-[10.5px] font-semibold text-coral-700">
            <MapPin size={10} weight="bold" aria-hidden /> Jaipur
          </span>
        </div>
      </G>
    ),
  },
  {
    title: "Evaluate",
    text: "Open profiles to review engagement, average views and likes, then check recent content on Instagram.",
    graphic: (
      <G>
        <div className="flex items-end justify-between">
          <span className="font-display text-[28px] leading-none tracking-tight text-charcoal">5.90%</span>
          <span className="rounded-full bg-coral-50 px-2 py-0.5 text-[10px] font-bold text-coral-700">Strong</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-sand-100">
          <div className="rv-fill h-full w-[59%] rounded-full bg-gradient-to-r from-coral to-tangerine" style={{ "--d": "700ms" } as React.CSSProperties} />
        </div>
        <p className="text-[10.5px] text-charcoal-400">Engagement rate · 23K followers</p>
      </G>
    ),
  },
  {
    title: "Shortlist",
    text: "Save the best fits into lists organised by campaign, client or city, and come back to them any time.",
    graphic: (
      <G>
        <div className="flex items-center gap-2 text-[12px] font-semibold text-charcoal">
          <Folders size={16} weight="duotone" className="text-coral" aria-hidden />
          Travel — Rajasthan
          <span className="ml-auto rounded-full bg-coral-50 px-2 py-0.5 text-[10.5px] font-bold text-coral-700">6</span>
        </div>
        <div className="flex -space-x-2">
          {["Ira Singh", "Kabir Rathore", "Nisha Jain", "Dev Mehta"].map((n) => (
            <span key={n} className="rounded-full ring-2 ring-white">
              <Avatar name={n} size="sm" />
            </span>
          ))}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand-100 text-[10.5px] font-bold text-charcoal-500 ring-2 ring-white">
            +2
          </span>
        </div>
      </G>
    ),
  },
  {
    title: "Connect",
    text: `Reveal an available email (${CREDIT_COSTS.revealEmail} credit) or phone (${CREDIT_COSTS.revealPhone} credits) and reach out from your own inbox.`,
    graphic: (
      <G>
        <div className="flex items-center gap-2 rounded-xl border border-sand-100 px-3 py-2">
          <EnvelopeSimple size={14} weight="duotone" className="text-coral" aria-hidden />
          <span className="text-[11px] tracking-[0.2em] text-charcoal-300">••••••••</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
            <Check size={10} weight="bold" aria-hidden /> Revealed
          </span>
        </div>
        <p className="text-[10.5px] text-charcoal-400">Stays unlocked on your account</p>
      </G>
    ),
  },
];

const HowItWorks = () => (
  <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-16 py-24 sm:py-32">
    <Container>
      <div className="mx-auto max-w-[760px] text-center" data-reveal>
        <div className="flex justify-center">
          <Eyebrow index="06">How it works</Eyebrow>
        </div>
        <Heading id="how-title" className="mt-6">
          From brief to shortlist in <Accent>four steps.</Accent>
        </Heading>
        <Lead className="mx-auto mt-5 max-w-[560px]">How Kudozz Influencer Discovery fits into the research step of a campaign.</Lead>
      </div>

      <ol data-reveal="none" className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-6">
        {STEPS.map((s, i) => {
          const d = { "--d": `${i * 380}ms` } as React.CSSProperties;
          const dLine = { "--d": `${i * 380 + 200}ms` } as React.CSSProperties;
          return (
            <li key={s.title} className="relative grid grid-cols-[44px_minmax(0,1fr)] gap-x-5 pb-12 last:pb-0 lg:block lg:pb-0">
              {/* connector */}
              {i < STEPS.length - 1 && (
                <>
                  <span aria-hidden className="rv-line-y absolute bottom-0 left-[21.5px] top-12 w-px bg-coral/40 lg:hidden" style={dLine} />
                  <span
                    aria-hidden
                    className="rv-line-x absolute left-[56px] right-[-12px] top-[175px] hidden h-px bg-gradient-to-r from-coral/60 to-coral/20 lg:block"
                    style={dLine}
                  />
                </>
              )}
              <div className="order-2 col-start-2 row-start-2 mt-5 lg:mt-0">
                <div className="rv-pop" style={d}>
                  {s.graphic}
                </div>
              </div>
              <span
                className="rv-pop relative z-10 col-start-1 row-span-2 flex h-11 w-11 items-center justify-center rounded-full bg-charcoal font-display text-[17px] text-cream shadow-[0_0_0_6px_#FFF7F1] lg:mt-6"
                style={d}
              >
                {i + 1}
              </span>
              <div className="rv-pop col-start-2 row-start-1 lg:mt-5" style={d}>
                <h3 className="font-display text-[26px] leading-none tracking-[-0.015em] text-charcoal">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal-500">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-16 flex justify-center" data-reveal>
        <PrimaryCta cta="signup-how">Create Your Account</PrimaryCta>
      </div>
    </Container>
  </section>
);

export default HowItWorks;
