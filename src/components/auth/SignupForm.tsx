"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EnvelopeSimple, LockSimple, ShieldCheck, UserCircle } from "@phosphor-icons/react";
import { autoSignIn, confirmSignUp, resendSignUpCode, signIn, signUp } from "aws-amplify/auth";
import { DEFAULT_AUTHED_ROUTE } from "@/config/routes";
import { trackEvent } from "@/lib/analytics";
import { SIGNUP_CREDITS, SIGNUP_CREDIT_DAYS } from "@/lib/constants/credits";
import { authErrorMessage } from "@/lib/utils/authErrors";
import AuthLayout from "./AuthLayout";
import { AuthButton, AuthField, linkClass } from "./fields";
import FormAlert from "./FormAlert";
import PasswordStrength, { isStrongPassword } from "./PasswordStrength";
import VerifyCodeStep from "./VerifyCodeStep";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SignupForm = () => {
  const router = useRouter();
  const [step, setStep] = useState<"details" | "verify">("details");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const started = useRef(false);

  const username = email.trim().toLowerCase();

  const trackStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("sign_up_form_start");
  };

  const validate = () => {
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Tell us your name";
    if (!EMAIL_REGEX.test(username)) next.email = "Enter a valid email address";
    if (!isStrongPassword(password)) next.password = "Password doesn't meet all requirements";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSignup = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setFormError(null);
    if (!validate()) return;
    setLoading(true);
    try {
      const { nextStep } = await signUp({
        username,
        password,
        options: {
          userAttributes: { email: username, name: name.trim() },
          autoSignIn: true,
        },
      });
      trackEvent("sign_up_submit");
      if (nextStep.signUpStep === "CONFIRM_SIGN_UP") setStep("verify");
      else {
        trackEvent("sign_up", { method: "email" });
        router.replace(DEFAULT_AUTHED_ROUTE);
      }
    } catch (error) {
      setFormError(authErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (code: string) => {
    if (loading) return;
    setFormError(null);
    setLoading(true);
    try {
      const { nextStep } = await confirmSignUp({ username, confirmationCode: code });
      trackEvent("sign_up", { method: "email" });
      try {
        if (nextStep.signUpStep === "COMPLETE_AUTO_SIGN_IN") await autoSignIn();
        else await signIn({ username, password });
      } catch {
        await signIn({ username, password });
      }
      router.replace(DEFAULT_AUTHED_ROUTE);
    } catch (error) {
      setFormError(authErrorMessage(error));
      setLoading(false);
    }
  };

  if (step === "verify") {
    return (
      <AuthLayout
        stepKey="verify"
        progress={{ current: 2, total: 2 }}
        eyebrow="Step 2 of 2 · Verify email"
        title={
          <>
            Check your <em className="italic text-coral">inbox</em>
          </>
        }
        subtitle="We've sent a 6-digit code to confirm it's really you. It expires in 24 hours."
      >
        <VerifyCodeStep
          email={username}
          submitLabel="Verify & continue"
          loadingLabel="Setting up your account…"
          loading={loading}
          error={formError}
          onSubmit={handleConfirm}
          onResend={() => resendSignUpCode({ username }).then(() => undefined)}
          onBack={() => {
            setStep("details");
            setFormError(null);
          }}
        />
      </AuthLayout>
    );
  }

  const clear = (field: keyof typeof errors) => errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  return (
    <AuthLayout
      stepKey="details"
      progress={{ current: 1, total: 2 }}
      eyebrow="Step 1 of 2 · Your details"
      title={
        <>
          Start discovering <em className="italic text-coral">creators</em>
        </>
      }
      subtitle={`Create a free account to search Instagram creators in India. You get ${SIGNUP_CREDITS} free credits, valid for ${SIGNUP_CREDIT_DAYS} days.`}
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className={linkClass}>
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSignup} onChange={trackStart} noValidate aria-busy={loading}>
        {formError && (
          <div className="mb-5">
            <FormAlert message={formError} />
          </div>
        )}
        <AuthField
          label="Full name"
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          placeholder="Your full name"
          icon={<UserCircle size={19} weight="duotone" />}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            clear("name");
          }}
          error={errors.name}
          autoFocus
        />
        <AuthField
          label="Work email"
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
            clear("email");
          }}
          error={errors.email}
        />
        <AuthField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a strong password"
          icon={<LockSimple size={19} weight="duotone" />}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clear("password");
          }}
          error={errors.password}
          aria-describedby="signup-password-rules"
          below={<PasswordStrength id="signup-password-rules" password={password} />}
        />
        <AuthButton type="submit" className="mt-3" loading={loading} loadingLabel="Creating your account…">
          Create account
        </AuthButton>
        <p className="mt-5 flex items-start justify-center gap-1.5 text-center text-[12.5px] leading-relaxed text-charcoal-400">
          <ShieldCheck size={15} weight="duotone" aria-hidden className="mt-px shrink-0 text-charcoal-300" />
          <span>
            Your account information is handled securely. By continuing you agree to our{" "}
            <a href="https://www.kudozz.in/terms" className="underline underline-offset-2 hover:text-charcoal">
              Terms
            </a>{" "}
            and{" "}
            <a href="https://www.kudozz.in/privacy-policy" className="underline underline-offset-2 hover:text-charcoal">
              Privacy Policy
            </a>
            .
          </span>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignupForm;
