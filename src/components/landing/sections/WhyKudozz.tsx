import { Accent, Container, Eyebrow, Heading, Lead } from "../ui";

/* Deterministic pseudo-random scatter so server and client render identical SVG. */
const rand = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const DOTS = Array.from({ length: 46 }, (_, i) => ({
  x: 24 + rand(i) * 250,
  y: 26 + rand(i + 99) * 268,
  r: 2.2 + rand(i + 7) * 3.2,
  hot: i % 8 === 0,
}));
const HOT = DOTS.filter((d) => d.hot);
const GRID = HOT.map((_, i) => ({ x: 492 + (i % 2) * 62, y: 86 + Math.floor(i / 2) * 58 }));
const LENS = { x: 360, y: 160 };

const PRINCIPLES = [
  { title: "Simplify creator discovery", text: "Describe the creator you need and search for them, instead of scrolling feeds and hashtags." },
  { title: "Organise the research", text: "Keep promising creators in named lists your team can return to, not in a sheet that goes stale." },
  { title: "Work from comparable data", text: "Every creator is shown with the same metrics, so you compare like with like before you shortlist." },
  { title: "Pay only for what you unlock", text: "Credits are spent when you open a profile, run advanced filters or reveal a contact — never twice." },
];

const Graphic = () => (
  <svg viewBox="0 0 620 320" className="h-auto w-full" role="img" aria-labelledby="why-graphic-title">
    <title id="why-graphic-title">Scattered creator profiles pass through Kudozz filters and come out as an organised shortlist.</title>
    {/* scattered field */}
    {DOTS.map((d, i) => (
      <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.hot ? "#F36B4A" : "#FFF7F1"} opacity={d.hot ? 0.95 : 0.22} />
    ))}
    {/* paths: hot dots → lens → grid cells */}
    {HOT.map((d, i) => {
      const g = GRID[i];
      const path = `M${d.x} ${d.y} C ${d.x + 70} ${d.y}, ${LENS.x - 70} ${LENS.y}, ${LENS.x} ${LENS.y} S ${g.x - 60} ${g.y + 18}, ${g.x} ${g.y + 18}`;
      return (
        <path
          key={i}
          d={path}
          fill="none"
          stroke="url(#why-stroke)"
          strokeWidth="1.4"
          strokeDasharray="520"
          className="rv-draw"
          style={{ "--len": 520, "--d": `${200 + i * 110}ms` } as React.CSSProperties}
        />
      );
    })}
    {/* lens: the Kudozz mark on an ink tile */}
    <g transform={`translate(${LENS.x - 30} ${LENS.y - 30})`}>
      <rect width="60" height="60" rx="16" fill="#2B2520" stroke="rgba(255,247,241,0.16)" />
      <g transform="translate(14 14) scale(1)">
        <rect x="7" y="4" width="5" height="24" rx="1" fill="#FFF7F1" />
        <polygon points="14,15 24,5 27,5 17,15" fill="#F36B4A" />
        <polygon points="14,17 24,27 27,27 17,17" fill="#F36B4A" />
      </g>
    </g>
    {/* organised shortlist */}
    <rect x="474" y="64" width="142" height={GRID.length / 2 * 58 + 30} rx="18" fill="rgba(255,247,241,0.04)" stroke="rgba(255,247,241,0.12)" />
    {GRID.map((g, i) => (
      <g key={i} className="rv-pop" style={{ "--d": `${900 + i * 110}ms` } as React.CSSProperties}>
        <rect x={g.x - 8} y={g.y} width="54" height="38" rx="10" fill="#FFF7F1" />
        <circle cx={g.x + 6} cy={g.y + 19} r="7" fill={i % 2 ? "#FFAD66" : "#F36B4A"} />
        <rect x={g.x + 17} y={g.y + 13} width="22" height="4" rx="2" fill="#C9C9CD" />
        <rect x={g.x + 17} y={g.y + 21} width="14" height="4" rx="2" fill="#E6E6E8" />
      </g>
    ))}
    <defs>
      <linearGradient id="why-stroke" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#F36B4A" stopOpacity="0.15" />
        <stop offset="0.55" stopColor="#F36B4A" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFAD66" stopOpacity="0.7" />
      </linearGradient>
    </defs>
  </svg>
);

const WhyKudozz = () => (
  <section aria-labelledby="why-title" className="relative overflow-hidden bg-ink py-24 text-cream sm:py-32">
    <div aria-hidden className="dot-grid-light pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    <Container className="relative">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div data-reveal>
          <Eyebrow index="08" dark>
            Why Kudozz
          </Eyebrow>
          <Heading id="why-title" dark className="mt-6">
            Less time searching. <Accent dark>More time building campaigns.</Accent>
          </Heading>
          <Lead dark className="mt-6 max-w-[520px]">
            Built by Kudozz, an Indian influencer and creator marketing company, for the research step of a campaign:
            finding and evaluating creators before you reach out.
          </Lead>
        </div>
        <div data-reveal="none" className="rounded-[28px] bg-ink-800 p-4 ring-1 ring-cream/10 sm:p-8">
          <div data-reveal>
            <Graphic />
          </div>
          <div className="mt-2 flex justify-between px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/40">
            <span>Scattered research</span>
            <span>Organised shortlist</span>
          </div>
        </div>
      </div>

      <ul className="mt-16 grid gap-px overflow-hidden rounded-[24px] bg-cream/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {PRINCIPLES.map((p, i) => (
          <li key={p.title} className="bg-ink p-6 sm:p-7">
            <div data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
              <span className="font-display text-[15px] italic text-tangerine/80">{`0${i + 1}`}</span>
              <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.01em] text-cream">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-cream/55">{p.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default WhyKudozz;
