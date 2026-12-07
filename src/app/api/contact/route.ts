import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Server-side contact endpoint for the SEBI lead form. The browser posts here
 * (same origin, so no CORS), and this route forwards the message to the email
 * provider server-to-server (also no CORS). This avoids the "Failed to fetch"
 * CORS error you get calling a third-party form service directly from the page.
 *
 * Provider:
 * - If WEB3FORMS_ACCESS_KEY is set, it uses Web3Forms (most reliable).
 * - Otherwise it falls back to FormSubmit (no key; the first message triggers a
 *   one-time activation email to the recipient, then all messages deliver).
 * Recipient defaults to hello@a11yman.com, overridable via CONTACT_RECIPIENT.
 */
const RECIPIENT = process.env.CONTACT_RECIPIENT || "hello@a11yman.com";
const WEB3FORMS_KEY = process.env.WEB3FORMS_ACCESS_KEY;
const SUBJECT = "New SEBI accessibility audit enquiry";

export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Bad request" }, { status: 400 });
  }

  // Honeypot: a filled hidden field means a bot. Pretend success, send nothing.
  if (data._honey) return NextResponse.json({ success: true });

  const fields = {
    name: (data.name || "").trim(),
    email: (data.email || "").trim(),
    phone: data.phone?.trim() || "Not provided",
    organisation: (data.organisation || "").trim(),
    entity_type: data.entity_type || "",
    service: data.service || "",
    requirements: data.requirements?.trim() || "Not provided",
  };

  if (!fields.name || !fields.email || !fields.organisation) {
    return NextResponse.json(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    );
  }

  try {
    if (WEB3FORMS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: SUBJECT,
          from_name: fields.name,
          replyto: fields.email,
          ...fields,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) return NextResponse.json({ success: true });
      return NextResponse.json({ success: false, detail: body }, { status: 502 });
    }

    // FormSubmit fallback (no API key required).
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: SUBJECT,
          _template: "table",
          _captcha: "false",
          _replyto: fields.email,
          ...fields,
        }),
      }
    );
    const body = await res.json().catch(() => ({}));
    const ok = res.ok && (body.success === true || body.success === "true");
    if (ok) return NextResponse.json({ success: true });
    // Surface FormSubmit's message (e.g. a pending-activation notice) for logs.
    return NextResponse.json({ success: false, detail: body }, { status: 502 });
  } catch (e) {
    return NextResponse.json(
      { success: false, error: e instanceof Error ? e.message : "Send failed" },
      { status: 502 }
    );
  }
}
