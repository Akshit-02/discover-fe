import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/utils/cn";
import { SIGNUP_HREF } from "./content";

/*
 * Landing design system primitives.
 * Rhythm: sections py-24 → py-32; container 1240px; panels 28px radius, cards 20px, controls 14px.
 * Type: Fraunces (display, light/regular, italic coral accent used once per heading at most),
 * Plus Jakarta Sans for everything else.
 */

export const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>
);

/** Editorial section marker: "02 — The problem". */
export const Eyebrow = ({ index, children, dark }: { index?: string; children: React.ReactNode; dark?: boolean }) => (
  <p
    className={cn(
      "flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em]",
      dark ? "text-cream/55" : "text-charcoal-400",
    )}
  >
    {index && <span className={cn("tabular-nums", dark ? "text-tangerine" : "text-coral-600")}>{index}</span>}
    {index && <span aria-hidden className={cn("h-px w-8", dark ? "bg-cream/20" : "bg-charcoal-200")} />}
    {children}
  </p>
);

export const Heading = ({
  id,
  children,
  dark,
  className,
  size = "lg",
}: {
  id?: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
  size?: "lg" | "xl";
}) => (
  <h2
    id={id}
    className={cn(
      "text-balance font-display font-normal tracking-[-0.025em]",
      size === "xl"
        ? "text-[38px] leading-[1.02] sm:text-[56px] lg:text-[68px]"
        : "text-[34px] leading-[1.05] sm:text-[46px] lg:text-[54px]",
      dark ? "text-cream" : "text-charcoal",
      className,
    )}
  >
    {children}
  </h2>
);

/** Italic coral accent inside a display heading. */
export const Accent = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => (
  <em className={cn("font-display italic", dark ? "text-tangerine" : "text-coral")}>{children}</em>
);

export const Lead = ({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <p
    className={cn(
      "text-pretty text-[16.5px] leading-[1.65] sm:text-[18px]",
      dark ? "text-cream/65" : "text-charcoal-500",
      className,
    )}
  >
    {children}
  </p>
);

const ctaBase =
  "group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] sm:h-[52px] sm:px-7";

export const PrimaryCta = ({
  children = "Start Discovering",
  cta,
  href = SIGNUP_HREF,
  dark,
  className,
}: {
  children?: React.ReactNode;
  cta: string;
  href?: string;
  dark?: boolean;
  className?: string;
}) => (
  <Link
    href={href}
    data-cta={cta}
    className={cn(
      ctaBase,
      "bg-coral text-white shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_10px_24px_-10px_rgba(224,78,43,0.7)] hover:-translate-y-px hover:bg-coral-600 hover:shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_16px_32px_-12px_rgba(224,78,43,0.75)]",
      dark ? "focus-visible:ring-offset-ink" : "focus-visible:ring-offset-cream",
      className,
    )}
  >
    {children}
    <ArrowRight size={17} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
  </Link>
);

export const SecondaryCta = ({
  children,
  href,
  cta,
  dark,
  className,
}: {
  children: React.ReactNode;
  href: string;
  cta?: string;
  dark?: boolean;
  className?: string;
}) => (
  <a
    href={href}
    data-cta={cta}
    className={cn(
      ctaBase,
      dark
        ? "border border-cream/15 text-cream hover:border-cream/30 hover:bg-cream/[0.06] focus-visible:ring-offset-ink"
        : "border border-charcoal/10 bg-white/70 text-charcoal hover:-translate-y-px hover:border-charcoal/20 hover:bg-white focus-visible:ring-offset-cream",
      className,
    )}
  >
    {children}
  </a>
);

/** Small "illustrative" note under product mocks, so sample data is never mistaken for live data. */
export const SampleNote = ({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) => (
  <p className={cn("text-[12px] leading-relaxed", dark ? "text-cream/40" : "text-charcoal-400", className)}>{children}</p>
);

/** Window frame for product mocks. */
export const ProductFrame = ({
  children,
  className,
  url = "discover.kudozz.in/dashboard/discover",
}: {
  children: React.ReactNode;
  className?: string;
  url?: string;
}) => (
  <div className={cn("overflow-hidden rounded-[20px] bg-white shadow-frame sm:rounded-[24px]", className)}>
    <div className="flex items-center gap-3 border-b border-sand-100 bg-sand-50/70 px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-sand-300" />
      </span>
      <span className="mx-auto max-w-[70%] truncate rounded-md bg-white px-3 py-1 text-[11px] font-medium text-charcoal-400 ring-1 ring-sand-200/80">
        {url}
      </span>
      <span className="w-[42px]" aria-hidden />
    </div>
    {children}
  </div>
);
