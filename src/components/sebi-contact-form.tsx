"use client";

import * as React from "react";
import { ArrowRight, CircleCheck } from "lucide-react";

/**
 * Accessible "Request a SEBI accessibility audit" lead form.
 *
 * Submits to FormSubmit.co (no backend / no API key): the first submission
 * triggers a one-time activation email to the recipient; after that, every
 * submission is delivered. Override the endpoint with NEXT_PUBLIC_CONTACT_ENDPOINT
 * (e.g. a Web3Forms / Formspree URL) if you move providers.
 *
 * Accessibility: real <label> per field, aria-required, inline errors tied via
 * aria-describedby + aria-invalid, a focus-managed error summary (role="alert"),
 * and a polite live region for the submit status.
 */
const ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
  "https://formsubmit.co/ajax/hello@a11yman.com";

const ENTITY_TYPES = [
  "Stock broker / trading app",
  "Mutual fund / AMC",
  "Registrar & transfer agent (RTA)",
  "Stock exchange",
  "Depository / depository participant",
  "Other SEBI-regulated entity",
];

const SERVICES = [
  "WCAG accessibility audit",
  "Audit + remediation support",
  "Mobile app accessibility audit",
  "Re-audit / conformance verification",
  "Not sure, I need guidance",
];

type Errors = Record<string, string>;

export function SebiContactForm() {
  const [values, setValues] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organisation: "",
    entityType: "",
    service: "",
    requirements: "",
    _honey: "", // honeypot: real users leave this empty
  });
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const summaryRef = React.useRef<HTMLDivElement>(null);

  function set(field: string, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!values.firstName.trim()) e.firstName = "Enter your first name.";
    if (!values.lastName.trim()) e.lastName = "Enter your last name.";
    if (!values.email.trim()) e.email = "Enter your work email.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email))
      e.email = "Enter a valid email address.";
    if (!values.organisation.trim())
      e.organisation = "Enter your organisation name.";
    if (!values.entityType) e.entityType = "Select your entity type.";
    if (!values.service) e.service = "Select a service.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (values._honey) return; // bot filled the honeypot
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: "New SEBI accessibility audit enquiry",
          _template: "table",
          _captcha: "false",
          _replyto: values.email,
          name: `${values.firstName} ${values.lastName}`,
          email: values.email,
          phone: values.phone || "Not provided",
          organisation: values.organisation,
          entity_type: values.entityType,
          service: values.service,
          requirements: values.requirements || "Not provided",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === true || data.success === "true")) {
        setStatus("success");
        const w = window as unknown as { gtag?: (...a: unknown[]) => void };
        w.gtag?.("event", "generate_lead", {
          event_category: "lead",
          page_path: "/sebi-accessibility",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-border bg-secondary/40 p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/15">
          <CircleCheck className="h-6 w-6 text-success" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight">
          Thanks, your request is in.
        </h3>
        <p
          className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground"
          role="status"
        >
          I&apos;ll get back to you within one business day to scope your audit.
          For anything urgent, email{" "}
          <a
            href="mailto:hello@a11yman.com"
            className="text-accent-text underline decoration-dotted underline-offset-2"
          >
            hello@a11yman.com
          </a>
          .
        </p>
      </div>
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="rounded-3xl border border-border bg-secondary/40 p-6 sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight">Send us a message</h3>
      <p className="mt-1 text-xs text-muted-foreground">
        Fields marked <span aria-hidden="true">*</span> are required.
      </p>

      {errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 p-4"
        >
          <p className="text-sm font-medium text-destructive-text">
            Please fix {errorEntries.length}{" "}
            {errorEntries.length === 1 ? "field" : "fields"}:
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <button
                  type="button"
                  onClick={() => document.getElementById(field)?.focus()}
                  className="text-left text-destructive-text underline decoration-dotted underline-offset-2 hover:decoration-solid"
                >
                  {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
        {/* Honeypot (hidden from everyone; traps bots) */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor="_honey">Leave this field empty</label>
          <input
            id="_honey"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values._honey}
            onChange={(e) => set("_honey", e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            id="firstName"
            label="First name"
            required
            value={values.firstName}
            error={errors.firstName}
            onChange={(v) => set("firstName", v)}
            autoComplete="given-name"
          />
          <Field
            id="lastName"
            label="Last name"
            required
            value={values.lastName}
            error={errors.lastName}
            onChange={(v) => set("lastName", v)}
            autoComplete="family-name"
          />
        </div>

        <Field
          id="email"
          label="Work email"
          type="email"
          required
          value={values.email}
          error={errors.email}
          onChange={(v) => set("email", v)}
          autoComplete="email"
          placeholder="you@yourcompany.com"
        />

        <Field
          id="phone"
          label="Phone number"
          type="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(v) => set("phone", v)}
          autoComplete="tel"
          placeholder="+91 …"
        />

        <Field
          id="organisation"
          label="Organisation name"
          required
          value={values.organisation}
          error={errors.organisation}
          onChange={(v) => set("organisation", v)}
          autoComplete="organization"
          placeholder="Your SEBI-registered entity"
        />

        <SelectField
          id="entityType"
          label="Entity type"
          required
          value={values.entityType}
          error={errors.entityType}
          onChange={(v) => set("entityType", v)}
          placeholder="Select your entity type"
          options={ENTITY_TYPES}
        />

        <SelectField
          id="service"
          label="Service interested in"
          required
          value={values.service}
          error={errors.service}
          onChange={(v) => set("service", v)}
          placeholder="Select a service"
          options={SERVICES}
        />

        <div className="space-y-1.5">
          <label htmlFor="requirements" className="block text-sm font-medium">
            Tell us about your requirements
          </label>
          <textarea
            id="requirements"
            rows={4}
            value={values.requirements}
            onChange={(e) => set("requirements", e.target.value)}
            placeholder="Describe your digital platforms (web, mobile), any known accessibility issues, and your SEBI compliance deadline…"
            className="w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm outline-none focus-visible:border-accent"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60"
        >
          {status === "submitting" ? (
            "Sending…"
          ) : (
            <>
              Request audit consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p role="status" aria-live="polite" className="text-center text-xs text-muted-foreground">
          {status === "error" ? (
            <span className="text-destructive-text">
              Something went wrong sending your message. Please email{" "}
              <a
                href="mailto:hello@a11yman.com"
                className="underline decoration-dotted underline-offset-2"
              >
                hello@a11yman.com
              </a>{" "}
              directly.
            </span>
          ) : (
            "We respond within 1 business day. Your information is kept confidential."
          )}
        </p>
      </form>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}{" "}
        {required && (
          <span className="text-destructive-text" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full rounded-xl border bg-card px-3 py-2.5 text-sm outline-none focus-visible:border-accent " +
          (error ? "border-destructive" : "border-border")
        }
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive-text">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  error,
  required,
  placeholder,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  placeholder: string;
  options: string[];
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}{" "}
        {required && (
          <span className="text-destructive-text" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={
          "w-full rounded-xl border bg-card px-3 py-2.5 text-sm outline-none focus-visible:border-accent " +
          (error ? "border-destructive" : "border-border") +
          (value ? " text-foreground" : " text-muted-foreground")
        }
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-foreground">
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive-text">
          {error}
        </p>
      )}
    </div>
  );
}
