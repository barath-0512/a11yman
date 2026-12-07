import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { LeadLink } from "@/components/lead-link";
import {
  Landmark,
  Scale,
  ShieldCheck,
  ScanText,
  ClipboardCheck,
  Code2,
  Accessibility,
  Smartphone,
  FileText,
  CircleCheck,
  ArrowRight,
  Mail,
  BadgeCheck,
  Users,
  Globe,
  Linkedin,
  AlarmClock,
  ChevronDown,
  ChevronRight,
  Search,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SebiContactForm } from "@/components/sebi-contact-form";
import { FloatingContactButton } from "@/components/floating-contact-button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Card, CardContent } from "@/components/ui/card";
import { SebiDeadlinePopup } from "@/components/sebi-deadline-popup";

const CIRCULAR_URL =
  "https://www.sebi.gov.in/legal/circulars/oct-2026/extension-of-timeline-with-respect-to-compliance-of-digital-accessibility-circulars_105523.html";

export const metadata = pageMetadata({
  title: "SEBI Accessibility Compliance Audit - WCAG for Regulated Entities",
  description:
    "SEBI requires regulated entities to make investor-facing digital platforms accessible and audited by IAAP-certified professionals. a11yman provides WCAG audits, remediation guidance, and conformance verification for brokers, AMCs, RTAs, exchanges, and depositories.",
  path: "/sebi-accessibility",
});

const ENTITIES = [
  { icon: Landmark, label: "Stock brokers & trading apps" },
  { icon: ShieldCheck, label: "Mutual funds / AMCs" },
  { icon: FileText, label: "Registrars & transfer agents (RTAs)" },
  { icon: Users, label: "Stock exchanges" },
  { icon: Landmark, label: "Depositories & DPs" },
  { icon: Smartphone, label: "Any investor-facing web or mobile platform" },
];

const REQUIREMENTS = [
  "Conform your websites and mobile apps to the Web Content Accessibility Guidelines (WCAG), the internationally recognised standard, commonly WCAG 2.1 Level AA.",
  "Cover the full investor journey: onboarding and KYC, trading and transactions, statements and disclosures, and grievance redressal.",
  "Have accessibility independently audited by an IAAP-certified accessibility professional.",
  "Keep it accessible over time by re-auditing after significant releases, not just once.",
];

const SERVICES = [
  {
    icon: ScanText,
    title: "Full WCAG conformance audit",
    body: "Automated scanning plus rigorous manual testing with real assistive technology (JAWS, NVDA, VoiceOver, and TalkBack) and keyboard-only operation across your investor journey.",
  },
  {
    icon: ClipboardCheck,
    title: "Findings mapped to WCAG",
    body: "Every issue tied to the specific success criterion it fails, with severity, affected journeys, and the user impact spelled out, the evidence an audit needs.",
  },
  {
    icon: Code2,
    title: "Developer-ready remediation",
    body: "Not just a list of problems. Code-level guidance your engineers can act on: correct ARIA, keyboard models, focus management, and semantic fixes.",
  },
  {
    icon: Smartphone,
    title: "Web, mobile & documents",
    body: "Trading websites, iOS and Android apps, and investor PDFs (statements, KYC forms, disclosures), the formats a regulated platform actually ships.",
  },
  {
    icon: BadgeCheck,
    title: "Audited by an IAAP-certified specialist",
    body: "Conducted by an IAAP Web Accessibility Specialist (WAS), JAWS & NVDA certified, with 8+ years auditing and remediating digital products end to end.",
  },
  {
    icon: ShieldCheck,
    title: "Conformance verification",
    body: "After your team remediates, a focused re-test confirms the fixes hold, so you can evidence conformance with confidence.",
  },
];

const FAQ = [
  {
    q: "What is SEBI accessibility / digital accessibility compliance?",
    a: "SEBI accessibility compliance means making a regulated entity's investor-facing digital platforms, its websites and mobile apps, usable by people with disabilities, including investors who rely on screen readers, keyboard-only navigation, or screen magnification. In practice it means conforming to the Web Content Accessibility Guidelines (WCAG) and having that conformance independently audited, so the full investor journey works for everyone.",
  },
  {
    q: "Which SEBI-regulated entities must make their platforms accessible?",
    a: "The requirement applies to investor-facing digital platforms operated by SEBI-regulated intermediaries, including stock brokers and their trading apps, mutual funds and AMCs, registrars and transfer agents (RTAs), stock exchanges, and depositories. Refer to the applicable SEBI circular for the authoritative list and scope.",
  },
  {
    q: "How to comply with the SEBI accessibility mandate in India?",
    a: "Compliance is a short, repeatable cycle: appoint an IAAP-certified accessibility professional, audit your investor-facing websites and apps against WCAG (commonly 2.1 Level AA), remediate the issues the audit finds with developer-level fixes, and verify conformance with a re-test. Build accessibility into your release process so it holds over time, and refer to the applicable SEBI circular for the exact standard version and timeline that apply to your entity.",
  },
  {
    q: "Who is qualified to audit accessibility for SEBI compliance?",
    a: "An independent accessibility professional holding IAAP certification. a11yman's audits are performed by an IAAP Web Accessibility Specialist (WAS), also certified on the JAWS and NVDA screen readers, with 8+ years of audit and remediation experience.",
  },
  {
    q: "Does the requirement cover mobile apps, not just websites?",
    a: "Yes. Investor-facing mobile apps on iOS and Android are in scope alongside websites, and investor documents such as account statements, KYC forms, and disclosures should be accessible too.",
  },
  {
    q: "What does an accessibility audit involve?",
    a: "Automated scanning plus manual testing with assistive technology (screen readers) and keyboard-only operation across representative pages and investor journeys, followed by a report that maps every issue to the WCAG success criterion it fails, with severity and remediation guidance.",
  },
  {
    q: "How long does a SEBI accessibility audit take?",
    a: "It depends on the size and complexity of your platform and the number of journeys in scope. A short scoping call establishes the surfaces to be tested and a realistic timeline before any work begins.",
  },
];

const PROCESS: {
  step: string;
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    step: "1",
    title: "Scope",
    icon: Search,
    body: "A short call to map your investor-facing surfaces, priority journeys, platforms, and the standard and timeline that apply to your entity.",
  },
  {
    step: "2",
    title: "Audit",
    icon: ScanText,
    body: "Automated + manual testing with assistive tech and keyboard-only operation, across representative pages and flows on web and mobile.",
  },
  {
    step: "3",
    title: "Report",
    icon: FileText,
    body: "A clear, prioritised report: each issue mapped to its WCAG success criterion, with severity, impact, and exact remediation guidance.",
  },
  {
    step: "4",
    title: "Remediate",
    icon: Wrench,
    body: "Support your engineers through the fixes, with code-level answers and pairing where it helps, so issues are resolved, not just logged.",
  },
  {
    step: "5",
    title: "Verify",
    icon: ShieldCheck,
    body: "A re-test of the remediated items confirms conformance, giving you defensible evidence for your records and regulators.",
  },
];

export default function SebiAccessibilityPage() {
  // Structured data: a Service (for the audit offering) + an FAQPage, so Google
  // can surface this page for SEBI-accessibility queries and show FAQ rich
  // results. The FAQ answers here match the visible section below (required).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/sebi-accessibility#service`,
        serviceType: "Web accessibility audit",
        name: "SEBI Accessibility Compliance Audit",
        url: `${SITE_URL}/sebi-accessibility`,
        description:
          "WCAG accessibility audits, remediation guidance, and conformance verification for SEBI-regulated entities (stock brokers, mutual funds/AMCs, RTAs, stock exchanges, and depositories), performed by an IAAP Web Accessibility Specialist.",
        areaServed: { "@type": "Country", name: "India" },
        provider: { "@type": "Organization", name: "a11yman", url: `${SITE_URL}/` },
        audience: {
          "@type": "Audience",
          audienceType: "SEBI-regulated entities",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/sebi-accessibility#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SebiDeadlinePopup />
      <FloatingContactButton />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="container flex-1 pb-16 pt-10">
        <div className="mx-auto max-w-4xl space-y-16">
          {/* Hero */}
          <section aria-labelledby="sebi-hero" className="space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <Scale className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              SEBI accessibility compliance
            </span>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Make your investor platform accessible, and prove it.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              SEBI now requires regulated entities to make their investor-facing
              websites and apps accessible to persons with disabilities, and to
              have that accessibility audited by an IAAP-certified professional.{" "}
              <span className="font-medium text-foreground">
                a<span className="text-accent">11</span>yman
              </span>{" "}
              runs the audit, maps every finding to WCAG, and guides your team to
              a platform that genuinely works for everyone.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <LeadLink
                href="mailto:hello@a11yman.com?subject=SEBI%20accessibility%20audit"
                event="sebi_scoping_call"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Book a scoping call
              </LeadLink>
              <a
                href="#how-we-help"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-accent"
              >
                How we help
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* Deadline */}
          <section
            id="deadline"
            aria-labelledby="deadline-heading"
            className="scroll-mt-24 space-y-4 rounded-3xl border border-border bg-gradient-to-br from-success/[0.1] via-success/[0.04] to-transparent p-6 shadow-soft sm:p-8"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-text">
              <span
                className="h-2 w-2 rounded-full bg-success"
                aria-hidden="true"
              />
              Deadline update
            </span>
            <h2
              id="deadline-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Compliance timeline extended to 31 January 2027
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              SEBI has extended the timeline for complying with its digital
              accessibility circulars, giving regulated entities more room to
              appoint an IAAP-certified auditor, complete the audit, and
              remediate findings. The current completion date is{" "}
              <span className="font-medium text-foreground">
                31 January 2027
              </span>
              . The earlier obligations still stand, so this is a completion
              window, not a pause, and starting now is the safe path. Read the{" "}
              <a
                href={CIRCULAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                official SEBI circular (30 October 2026)
              </a>
              .
            </p>
          </section>

          {/* Who must comply */}
          <section aria-labelledby="who" className="space-y-5">
            <h2
              id="who"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Who this applies to
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              The requirement reaches across SEBI-regulated intermediaries whose
              platforms are used by investors:
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ENTITIES.map((e) => (
                <div
                  key={e.label}
                  className="flex items-start gap-3 rounded-xl border border-border bg-secondary/30 p-4"
                >
                  <e.icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-foreground">{e.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* What SEBI requires */}
          <section aria-labelledby="requires" className="space-y-5">
            <h2
              id="requires"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              What SEBI requires
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              In practice, making an investor platform compliant means four
              things:
            </p>
            <ul className="space-y-3">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <CircleCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed text-muted-foreground">
                    {r}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-5">
              <Scale
                className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Accessibility of digital services is also a statutory duty under
                the Rights of Persons with Disabilities Act, 2016. Refer to the
                applicable SEBI circular for the authoritative scope, the exact
                WCAG version, and the timelines that apply to your entity, this
                page is a practical summary, not legal advice.
              </p>
            </div>
          </section>

          {/* How a11yman helps */}
          <section
            id="how-we-help"
            aria-labelledby="help"
            className="scroll-mt-24 space-y-6"
          >
            <div className="space-y-2">
              <h2
                id="help"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                How a<span className="text-accent">11</span>yman helps you comply
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                A complete audit-to-conformance engagement, run by a certified
                specialist who gets into the code, not a checklist handed over at
                the door.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <Card key={s.title}>
                  <CardContent className="flex gap-4 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary">
                      <s.icon
                        className="h-5 w-5 text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-medium text-foreground">{s.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {s.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Process */}
          <section aria-labelledby="process" className="space-y-6">
            <h2
              id="process"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              The engagement, step by step
            </h2>
            {/* Horizontal workflow (desktop) */}
            <div className="relative hidden lg:block">
              {/* connecting track + direction arrows (decorative) */}
              <span
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-8 h-0.5 bg-border"
              />
              {["20%", "40%", "60%", "80%"].map((left) => (
                <ChevronRight
                  key={left}
                  aria-hidden="true"
                  style={{ left }}
                  className="absolute top-8 h-4 w-4 -translate-x-1/2 -translate-y-1/2 text-accent/60"
                />
              ))}
              <ol className="grid grid-cols-5">
                {PROCESS.map((p) => (
                  <li
                    key={p.step}
                    className="flex flex-col items-center px-3 text-center"
                  >
                    <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-card text-accent shadow-soft">
                      <p.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent-text">
                      Step {p.step}
                    </span>
                    <h3 className="mt-1 font-medium text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Vertical timeline (mobile / tablet) */}
            <ol className="lg:hidden">
              {PROCESS.map((p, i) => (
                <li key={p.step} className="relative flex gap-4 pb-6 last:pb-0">
                  {i < PROCESS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-6 top-14 w-0.5 bg-border"
                    />
                  )}
                  <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-card text-accent">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="pt-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-accent-text">
                      Step {p.step}
                    </span>
                    <h3 className="font-medium text-foreground">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Why a11yman */}
          <section
            aria-labelledby="why-us"
            className="space-y-5 rounded-3xl border border-border bg-secondary/30 p-8 sm:p-10"
          >
            <div className="flex items-center gap-3">
              <Accessibility
                className="h-6 w-6 shrink-0 text-accent"
                aria-hidden="true"
              />
              <h2
                id="why-us"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Why work with a<span className="text-accent">11</span>yman
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              This whole site is the methodology, made public. The{" "}
              <Link
                href="/components"
                className="text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                component reference
              </Link>
              ,{" "}
              <Link
                href="/aria"
                className="text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                ARIA guidance
              </Link>
              , and{" "}
              <Link
                href="/how-to-test"
                className="text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                testing guides
              </Link>{" "}
              you see here are the same rigour we bring to your audit: ARIA,
              keyboard models, screen-reader behaviour, and WCAG mapping, applied
              to your real platform.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {[
                "IAAP Web Accessibility Specialist (WAS)",
                "JAWS & NVDA certified",
                "8+ years auditing and remediating web, mobile & documents",
                "Developer-minded: fixes you can ship, not just findings",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CircleCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq" className="space-y-6">
            <h2
              id="faq"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {FAQ.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-border bg-card"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-medium text-foreground [&::-webkit-details-marker]:hidden">
                    <span>{f.q}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Get in touch */}
          <section
            id="contact"
            aria-labelledby="sebi-contact"
            className="scroll-mt-24 space-y-8"
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-accent-text">
                Get in touch
              </span>
              <h2
                id="sebi-contact"
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Request your SEBI accessibility audit
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              {/* Left: talk to us */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold tracking-tight">
                    Talk to an accessibility expert
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    Whether you need to meet an immediate SEBI deadline or want
                    to proactively improve your digital inclusivity, an
                    IAAP-certified specialist is ready to help. Reach out for a
                    free initial consultation and audit scoping.
                  </p>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
                      <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Email
                      </p>
                      <a
                        href="mailto:hello@a11yman.com"
                        className="text-sm font-medium text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
                      >
                        hello@a11yman.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
                      <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Website
                      </p>
                      <a
                        href="https://www.a11yman.com"
                        className="text-sm font-medium text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
                      >
                        www.a11yman.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary">
                      <Linkedin
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        LinkedIn
                      </p>
                      <a
                        href="https://www.linkedin.com/in/barath-kumar-balasubramaniam/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
                      >
                        Barath Kumar Balasubramaniam
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-4">
                  <AlarmClock
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      SEBI deadline approaching?
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      If you have an upcoming compliance deadline under SEBI&apos;s
                      accessibility circulars, mention it in your message for an
                      expedited audit pathway, we can scope and begin within
                      days.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: the form */}
              <SebiContactForm />
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
