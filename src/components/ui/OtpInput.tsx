"use client";

import { ClipboardEvent, KeyboardEvent, useRef } from "react";
import { cn } from "@/lib/utils/cn";

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: boolean;
  autoFocus?: boolean;
  /** id of the visible label for the group */
  labelledBy?: string;
  describedBy?: string;
}

const OtpInput = ({ value, onChange, length = 6, error, autoFocus, labelledBy, describedBy }: OtpInputProps) => {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, i) => value[i] || "");

  const setDigit = (index: number, digit: string) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join("").slice(0, length));
  };

  const handleChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, "").slice(-1);
    setDigit(index, digit);
    if (digit && index < length - 1) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus();
      setDigit(index - 1, "");
    }
    if (e.key === "ArrowLeft" && index > 0) refs.current[index - 1]?.focus();
    if (e.key === "ArrowRight" && index < length - 1) refs.current[index + 1]?.focus();
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div role="group" aria-labelledby={labelledBy} aria-describedby={describedBy} className="flex justify-between gap-2 sm:gap-2.5">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          autoFocus={autoFocus && i === 0}
          maxLength={1}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          aria-label={`Digit ${i + 1} of ${length}`}
          aria-invalid={error || undefined}
          className={cn(
            "h-[60px] w-full min-w-0 rounded-2xl border bg-white text-center font-display text-[26px] text-charcoal caret-coral shadow-[0_1px_2px_rgba(22,18,15,0.04)] transition-[border-color,box-shadow,background-color,transform] duration-200 focus:outline-none",
            error
              ? "border-red-400 shadow-[0_0_0_4px_rgba(248,113,113,0.14)]"
              : digit
                ? "border-coral/50 bg-coral-50/50 focus:border-coral focus:shadow-[0_0_0_4px_rgba(243,107,74,0.14)]"
                : "border-sand-200 hover:border-sand-300 focus:-translate-y-px focus:border-coral focus:shadow-[0_0_0_4px_rgba(243,107,74,0.14)]",
          )}
        />
      ))}
    </div>
  );
};

export default OtpInput;
