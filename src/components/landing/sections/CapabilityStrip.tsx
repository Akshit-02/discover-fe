import { NICHES } from "@/lib/constants/niches";
import { FOLLOWER_BANDS, SORT_OPTIONS } from "@/lib/utils/creatorFilters";
import { ADVANCED_FILTER_LABELS } from "../content";
import { Container } from "../ui";

const niches = NICHES.filter((n) => n.isActive && n.slug !== "other");

/** Product facts only (counts come from the app's own constants); no usage numbers, logos or ratings. */
const FACTS = [
  { value: "Instagram", label: "Creator platform covered today" },
  { value: String(niches.length), label: "Niche categories to filter by" },
  { value: String(FOLLOWER_BANDS.length), label: "Follower bands, plus a custom range" },
  { value: String(ADVANCED_FILTER_LABELS.length), label: "Advanced filters you can stack" },
  { value: "Free", label: "Basic search by name, @username and followers" },
];

const CapabilityStrip = () => (
  <section aria-label="Product capabilities" className="border-y border-charcoal/[0.07] bg-[#FFFBF8]">
    <Container>
      {/* gap-px over a tinted grid draws hairline dividers that adapt to any column count */}
      <ul className="grid grid-cols-2 gap-px bg-charcoal/[0.07] lg:grid-cols-5">
        {FACTS.map((f, i) => (
          <li
            key={f.label}
            className={`bg-[#FFFBF8] px-1 py-7 sm:px-6 sm:py-9 ${i === 4 ? "col-span-2 lg:col-span-1" : ""} ${i % 2 === 1 ? "pl-5" : ""}`}
          >
            <div data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
            <p className="font-display text-[34px] leading-none tracking-[-0.03em] text-charcoal sm:text-[40px]">{f.value}</p>
            <p className="mt-2.5 max-w-[200px] text-[13px] leading-snug text-charcoal-500">{f.label}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default CapabilityStrip;
