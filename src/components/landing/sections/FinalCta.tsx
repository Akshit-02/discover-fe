import { Check } from "@phosphor-icons/react/dist/ssr";
import { SIGNUP_CREDITS, SIGNUP_CREDIT_DAYS } from "@/lib/constants/credits";
import { initials } from "@/lib/utils/format";
import { SAMPLE_CREATORS } from "../sampleData";
import { Accent, Container, PrimaryCta, SecondaryCta } from "../ui";

/* Creator nodes orbiting the Kudozz mark: a static constellation that draws itself in once. */
const CX = 260;
const CY = 230;
const NODES = SAMPLE_CREATORS.slice(0, 10).map((c, i) => {
  const ring = i % 2 ? 168 : 112;
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + (i % 2 ? 0.25 : 0);
  return { c, x: CX + Math.cos(a) * ring * 1.12, y: CY + Math.sin(a) * ring * 0.92, r: i % 3 === 0 ? 22 : 17, hot: i % 3 === 0 };
});

const Constellation = () => (
  <svg viewBox="0 0 520 460" className="h-auto w-full" aria-hidden>
    {[112, 168].map((r) => (
      <ellipse key={r} cx={CX} cy={CY} rx={r * 1.12} ry={r * 0.92} fill="none" stroke="rgba(255,247,241,0.08)" strokeDasharray="2 6" />
    ))}
    {NODES.map((n, i) => (
      <line
        key={`l${i}`}
        x1={CX}
        y1={CY}
        x2={n.x}
        y2={n.y}
        stroke={n.hot ? "rgba(243,107,74,0.55)" : "rgba(255,247,241,0.14)"}
        strokeWidth="1"
        strokeDasharray="200"
        className="rv-draw"
        style={{ "--len": 200, "--d": `${i * 70}ms` } as React.CSSProperties}
      />
    ))}
    {NODES.map((n, i) => (
      <g key={n.c.handle} className="rv-pop" style={{ "--d": `${300 + i * 70}ms` } as React.CSSProperties}>
        {n.hot && <circle cx={n.x} cy={n.y} r={n.r + 7} fill="rgba(243,107,74,0.14)" />}
        <circle cx={n.x} cy={n.y} r={n.r} fill={n.hot ? "#F36B4A" : "#2B2520"} stroke={n.hot ? "none" : "rgba(255,247,241,0.2)"} />
        <text
          x={n.x}
          y={n.y + 4}
          textAnchor="middle"
          fontSize={n.hot ? 12 : 10}
          fontWeight="700"
          fill={n.hot ? "#fff" : "rgba(255,247,241,0.7)"}
          fontFamily="var(--font-jakarta), system-ui"
        >
          {initials(n.c.name)}
        </text>
      </g>
    ))}
    <g transform={`translate(${CX - 36} ${CY - 36})`}>
      <rect width="72" height="72" rx="20" fill="#FFF7F1" />
      <g transform="translate(16 16) scale(1.25)">
        <rect x="7" y="4" width="5" height="24" rx="1" fill="#16120F" />
        <polygon points="14,15 24,5 27,5 17,15" fill="#F36B4A" />
        <polygon points="14,17 24,27 27,27 17,17" fill="#F36B4A" />
      </g>
    </g>
  </svg>
);

const FinalCta = () => (
  <section aria-labelledby="final-cta" className="px-3 pb-3 sm:px-5 sm:pb-5">
    <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-ink text-cream sm:rounded-[40px]">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(243,107,74,0.22),rgba(255,173,102,0.06)_60%,transparent)]" />
      <div aria-hidden className="dot-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 py-20 sm:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-28">
        <div data-reveal>
          <h2
            id="final-cta"
            className="text-balance font-display text-[40px] font-normal leading-[1.02] tracking-[-0.03em] sm:text-[58px] lg:text-[64px]"
          >
            Your next great campaign starts with the <Accent dark>right creators.</Accent>
          </h2>
          <p className="mt-6 max-w-[500px] text-[16.5px] leading-relaxed text-cream/60 sm:text-[18px]">
            Discover relevant creators, build your shortlist and make your next influencer campaign easier to plan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta cta="signup-final" dark>
              Start Discovering
            </PrimaryCta>
            <SecondaryCta href="#product" cta="explore-final" dark>
              Explore Kudozz
            </SecondaryCta>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-cream/55">
            {[`${SIGNUP_CREDITS} free credits for ${SIGNUP_CREDIT_DAYS} days`, "Basic search always free", "No subscription"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <Check size={13} weight="bold" className="text-tangerine" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="mx-auto w-full max-w-[520px] lg:mr-0">
          <Constellation />
        </div>
      </Container>
    </div>
  </section>
);

export default FinalCta;
