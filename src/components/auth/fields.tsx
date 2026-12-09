"use client";

import { ButtonHTMLAttributes, forwardRef, InputHTMLAttributes, ReactNode, useId, useState } from "react";
import { ArrowRight, Eye, EyeSlash, WarningCircle } from "@phosphor-icons/react";
import Spinner from "@/components/ui/Spinner";
import { cn } from "@/lib/utils/cn";

/*
 * Auth-only form primitives, styled to match the landing page (pill CTA, quiet hairline inputs).
 * Kept separate from components/ui/Input + Button so the dashboard is unaffected.
 */

interface AuthFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string | null;
  /** Right side of the label row, e.g. "Forgot password?" */
  aside?: ReactNode;
  icon?: ReactNode;
  /** Rendered under the field, before the error line (e.g. password requirements). */
  below?: ReactNode;
}

export const AuthField = forwardRef<HTMLInputElement, AuthFieldProps>(
  ({ label, name, error, aside, icon, below, type = "text", className, id, "aria-describedby": describedBy, ...props }, ref) => {
    const autoId = useId();
    const inputId = id || `${name}-${autoId}`;
    const errorId = `${inputId}-error`;
    const isPassword = type === "password";
    const [reveal, setReveal] = useState(false);

    return (
      <div className="relative">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <label htmlFor={inputId} className="text-[13.5px] font-semibold text-charcoal-700">
            {label}
          </label>
        </div>
        <div
          className={cn(
            "group relative flex h-[52px] items-center rounded-2xl border bg-white transition-[border-color,box-shadow,background-color] duration-200",
            "shadow-[0_1px_2px_rgba(22,18,15,0.04)]",
            error
              ? "border-red-400 shadow-[0_0_0_4px_rgba(248,113,113,0.14)]"
              : "border-sand-200 hover:border-sand-300 focus-within:border-coral focus-within:shadow-[0_0_0_4px_rgba(243,107,74,0.14)] focus-within:hover:border-coral",
          )}
        >
          {icon && (
            <span
              aria-hidden
              className={cn(
                "pointer-events-none pl-4 transition-colors duration-200",
                error ? "text-red-400" : "text-charcoal-300 group-focus-within:text-coral",
              )}
            >
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            name={name}
            type={isPassword && reveal ? "text" : type}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={[error ? errorId : null, describedBy].filter(Boolean).join(" ") || undefined}
            className={cn(
              "h-full w-full min-w-0 rounded-2xl bg-transparent px-4 text-[15.5px] text-charcoal placeholder:text-charcoal-300 focus:outline-none",
              icon && "pl-3",
              isPassword && "pr-1",
              className,
            )}
            {...props}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setReveal((v) => !v)}
              aria-label={reveal ? "Hide password" : "Show password"}
              aria-pressed={reveal}
              aria-controls={inputId}
              className="mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-charcoal-300 transition-colors hover:bg-sand-50 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
            >
              <span className="relative h-[19px] w-[19px]">
                <Eye
                  size={19}
                  weight="duotone"
                  className={cn("absolute inset-0 transition-all duration-200", reveal ? "scale-75 opacity-0" : "opacity-100")}
                />
                <EyeSlash
                  size={19}
                  weight="duotone"
                  className={cn("absolute inset-0 transition-all duration-200", reveal ? "opacity-100" : "scale-75 opacity-0")}
                />
              </span>
            </button>
          )}
        </div>
        {/* Shown in the label row but placed after the input in the DOM, so Tab goes field → field. */}
        {aside && <div className="absolute right-0 top-0 leading-[20px]">{aside}</div>}
        {below}
        {/* Fixed-height slot so an error appearing doesn't shove the layout around. */}
        <p
          id={errorId}
          aria-live="polite"
          className={cn(
            "flex min-h-[28px] items-start gap-1.5 pt-1.5 text-[12.5px] font-medium text-red-600 transition-opacity duration-200",
            error ? "opacity-100" : "opacity-0",
          )}
        >
          {error && (
            <>
              <WarningCircle size={14} weight="fill" aria-hidden className="shrink-0" />
              {error}
            </>
          )}
        </p>
      </div>
    );
  },
);
AuthField.displayName = "AuthField";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingLabel?: string;
  arrow?: boolean;
}

export const AuthButton = ({ loading, loadingLabel, arrow = true, children, disabled, className, ...props }: AuthButtonProps) => (
  <button
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    className={cn(
      "group relative inline-flex h-[54px] w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-coral px-6 text-[15.5px] font-semibold text-white",
      "shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_10px_24px_-10px_rgba(224,78,43,0.7)] transition-[transform,box-shadow,background-color,opacity] duration-300 ease-out",
      "hover:-translate-y-px hover:bg-coral-600 hover:shadow-[0_1px_0_rgba(255,255,255,0.25)_inset,0_16px_32px_-12px_rgba(224,78,43,0.75)] active:translate-y-0 active:scale-[0.99]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
      "disabled:pointer-events-none disabled:opacity-55 disabled:shadow-none",
      loading && "disabled:opacity-90",
      className,
    )}
    {...props}
  >
    {loading ? (
      <>
        <Spinner className="h-[18px] w-[18px]" />
        <span>{loadingLabel ?? children}</span>
      </>
    ) : (
      <>
        {children}
        {arrow && (
          <ArrowRight size={17} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </>
    )}
  </button>
);

/** Inline link style for next/link inside auth screens. */
export const linkClass =
  "rounded font-semibold text-coral-600 underline-offset-4 transition-colors hover:text-coral-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50";
