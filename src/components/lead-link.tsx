"use client";

import * as React from "react";

/**
 * A plain link that also fires a Google Analytics event on click, so lead
 * actions (e.g. the SEBI "Book a scoping call" / email CTAs) can be measured
 * as conversions. No-ops gracefully when GA isn't loaded.
 */
export function LeadLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        const w = window as unknown as {
          gtag?: (...args: unknown[]) => void;
        };
        w.gtag?.("event", event, {
          event_category: "lead",
          page_path: "/sebi-accessibility",
        });
      }}
    >
      {children}
    </a>
  );
}
