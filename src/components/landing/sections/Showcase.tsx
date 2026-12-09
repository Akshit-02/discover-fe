import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import DiscoveryShowcase from "../DiscoveryShowcase";
import { Accent, Container, Eyebrow, Heading, Lead, SampleNote } from "../ui";

const EXAMPLES = [
  "Fashion creators in Mumbai",
  "Beauty creators in Delhi",
  "Food creators in Bengaluru, 5K–50K followers",
  "Fitness creators in Pune with ER above 3%",
  "Gujarati-speaking creators in Gujarat",
  "Tamil-speaking creators in Chennai",
  "Marathi-speaking creators in Maharashtra",
  "Tech creators in Hyderabad with an email on file",
];

const Showcase = () => (
  <section aria-labelledby="showcase-title" className="relative overflow-hidden bg-[#FBF3EC] py-24 sm:py-32">
    <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
    <Container className="relative">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end" data-reveal>
        <div>
          <Eyebrow index="03">Influencer search</Eyebrow>
          <Heading id="showcase-title" className="mt-6">
            Describe the creator. Watch the list <Accent>narrow.</Accent>
          </Heading>
        </div>
        <Lead>
          Kudozz is an influencer search tool built around the questions brands actually ask: what do they post about,
          how big is their audience, where are they, and does their audience engage? Try the filters below.
        </Lead>
      </div>

      <div data-reveal className="mt-12 sm:mt-14">
        <DiscoveryShowcase />
        <SampleNote className="mt-4">
          Interactive preview using sample creators stored in this page — not live results from the Kudozz database.
        </SampleNote>
      </div>

      <div data-reveal className="mt-16">
        <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-charcoal-400">
          Searches you can build with niche, location and language filters
        </h3>
        <ul className="mt-5 grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:grid-cols-4">
          {EXAMPLES.map((e) => (
            <li key={e} className="flex items-start gap-2.5 border-t border-charcoal/[0.07] py-3.5 text-[14.5px] text-charcoal-600">
              <MagnifyingGlass size={14} weight="bold" className="mt-1 shrink-0 text-coral" aria-hidden />
              {e}
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[760px] text-[13px] leading-relaxed text-charcoal-400">
          These are example searches, not a promise of results for each one. Location and language options in the
          filters come from the creators in the database, so what you can select reflects current coverage.
        </p>
      </div>
    </Container>
  </section>
);

export default Showcase;
