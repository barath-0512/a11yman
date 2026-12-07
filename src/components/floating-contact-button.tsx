"use client";

import * as React from "react";
import { Mail } from "lucide-react";

/**
 * Floating "Get in touch" button (bottom-right) on the SEBI page. It's a real
 * anchor to #contact, so it works with the keyboard and without JS; the click
 * handler adds smooth scrolling and moves focus into the contact section for
 * keyboard/screen-reader users. It fades out (and leaves the tab order) once
 * the contact section is on screen, so it never covers the form.
 */
export function FloatingContactButton() {
  const [atContact, setAtContact] = React.useState(false);

  React.useEffect(() => {
    const el = document.getElementById("contact");
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setAtContact(entry.isIntersecting),
      { rootMargin: "0px 0px -35% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function onClick(e: React.MouseEvent) {
    const el = document.getElementById("contact");
    if (!el) return; // let the href fallback handle it
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // Move focus into the section so keyboard users land there too.
    el.setAttribute("tabindex", "-1");
    window.setTimeout(() => el.focus({ preventScroll: true }), 500);
  }

  return (
    <a
      href="#contact"
      onClick={onClick}
      aria-hidden={atContact || undefined}
      tabIndex={atContact ? -1 : undefined}
      className={
        "fixed bottom-6 right-6 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-soft-lg transition-all duration-300 hover:bg-accent/90 " +
        (atContact
          ? "pointer-events-none translate-y-4 opacity-0"
          : "translate-y-0 opacity-100")
      }
    >
      <Mail className="h-4 w-4" aria-hidden="true" />
      Get in touch
    </a>
  );
}
