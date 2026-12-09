import { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Avatar from "@/components/ui/Avatar";
import Logo from "@/components/ui/Logo";
import { BRAND_NAME, PARENT_SITE_LABEL, PARENT_SITE_URL } from "@/config/brand";
import { cn } from "@/lib/utils/cn";
import AuthBrandPanel from "./AuthBrandPanel";

interface AuthLayoutProps {
  /** Small label above the heading, e.g. "Step 2 of 2". */
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Change it to replay the entrance animation when a flow moves to its next step. */
  stepKey?: string;
  /** Optional progress for multi-step flows. */
  progress?: { current: number; total: number };
}

const STRIP_CREATORS = [
  { name: "Riya Menon", handle: "riya.wears" },
  { name: "Kavya Rao", handle: "kavya.glow" },
  { name: "Arjun Desai", handle: "arjun.threads" },
];

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Shared shell for sign in, sign up and password recovery.
 * Desktop: ink brand panel left, form right; exactly one viewport tall, with the form column
 * scrolling on its own if it is taller than a short laptop screen.
 * Mobile: compact logo header, then the form at full width with normal page scrolling (keyboard-safe).
 */
const AuthLayout = ({ eyebrow, title, subtitle, children, footer, stepKey, progress }: AuthLayoutProps) => (
  <div className="auth relative min-h-dvh bg-cream lg:h-dvh lg:overflow-hidden lg:p-3">
    {/* soft wash behind the form column */}
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_70%_0%,rgba(255,173,102,0.18),transparent_70%)] lg:left-[46%]"
    />

    <div className="relative grid min-h-dvh grid-cols-[minmax(0,1fr)] lg:h-full lg:min-h-0 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-3">
      <AuthBrandPanel />

      <main id="main" className="flex min-h-dvh flex-col lg:min-h-0">
        <header className="flex shrink-0 items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-6 lg:px-10 lg:pt-6">
          <Link
            href="/"
            aria-label="Kudozz Influencer Discovery — home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 lg:invisible"
          >
            <Logo className="max-[399px]:hidden" />
            <Logo showProduct={false} className="min-[400px]:hidden" />
          </Link>
          <a
            href={PARENT_SITE_URL}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sand-200 bg-white/70 px-3 py-1.5 text-[12.5px] font-semibold text-charcoal-500 transition-colors hover:border-sand-300 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
          >
            {PARENT_SITE_LABEL}
            <ArrowUpRight size={12} weight="bold" aria-hidden />
          </a>
        </header>

        {/* Below lg the brand panel is hidden: a compact ink strip keeps the brand without pushing the form away. */}
        <div className="auth-in relative mx-5 mt-5 flex items-center gap-3.5 overflow-hidden rounded-2xl bg-ink px-4 py-3.5 sm:mx-8 lg:hidden" aria-hidden>
          <span className="dot-grid-light pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(90deg,transparent,black)]" />
          <span className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgba(243,107,74,0.35),transparent)]" />
          <span className="relative flex shrink-0 -space-x-2.5">
            {STRIP_CREATORS.map((c) => (
              <Avatar key={c.handle} name={c.name} seed={c.handle} size="sm" className="shadow-[0_0_0_2px_#16120F]" />
            ))}
          </span>
          <span className="relative min-w-0 font-display text-[15px] leading-snug text-cream sm:text-[17px]">
            Find the right creators. <em className="italic text-tangerine">Build better campaigns.</em>
          </span>
        </div>

        <div className="scrollbar-thin flex min-h-0 flex-1 flex-col lg:overflow-y-auto">
          <div key={stepKey} className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center px-5 pb-10 pt-8 sm:px-0 sm:py-12 lg:py-10 lg:[@media(max-height:820px)]:py-5">
            {(eyebrow || progress) && (
              <div className="auth-in mb-5 lg:[@media(max-height:820px)]:mb-3 flex items-center gap-3" style={d(0)}>
                {progress && (
                  <span aria-hidden className="flex gap-1">
                    {Array.from({ length: progress.total }, (_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-1 rounded-full transition-all duration-500",
                          i < progress.current ? "w-6 bg-coral" : "w-3 bg-sand-300",
                        )}
                      />
                    ))}
                  </span>
                )}
                {eyebrow && (
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal-400">{eyebrow}</span>
                )}
              </div>
            )}

            <h1
              className="auth-in text-balance font-display text-[36px] font-normal leading-[1.04] tracking-[-0.03em] text-charcoal sm:text-[44px] lg:[@media(max-height:820px)]:text-[38px]"
              style={d(40)}
            >
              {title}
            </h1>
            <p className="auth-in mt-3.5 text-pretty text-[15.5px] leading-relaxed text-charcoal-400" style={d(90)}>
              {subtitle}
            </p>

            <div className="auth-in mt-9 lg:[@media(max-height:820px)]:mt-6" style={d(150)}>
              {children}
            </div>

            {footer && (
              <div className="auth-in mt-8 lg:[@media(max-height:820px)]:mt-5 text-center text-[14px] text-charcoal-400" style={d(220)}>
                {footer}
              </div>
            )}
          </div>
        </div>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-sand-200/70 px-5 py-4 text-[12px] text-charcoal-400 sm:px-8 lg:mx-10 lg:px-0">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}
          </p>
          <nav aria-label="Legal" className="flex gap-5">
            <a href="https://www.kudozz.in/privacy-policy" className="transition-colors hover:text-charcoal">
              Privacy policy
            </a>
            <a href="https://www.kudozz.in/terms" className="transition-colors hover:text-charcoal">
              Terms
            </a>
          </nav>
        </footer>
      </main>
    </div>
  </div>
);

export default AuthLayout;
