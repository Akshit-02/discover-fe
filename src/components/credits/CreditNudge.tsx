"use client";

import { ArrowRight, Coins, Warning } from "@phosphor-icons/react";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { openBuyCredits } from "@/lib/store/slices/creditsSlice";
import { creditLabel } from "@/lib/utils/credits";

/** Balance at or below this (but above 0) shows the low-credit nudge. */
export const LOW_CREDIT_THRESHOLD = 5;

/**
 * Dashboard-wide credit prompts:
 *  - balance 0  → a full banner urging a top-up
 *  - 0 < balance < 5 → a lighter "running low" nudge
 * Both open the buy-credits modal.
 */
const CreditNudge = () => {
  const dispatch = useAppDispatch();
  const { balance, expired, loaded } = useAppSelector((s) => s.credits);
  if (!loaded || balance >= LOW_CREDIT_THRESHOLD) return null;

  const buy = () => dispatch(openBuyCredits());

  if (balance <= 0) {
    return (
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-charcoal px-5 py-4 text-white shadow-lift sm:px-6">
        <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-coral/45 blur-[70px]" />
        <div className="pointer-events-none absolute -bottom-20 left-16 h-40 w-40 rounded-full bg-tangerine/25 blur-[70px]" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-tangerine">
            <Warning size={22} weight="fill" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold tracking-tight">
              {expired ? "Your free credits have expired" : "You're out of credits"}
            </p>
            <p className="mt-0.5 text-[13px] text-white/60">
              Top up to open profiles, reveal contacts and run advanced filters.
            </p>
          </div>
          <button
            onClick={buy}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 text-[14px] font-semibold text-white shadow-glow transition hover:brightness-[1.04]"
          >
            Buy more credits
            <ArrowRight size={16} weight="bold" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-coral/30 bg-coral-50/70 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-coral shadow-soft">
        <Coins size={18} weight="fill" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold text-charcoal">
          Running low — {creditLabel(balance)} left
        </p>
        <p className="mt-0.5 text-[12.5px] text-charcoal-500">
          Top up so you don&apos;t get interrupted mid-search.
        </p>
      </div>
      <button
        onClick={buy}
        className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 self-start rounded-xl bg-charcoal px-4 text-[13px] font-semibold text-white transition-colors hover:bg-charcoal-700 sm:self-auto"
      >
        Buy more credits
      </button>
    </div>
  );
};

export default CreditNudge;
