"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { EnvelopeSimple, LockSimple } from "@phosphor-icons/react";
import { confirmSignUp, resendSignUpCode, signIn } from "aws-amplify/auth";
import { safeRedirect } from "@/config/routes";
import { authErrorMessage } from "@/lib/utils/authErrors";
import AuthLayout from "./AuthLayout";
import { AuthButton, AuthField, linkClass } from "./fields";
import FormAlert from "./FormAlert";
import VerifyCodeStep from "./VerifyCodeStep";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("redirect"));
  const justReset = searchParams.get("reset") === "1";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  // Set once Cognito confirms the sign-in, so the button stays in its "opening" state during navigation.
  const [redirecting, setRedirecting] = useState(false);

  const validate = () => {
    const next: typeof errors = {};
    if (!EMAIL_REGEX.test(email.trim())) next.email = "Enter a valid email address";
    if (!password) next.password = "Enter your password";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const doSignIn = async () => {
    const { nextStep } = await signIn({ username: email.trim().toLowerCase(), password });
    if (nextStep.signInStep === "DONE") {
      setRedirecting(true);
      router.replace(redirectTo);
      return;
    }
    if (nextStep.signInStep === "CONFIRM_SIGN_UP") {
      await resendSignUpCode({ username: email.trim().toLowerCase() });
      setNeedsConfirmation(true);
      return;
    }
    throw new Error("Additional verification is required for this account.");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading || redirecting) return;
    setFormError(null);
    if (!validate()) return;
    setLoading(true);
    try {
      await doSignIn();
    } catch (error) {
      if ((error as { name?: string }).name === "UserAlreadyAuthenticatedException") {
        router.replace(redirectTo);
        return;
      }
      setFormError(authErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (code: string) => {
    if (loading || redirecting) return;
    setFormError(null);
    setLoading(true);
    try {
      await confirmSignUp({ username: email.trim().toLowerCase(), confirmationCode: code });
      await doSignIn();
    } catch (error) {
      setFormError(authErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  if (needsConfirmation) {
    return (
      <AuthLayout
        stepKey="verify"
        eyebrow="Verify your email"
        title={
          <>
            Check your <em className="italic text-coral">inbox</em>
          </>
        }
        subtitle="Your account isn't verified yet. Enter the code we just emailed you to finish signing in."
      >
        <VerifyCodeStep
          email={email.trim().toLowerCase()}
          submitLabel="Verify & sign in"
          loadingLabel={redirecting ? "Opening your dashboard…" : "Verifying…"}
          loading={loading || redirecting}
          error={formError}
          onSubmit={handleConfirm}
          onResend={() => resendSignUpCode({ username: email.trim().toLowerCase() }).then(() => undefined)}
          backLabel="Back to sign in"
          onBack={() => {
            setNeedsConfirmation(false);
            setFormError(null);
          }}
        />
      </AuthLayout>
    );
  }

  const clear = (field: keyof typeof errors) => errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  return (
    <AuthLayout
      stepKey="signin"
      title={
        <>
          Welcome <em className="italic text-coral">back</em>
        </>
      }
      subtitle="Sign in to continue discovering the right creators for your campaigns."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className={linkClass}>
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate aria-busy={loading || redirecting}>
        <div className="space-y-3 empty:hidden">
          {justReset && !formError && (
            <FormAlert tone="success" message="Password updated. Sign in with your new password." />
          )}
          <FormAlert message={formError} />
        </div>
        <div className={justReset || formError ? "mt-5" : undefined}>
          <AuthField
            label="Email address"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="username"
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
            autoFocus
          />
          <AuthField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            icon={<LockSimple size={19} weight="duotone" />}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              clear("password");
            }}
            error={errors.password}
            aside={
              <Link href="/forgot-password" className={`text-[13px] ${linkClass}`}>
                Forgot password?
              </Link>
            }
          />
        </div>
        <AuthButton
          type="submit"
          className="mt-3"
          loading={loading || redirecting}
          loadingLabel={redirecting ? "Opening your dashboard…" : "Signing in…"}
        >
          Sign in
        </AuthButton>
      </form>
    </AuthLayout>
  );
};

export default LoginForm;
