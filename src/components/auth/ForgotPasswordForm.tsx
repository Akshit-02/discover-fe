"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, EnvelopeSimple, LockSimple } from "@phosphor-icons/react";
import { confirmResetPassword, resetPassword } from "aws-amplify/auth";
import { authErrorMessage } from "@/lib/utils/authErrors";
import AuthLayout from "./AuthLayout";
import { AuthButton, AuthField } from "./fields";
import FormAlert from "./FormAlert";
import PasswordStrength, { isStrongPassword } from "./PasswordStrength";
import VerifyCodeStep from "./VerifyCodeStep";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Reset has no password to be "incorrect", so word these for this screen.
const RESET_ERRORS = {
  UserNotFoundException: "We couldn't send a reset code to that email. Check the address and try again.",
  NotAuthorizedException: "We couldn't reset the password for this account. Please contact support.",
  InvalidParameterException: "We couldn't send a reset code to that email. Check the address and try again.",
};

const ForgotPasswordForm = () => {
  const router = useRouter();
  const [step, setStep] = useState<"request" | "reset">("request");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const username = email.trim().toLowerCase();

  const sendCode = async () => {
    await resetPassword({ username });
  };

  const handleRequest = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setFormError(null);
    if (!EMAIL_REGEX.test(username)) {
      setEmailError("Enter a valid email address");
      return;
    }
    setEmailError(null);
    setLoading(true);
    try {
      await sendCode();
      setStep("reset");
    } catch (error) {
      setFormError(authErrorMessage(error, RESET_ERRORS));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (code: string) => {
    if (loading) return;
    setFormError(null);
    if (!isStrongPassword(newPassword)) {
      setFormError("Choose a password that meets all requirements.");
      return;
    }
    setLoading(true);
    try {
      await confirmResetPassword({ username, confirmationCode: code, newPassword });
      router.replace("/login?reset=1");
    } catch (error) {
      setFormError(authErrorMessage(error, RESET_ERRORS));
      setLoading(false);
    }
  };

  if (step === "reset") {
    return (
      <AuthLayout
        stepKey="reset"
        progress={{ current: 2, total: 2 }}
        eyebrow="Step 2 of 2 · New password"
        title={
          <>
            Check your <em className="italic text-coral">inbox</em>
          </>
        }
        subtitle="If an account exists for this email, we've sent a 6-digit reset code. Enter it below and choose a new password."
      >
        <VerifyCodeStep
          email={username}
          submitLabel="Update password"
          loadingLabel="Updating password…"
          loading={loading}
          error={formError}
          onSubmit={handleReset}
          onResend={sendCode}
          onBack={() => {
            setStep("request");
            setFormError(null);
          }}
          canSubmit={isStrongPassword(newPassword)}
        >
          <AuthField
            label="New password"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            icon={<LockSimple size={19} weight="duotone" />}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            aria-describedby="reset-password-rules"
            below={<PasswordStrength id="reset-password-rules" password={newPassword} />}
          />
        </VerifyCodeStep>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      stepKey="request"
      progress={{ current: 1, total: 2 }}
      eyebrow="Step 1 of 2 · Find your account"
      title={
        <>
          Forgot your <em className="italic text-coral">password?</em>
        </>
      }
      subtitle="No worries. Enter your registered email address and we'll send you a code to reset it."
      footer={
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 rounded font-semibold text-charcoal-500 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral/50"
        >
          <ArrowLeft size={15} weight="bold" aria-hidden /> Back to sign in
        </Link>
      }
    >
      <form onSubmit={handleRequest} noValidate aria-busy={loading}>
        {formError && (
          <div className="mb-5">
            <FormAlert message={formError} />
          </div>
        )}
        <AuthField
          label="Email address"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@company.com"
          icon={<EnvelopeSimple size={19} weight="duotone" />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError(null);
          }}
          error={emailError}
          autoFocus
        />
        <AuthButton type="submit" className="mt-3" loading={loading} loadingLabel="Sending code…">
          Send reset code
        </AuthButton>
      </form>
    </AuthLayout>
  );
};

export default ForgotPasswordForm;
