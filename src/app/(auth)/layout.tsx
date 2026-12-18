import { ReactNode, Suspense } from "react";
import GuestGuard from "@/components/guards/GuestGuard";
import PageLoader from "@/components/ui/PageLoader";

// The auth forms don't read the Redux store, so it isn't mounted here: its PersistGate would keep the form out of the
// server HTML. Forms that read the URL (sign in) still fall back to the loader; sign-up renders on the server.
export default function AuthGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <GuestGuard />
      </Suspense>
      <Suspense fallback={<PageLoader label="Getting things ready" />}>{children}</Suspense>
    </>
  );
}
