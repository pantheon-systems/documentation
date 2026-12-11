"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Footer } from "@/components/footer";
import SiteHeader from "@/components/header/site-header";
import {
  Button,
  ButtonLink,
  VerticalEmptyState,
} from "@/components/ui/pds-re-export";

/**
 * The page shown when rendering fails, for both error.tsx and global-error.tsx.
 * The header gets no menu: the menu is built on the server, and an error page
 * shouldn't depend on it.
 */
export const ErrorPage = ({
  error,
  reset,
  bare = false,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  /** Leaves out the header and footer, for when the shell itself failed. */
  bare?: boolean;
}) => {
  const pathname = usePathname();

  useEffect(() => {
    fetch("/api/utils/logs", {
      method: "POST",
      body: JSON.stringify({
        message: error.message,
        digest: error.digest,
        logLevel: "error",
        pathname,
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    }).catch(() => {});
  }, [error, pathname]);

  const content = (
    <main className="pan-docs__main" tabIndex={-1} id="docs-main">
      <VerticalEmptyState
        fillHeight
        className="pan-docs-error"
        heading="Something went wrong on our end"
        headingLevel="h1"
        illustration="error"
        message="Try again, or contact support if it keeps happening."
        ctaRegion={
          <div className="pds-button-group">
            <Button label="Try again" variant="primary" onClick={reset} />
            <ButtonLink
              variant="secondary"
              linkContent={
                <a href="https://pantheon.io/support">Contact support</a>
              }
            />
          </div>
        }
      />
    </main>
  );

  if (bare) return content;

  return (
    <div className="pan-docs relative overflow-x-hidden min-w-screen max-w-screen">
      <SiteHeader menu={[]} />
      {content}
      <Footer className="" withBorder />
    </div>
  );
};
