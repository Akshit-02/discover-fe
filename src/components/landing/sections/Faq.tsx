import { SUPPORT_EMAIL } from "@/config/brand";
import { FAQS } from "../content";
import FaqAccordion from "../FaqAccordion";
import { Accent, Container, Eyebrow, Heading } from "../ui";

const Faq = () => (
  <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 py-24 sm:py-32">
    <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
      <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
        <Eyebrow index="09">FAQs</Eyebrow>
        <Heading id="faq-title" className="mt-6">
          Questions about influencer <Accent>discovery.</Accent>
        </Heading>
        <p className="mt-6 text-[15.5px] leading-relaxed text-charcoal-500">
          Can&apos;t find your answer? Email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-coral-700 underline decoration-coral/30 underline-offset-4 hover:decoration-coral">
            {SUPPORT_EMAIL}
          </a>{" "}
          or use Help &amp; support inside the dashboard.
        </p>
      </div>
      <div data-reveal>
        <FaqAccordion items={FAQS} />
      </div>
    </Container>
  </section>
);

export default Faq;
