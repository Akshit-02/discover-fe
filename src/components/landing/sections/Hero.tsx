import { Check, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { SIGNUP_CREDITS } from "@/lib/constants/credits";
import HeroDemo from "../HeroDemo";
import { Container, PrimaryCta, SampleNote, SecondaryCta } from "../ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const Hero = () => (
  <section aria-labelledby="hero-title" className="relative isolate">
    {/* Ambient light + dot grid, kept behind the product only. */}
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -right-[10%] -top-[30%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(243,107,74,0.16),rgba(255,173,102,0.08)_55%,transparent)]" />
      <div className="dot-grid absolute inset-y-0 right-0 w-[60%] [mask-image:radial-gradient(ellipse_at_70%_45%,black_20%,transparent_70%)]" />
    </div>

    <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 pb-20 pt-10 sm:pt-14 lg:min-h-[min(calc(100svh-64px),860px)] lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-12 lg:pb-20 lg:pt-6">
      <div className="max-w-[600px]">
        <h1
          id="hero-title"
          className="font-display text-[44px] font-normal leading-[0.98] tracking-[-0.035em] text-charcoal sm:text-[64px] lg:text-[72px] xl:text-[80px]"
        >
          <span
            className="hero-in mb-6 flex items-center gap-2 font-sans text-[12.5px] font-semibold leading-snug tracking-normal text-charcoal-500"
            style={d(0)}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white shadow-soft ring-1 ring-charcoal/5">
              <InstagramLogo size={14} weight="duotone" className="text-coral" aria-hidden />
            </span>
            Influencer discovery tool for brands &amp; agencies in India
            <span className="sr-only">:</span>
          </span>{" "}
          <span className="hero-in block" style={d(80)}>
            Find the right creators.{" "}
            <span className="block text-charcoal-400">
              Build <em className="italic text-coral">better</em> campaigns.
            </span>
          </span>
        </h1>
        <p
          className="hero-in mt-7 max-w-[520px] text-pretty text-[17px] leading-[1.65] text-charcoal-500 sm:text-[18.5px]"
          style={d(180)}
        >
          Search Instagram influencers by niche, followers, city, language and engagement. Compare their metrics, build
          a shortlist and unlock contact details only when you need them.
        </p>
        <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={d(260)}>
          <PrimaryCta cta="signup-hero">Start Discovering</PrimaryCta>
          <SecondaryCta href="#features" cta="explore-features-hero">
            Explore Features
          </SecondaryCta>
        </div>
        <ul
          className="hero-in mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] font-medium text-charcoal-500"
          style={d(340)}
          aria-label="What you get when you sign up"
        >
          {[`${SIGNUP_CREDITS} free credits on signup`, "No card required", "No subscription"].map((t) => (
            <li key={t} className="inline-flex items-center gap-1.5">
              <Check size={14} weight="bold" className="text-emerald-600" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <figure className="hero-in relative lg:pl-4" style={d(220)}>
        <HeroDemo />
        <figcaption className="mt-16 sm:mt-14">
          <SampleNote>Illustrative walkthrough of the Discover screen with sample creators. Names and numbers are not real.</SampleNote>
        </figcaption>
      </figure>
    </Container>
  </section>
);

export default Hero;
