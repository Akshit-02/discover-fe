import UseCaseTabs from "../UseCaseTabs";
import { Accent, Container, Eyebrow, Heading, Lead } from "../ui";

const UseCases = () => (
  <section id="use-cases" aria-labelledby="use-cases-title" className="scroll-mt-16 bg-white py-24 sm:py-32">
    <Container>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end" data-reveal>
        <div>
          <Eyebrow index="05">Who it&apos;s for</Eyebrow>
          <Heading id="use-cases-title" className="mt-6">
            Built for the teams who <Accent>brief creators.</Accent>
          </Heading>
        </div>
        <Lead>
          Kudozz handles the creator research. Strategy, briefs, negotiation and campaign management stay with you.
        </Lead>
      </div>
      <div className="mt-14" data-reveal>
        <UseCaseTabs />
      </div>
    </Container>
  </section>
);

export default UseCases;
