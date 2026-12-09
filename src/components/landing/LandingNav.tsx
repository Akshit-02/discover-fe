"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import Logo from "@/components/ui/Logo";
import { cn } from "@/lib/utils/cn";
import { LOGIN_HREF, SIGNUP_HREF } from "./content";

// Root-relative so the nav also works on /blog pages; on the homepage these still scroll in place.
const LINKS = [
  { href: "/#product", label: "Product" },
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQs" },
  { href: "/blog", label: "Blog" },
];

const LandingNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const close = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="sticky top-0 z-50">
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border-b transition-[background-color,border-color,box-shadow] duration-500",
          solid
            ? "border-charcoal/[0.06] bg-cream/80 shadow-[0_8px_30px_-18px_rgba(32,33,36,0.25)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-transparent",
        )}
      />
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <Link
          href="/"
          aria-label="Kudozz Influencer Discovery — home"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
        >
          <Logo className="hidden min-[420px]:inline-flex" />
          <Logo showProduct={false} className="min-[420px]:hidden" />
        </Link>

        <ul className="hidden items-center lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative block px-3.5 py-2 text-[14px] font-medium text-charcoal-500 transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 rounded-lg"
              >
                {l.label}
                <span
                  aria-hidden
                  className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-coral transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <Link
            href={LOGIN_HREF}
            data-cta="login-nav"
            className="hidden rounded-full px-4 py-2 text-[14px] font-medium text-charcoal transition-colors hover:bg-charcoal/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 sm:block"
          >
            Login
          </Link>
          <Link
            href={SIGNUP_HREF}
            data-cta="signup-nav"
            className="group inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-charcoal px-3.5 text-[13.5px] sm:px-4 font-semibold text-cream transition-[background-color,transform] duration-300 hover:-translate-y-px hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Get Started
            <ArrowRight size={14} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative ml-1 flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-charcoal/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span aria-hidden className="relative block h-3 w-[18px]">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300",
                  open && "translate-y-[5.25px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300",
                  open && "-translate-y-[5.25px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer: grid-rows trick animates height; `invisible` removes it from tab order when closed. */}
      <div
        id="mobile-menu"
        className={cn(
          "relative grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out lg:hidden",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <ul className="mx-auto max-w-[1240px] px-5 pb-6 pt-2 sm:px-8">
            {LINKS.map((l, i) => (
              <li
                key={l.href}
                className={cn(
                  "border-b border-charcoal/[0.06] transition-[opacity,transform] duration-500",
                  open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
                )}
                style={{ transitionDelay: open ? `${60 + i * 35}ms` : "0ms" }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-[22px] tracking-[-0.01em] text-charcoal"
                >
                  {l.label}
                  <ArrowRight size={16} className="text-charcoal-300" aria-hidden />
                </a>
              </li>
            ))}
            <li className="flex gap-2 pt-5">
              <Link
                href={LOGIN_HREF}
                data-cta="login-menu"
                className="flex h-12 flex-1 items-center justify-center rounded-full border border-charcoal/10 bg-white text-[15px] font-semibold text-charcoal"
              >
                Login
              </Link>
              <Link
                href={SIGNUP_HREF}
                data-cta="signup-menu"
                className="flex h-12 flex-1 items-center justify-center rounded-full bg-coral text-[15px] font-semibold text-white"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default LandingNav;
