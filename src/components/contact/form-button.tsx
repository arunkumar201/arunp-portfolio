import Script from "next/script";

import { Button } from "@/components/ui/button";
import { formUrl, site } from "@/content/site";

/**
 * Opens the Tally form in a modal. Until the embed script has loaded, or if it
 * is blocked, the link opens the form in a new tab. next/script loads the same
 * src once, so several buttons on a page are fine.
 */
export function FormButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <>
      <Button asChild className={className}>
        <a
          href={formUrl}
          data-tally-open={site.formId}
          data-tally-layout="modal"
          data-tally-overlay="1"
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      </Button>
      <Script src="https://tally.so/widgets/embed.js" strategy="lazyOnload" />
    </>
  );
}
