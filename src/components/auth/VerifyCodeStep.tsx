"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { ArrowLeft, EnvelopeSimpleOpen } from "@phosphor-icons/react";
import OtpInput from "@/components/ui/OtpInput";
import { authErrorMessage } from "@/lib/utils/authErrors";
import { AuthButton } from "./fields";
import FormAlert from "./FormAlert";

interface VerifyCodeStepProps {
  email: string;
  submitLabel: string;
  loadingLabel?: string;
  loading: boolean;
  error?: string | null;
  onSubmit: (code: string) => void;
  onResend: () => Promise<void>;
  onBack: () => void;
  backLabel?: string;
  children?: React.ReactNode;
  canSubmit?: boolean;
}

const RESEND_SECONDS = 30;

const VerifyCodeStep = ({
  email,
  submitLabel,
  loadingLabel,
  loading,
  error,
  onSubmit,
  onResend,
  onBack,
  backLabel = "Use a different email",
  children,
  canSubmit = true,
}: VerifyCodeStepProps) => {
  const ids = useId();
  const [code, setCode] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const [resending, setResending] = useState(false);
  const [resendNote, setResendNote] = useState<{ tone: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.length === 6 && canSubmit && !loading) onSubmit(code);
  };

  const resend = async () => {
    setResending(true);
    setResendNote(null);
    try {
      await onResend();
      setCooldown(RESEND_SECONDS);
      setCode("");
      setResendNote({ tone: "success", text: "A new code is on its way. Check your inbox and spam folder." });
    } catch (err) {
      setResendNote({ tone: "error", text: authErrorMessage(err) });
    } finally {
      setResending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="flex items-center gap-3.5 rounded-2xl border border-sand-200 bg-white/80 p-3.5 pr-4">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-tangerine text-white shadow-[0_8px_18px_-8px_rgba(224,78,43,0.7)]">
          <EnvelopeSimpleOpen size={22} weight="fill" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-medium text-charcoal-400">Code sent to</p>
          <p className="truncate text-[14.5px] font-semibold text-charcoal">{email}</p>
        </div>
      </div>

      <FormAlert message={error} />
      {resendNote && <FormAlert tone={resendNote.tone} message={resendNote.text} />}

      <div>
        <div className="mb-2.5 flex items-baseline justify-between">
          <p id={`${ids}-label`} className="text-[13.5px] font-semibold text-charcoal-700">
            6-digit verification code
          </p>
          <button
            type="button"
            onClick={resend}
            disabled={cooldown > 0 || resending}
            aria-live="polite"
            className="rounded text-[13px] font-semibold text-coral-600 transition-colors hover:text-coral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50 disabled:cursor-default disabled:text-charcoal-300"
          >
            {resending ? "Sending…" : cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
          </button>
        </div>
        <OtpInput
          value={code}
          onChange={setCode}
          error={Boolean(error)}
          autoFocus
          labelledBy={`${ids}-label`}
          describedBy={`${ids}-help`}
        />
        <p id={`${ids}-help`} className="mt-2.5 text-[12.5px] text-charcoal-400">
          Paste the code or type it in. Can&apos;t find it? Check your spam folder.
        </p>
      </div>

      {children}

      <AuthButton type="submit" loading={loading} loadingLabel={loadingLabel} disabled={code.length !== 6 || !canSubmit}>
        {submitLabel}
      </AuthButton>

      <div className="text-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded text-[14px] font-semibold text-charcoal-500 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
        >
          <ArrowLeft size={15} weight="bold" aria-hidden /> {backLabel}
        </button>
      </div>
    </form>
  );
};

export default VerifyCodeStep;
