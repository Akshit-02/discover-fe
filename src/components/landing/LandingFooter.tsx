import Link from "next/link";
import { EnvelopeSimple, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import Logo from "@/components/ui/Logo";
import {
  APP_NAME,
  LEGAL_NAME,
  PARENT_CONTACT_URL,
  PARENT_SITE_LABEL,
  PARENT_SITE_URL,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
} from "@/config/brand";
import { LOGIN_HREF, SIGNUP_HREF } from "./content";

type FooterLink = { href: string; label: string; cta?: string; external?: boolean };

/** Section links are root-relative so the footer works on the landing page and the blog. */
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/#product", label: "Overview" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#use-cases", label: "Who it's for" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQs" },
    ],
  },
  {
    title: "Features",
    links: [
      { href: "/#features", label: "Influencer search" },
      { href: "/#advanced-filters", label: "Advanced filters" },
      { href: "/#contact-details", label: "Creator contacts" },
      { href: "/#creator-lists", label: "Creator lists" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: SIGNUP_HREF, label: "Create account", cta: "signup-footer" },
      { href: LOGIN_HREF, label: "Login", cta: "login-footer" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: PARENT_SITE_URL, label: PARENT_SITE_LABEL, external: true },
      { href: PARENT_CONTACT_URL, label: "Contact", external: true },
      { href: `${PARENT_SITE_URL}/privacy-policy`, label: "Privacy policy", external: true },
      { href: `${PARENT_SITE_URL}/terms`, label: "Terms & conditions", external: true },
    ],
  },
];

const linkCls =
  "rounded text-[14px] text-charcoal-500 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50";

const LandingFooter = () => (
  <footer className="bg-cream">
    <div className="mx-auto w-full max-w-[1240px] px-5 pb-10 pt-20 sm:px-8">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
        <div className="max-w-[340px]">
          <Logo />
          <p className="mt-5 text-[14.5px] leading-relaxed text-charcoal-500">
            {APP_NAME} helps brands and agencies in India search, evaluate and shortlist Instagram creators.
          </p>
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-charcoal hover:text-coral-700"
          >
            <EnvelopeSimple size={16} aria-hidden />
            {SUPPORT_EMAIL}
          </a>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-charcoal-400">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} className={linkCls}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} data-cta={l.cta} className={linkCls}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-4 border-t border-charcoal/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] text-charcoal-400">
          © {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.
        </p>
        <div className="flex items-center gap-1">
          <a
            href={SOCIAL_LINKS.instagram}
            rel="noopener"
            target="_blank"
            aria-label="Kudozz on Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal-400 transition-colors hover:bg-charcoal/[0.05] hover:text-charcoal"
          >
            <InstagramLogo size={18} aria-hidden />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            rel="noopener"
            target="_blank"
            aria-label="Kudozz on LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full text-charcoal-400 transition-colors hover:bg-charcoal/[0.05] hover:text-charcoal"
          >
            <LinkedinLogo size={18} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default LandingFooter;
