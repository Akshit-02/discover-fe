"use client";

import "@/lib/amplify";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCurrentUser } from "aws-amplify/auth";
import { safeRedirect } from "@/config/routes";

/**
 * Sends visitors who are already signed in to the app. Renders nothing and never blocks the page, so the sign-up form
 * is in the server HTML and usable at once instead of waiting behind a session check.
 */
const GuestGuard = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then(() => active && router.replace(safeRedirect(searchParams.get("redirect"))))
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [router, searchParams]);

  return null;
};

export default GuestGuard;
