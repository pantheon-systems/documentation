"use client";

import "@/styles/globals.css";
import { ErrorPage } from "@/components/error-page";
import { GlobalWrapper } from "@/components/ui/pds-re-export";
import { NAV_MOBILE_MAX_WIDTH } from "@/constants";
import { fontVariables } from "./fonts";

// Replaces the root layout when it fails, so it brings its own html, body,
// styles and fonts, and skips the header and footer in case they failed.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <GlobalWrapper navMobileMaxWidth={NAV_MOBILE_MAX_WIDTH}>
          <ErrorPage bare error={error} reset={reset} />
        </GlobalWrapper>
      </body>
    </html>
  );
}
