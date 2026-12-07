"use client";

import * as React from "react";
import { X } from "lucide-react";

const DISMISS_KEY = "sebi-deadline-popup-dismissed";
const CIRCULAR_URL =
  "https://www.sebi.gov.in/legal/circulars/oct-2026/extension-of-timeline-with-respect-to-compliance-of-digital-accessibility-circulars_105523.html";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * A one-per-session "SEBI update" dialog shown when the SEBI page opens,
 * announcing the extended compliance deadline. Accessible by design (it's an
 * accessibility site): role="dialog" + aria-modal, focus moved in on open,
 * a manual Tab/Shift+Tab focus trap, Escape to close, and focus restored to
 * the main content on close. Entrance animation is CSS transform/opacity, so
 * the site's prefers-reduced-motion rule neutralises it automatically.
 */
export function SebiDeadlinePopup() {
  const [open, setOpen] = React.useState(false);
  const [entered, setEntered] = React.useState(false);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  // Show once per session, shortly after load so it reads as intentional.
  React.useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      /* storage blocked, just show it */
    }
    if (dismissed) return;
    const id = window.setTimeout(() => setOpen(true), 450);
    return () => window.clearTimeout(id);
  }, []);

  const close = React.useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    // Auto-shown dialog has no trigger; land focus on the page's main content.
    (document.getElementById("main") as HTMLElement | null)?.focus();
  }, []);

  // Entrance transition + focus management + key handling while open.
  React.useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // Close, then smooth-scroll to a section on the page.
  function goTo(hash: string) {
    close();
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sebi-popup-title"
        aria-describedby="sebi-popup-desc"
        className={
          "w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-soft-lg transition-all duration-300 ease-out sm:p-8 " +
          (entered ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-[0.98] opacity-0")
        }
      >
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-text">
            <span
              className="h-2 w-2 rounded-full bg-success"
              aria-hidden="true"
            />
            SEBI update
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={close}
            aria-label="Close update"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="sebi-popup-title"
          className="mt-2 text-balance text-2xl font-semibold tracking-tight"
        >
          Accessibility deadline extended
        </h2>

        <p id="sebi-popup-desc" className="mt-2 text-sm leading-relaxed text-muted-foreground">
          SEBI has given regulated entities more time to appoint an
          IAAP-certified auditor, finish the accessibility audit, and remediate
          findings. See the{" "}
          <a
            href={CIRCULAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
          >
            official SEBI circular (30 Oct 2026)
          </a>
          .
        </p>

        <div className="mt-5 rounded-2xl border-l-4 border-success bg-secondary/50 p-4">
          <p className="font-semibold text-foreground">
            New completion date: 31 January 2027
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Earlier circular duties still apply. This is a completion window,
            not a pause.
          </p>
        </div>

        <div className="mt-6 space-y-2">
          <button
            type="button"
            onClick={() => goTo("#deadline")}
            className="h-11 w-full rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Read the deadline guide
          </button>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => goTo("#how-we-help")}
              className="h-11 rounded-full border border-border px-4 text-sm font-medium transition-colors hover:border-accent"
            >
              SEBI accessibility audit
            </button>
            <button
              type="button"
              onClick={close}
              className="h-11 rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
