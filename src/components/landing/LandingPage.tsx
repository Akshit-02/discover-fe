import LandingEffects, { RevealReadyScript } from "./LandingEffects";
import LandingFooter from "./LandingFooter";
import LandingNav from "./LandingNav";
import CapabilityStrip from "./sections/CapabilityStrip";
import Faq from "./sections/Faq";
import Features from "./sections/Features";
import FinalCta from "./sections/FinalCta";
import Hero from "./sections/Hero";
import HowItWorks from "./sections/HowItWorks";
import Introducing from "./sections/Introducing";
import Pricing from "./sections/Pricing";
import Problem from "./sections/Problem";
import Showcase from "./sections/Showcase";
import UseCases from "./sections/UseCases";
import WhyKudozz from "./sections/WhyKudozz";

/*
 * Landing page. Sections are server components; client islands are limited to the nav, the hero demo,
 * the research-chaos toggle, the discovery showcase, use-case tabs, the FAQ accordion and LandingEffects
 * (one IntersectionObserver + CTA analytics). No animation library is loaded.
 */
const LandingPage = () => (
  <div id="top" className="landing min-h-screen overflow-x-clip bg-cream text-charcoal">
    <RevealReadyScript />
    <a
      href="#main"
      className="sr-only z-[60] rounded-full bg-charcoal px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Skip to content
    </a>
    <LandingNav />

    <main id="main">
      <Hero />
      <CapabilityStrip />
      <Problem />
      <Introducing />
      <Showcase />
      <Features />
      <UseCases />
      <HowItWorks />
      <Pricing />
      <WhyKudozz />
      <Faq />
      <FinalCta />
    </main>

    <LandingFooter />
    <LandingEffects />
  </div>
);

export default LandingPage;
