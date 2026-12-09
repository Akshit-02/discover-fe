import ResearchChaos from "../ResearchChaos";
import { Accent, Container, Eyebrow, Heading, Lead } from "../ui";

const PAINS = [
  {
    title: "Hashtags surface whoever posted last",
    text: "Scrolling #mumbaifashion shows recent posts, not creators who fit your brief.",
  },
  {
    title: "Every profile is opened by hand",
    text: "Followers, recent reels and likes get checked one account at a time — for hundreds of accounts.",
  },
  {
    title: "Location and language are guesswork",
    text: "Finding a Marathi-speaking creator in Nagpur means reading bios and hoping.",
  },
  {
    title: "Follower counts hide weak engagement",
    text: "A big account with a quiet audience can deliver less than a smaller creator whose followers respond.",
  },
  {
    title: "Spreadsheets go stale",
    text: "Handles copied into sheets lose context, get duplicated and are forgotten by the next campaign.",
  },
];

const Problem = () => (
  <section aria-labelledby="problem-title" className="relative overflow-hidden bg-ink py-24 text-cream sm:py-32">
    <div
      aria-hidden
      className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(243,107,74,0.14),transparent)]"
    />
    <Container className="relative">
      <div className="max-w-[760px]" data-reveal>
        <Eyebrow index="01" dark>
          The problem
        </Eyebrow>
        <Heading id="problem-title" dark className="mt-6">
          Creator research shouldn&apos;t live in <Accent dark>forty open tabs.</Accent>
        </Heading>
        <Lead dark className="mt-6 max-w-[600px]">
          Most teams in India still discover influencers by hand. It works for five profiles. It breaks down at fifty.
        </Lead>
      </div>

      <div className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-14 lg:mt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <ol className="space-y-0">
          {PAINS.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ "--d": `${i * 70}ms` } as React.CSSProperties}
              className="grid grid-cols-[36px_1fr] gap-3 border-t border-cream/10 py-5 last:border-b"
            >
              <span className="pt-0.5 font-display text-[15px] italic tabular-nums text-tangerine/80">{`0${i + 1}`}</span>
              <div>
                <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-cream">{p.title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-cream/55">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div data-reveal className="lg:sticky lg:top-24">
          <ResearchChaos />
        </div>
      </div>
    </Container>
  </section>
);

export default Problem;
