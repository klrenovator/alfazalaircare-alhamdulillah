import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/quote-schema";
import type { QuoteApiResponse } from "@/lib/quote-options";
import { publishedPhone, siteConfig } from "@/lib/site";

/**
 * Quote request endpoint.
 *
 * Behaviour
 *  • Validates with the same zod schema used by the form.
 *  • Honeypot + simple per-IP throttling to keep spam bots out.
 *  • If RESEND_API_KEY + QUOTE_NOTIFY_EMAIL are configured, e-mails the lead.
 *    Otherwise the lead is logged and the customer is offered a one-tap
 *    WhatsApp hand-off so no enquiry is ever lost.
 *
 * Runs on the Node.js runtime (default) so it also works on self-hosted
 * deployments, not only on Vercel.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;

// Best-effort in-memory throttle. Serverless instances are ephemeral, so this
// is a speed bump rather than a hard guarantee — the honeypot does the heavy
// lifting against naive bots.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);

  if (hits.size > 5_000) hits.clear();
  return timestamps.length > MAX_REQUESTS;
}

/** Visitor-facing fallback for fields that were missing or of the wrong type. */
function genericFieldMessage(field: string): string {
  switch (field) {
    case "name":
      return "Please enter your name.";
    case "phone":
      return "Enter a valid phone number, e.g. 012-345 6789.";
    case "email":
      return "Enter a valid e-mail address.";
    case "service":
      return "Please choose the service you need.";
    case "propertyType":
      return "Please choose a property type.";
    case "area":
      return "Please tell us your area.";
    case "consent":
      return "Please accept the privacy notice to continue.";
    default:
      return "Please check this field.";
  }
}

function buildReference(): string {
  const date = new Date();
  const stamp = [
    date.getFullYear().toString().slice(-2),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AFC-${stamp}-${random}`;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json<QuoteApiResponse>(
      {
        ok: false,
        message:
          "Too many requests from your connection. Please wait a few minutes or WhatsApp us directly.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<QuoteApiResponse>(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot check first: silently accept bot submissions so they do not retry.
  if (isHoneypotTripped(body)) {
    return NextResponse.json<QuoteApiResponse>({
      ok: true,
      message: "Thank you — your request has been received.",
    });
  }

  const parsed = quoteSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        // zod's built-in type errors are developer-facing ("Invalid input:
        // expected string, received undefined"); never show those to a visitor.
        fieldErrors[key] = issue.message.startsWith("Invalid input")
          ? genericFieldMessage(key)
          : issue.message;
      }
    }
    return NextResponse.json<QuoteApiResponse>(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  const reference = buildReference();
  // The human-readable label is resolved on the client in the visitor's
  // language; the server stores the stable machine value.
  const serviceLabel = data.service;

  const lead = {
    reference,
    receivedAt: new Date().toISOString(),
    name: data.name,
    phone: data.phone,
    email: data.email || null,
    service: serviceLabel,
    propertyType: data.propertyType,
    area: data.area,
    message: data.message || null,
    source: "website-quote-form",
    ip,
  };

  // Always keep a server-side record. Vercel captures this in the function logs.
  console.info("[quote] new lead", JSON.stringify(lead));

  const emailed = await sendNotification({
    reference,
    name: data.name,
    phone: data.phone,
    email: data.email || "",
    service: serviceLabel,
    propertyType: data.propertyType === "commercial" ? "Commercial" : "Residential",
    area: data.area,
    message: data.message || "",
  });

  return NextResponse.json<QuoteApiResponse>({
    ok: true,
    reference,
    emailed,
    /**
     * The fallback sentence is conditional on there being a WhatsApp number to
     * hand off to. While `siteConfig.phone` is still the placeholder, both
     * forms hide that button — promising it here would describe a button the
     * visitor cannot see.
     */
    message: emailed
      ? `Thanks ${data.name.split(" ")[0]}! Your request (${reference}) is with our team — we'll reply during working hours (Mon–Sat 9am–7pm).`
      : publishedPhone
        ? `Thanks ${data.name.split(" ")[0]}! Your request is logged as ${reference}. For the fastest reply, tap "Continue on WhatsApp" — your details are pre-filled.`
        : `Thanks ${data.name.split(" ")[0]}! Your request is logged as ${reference}. We'll reply during working hours (Mon–Sat 9am–7pm).`,
  });
}

function isHoneypotTripped(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const value = (body as Record<string, unknown>).website;
  return typeof value === "string" && value.trim().length > 0;
}

interface NotificationPayload {
  reference: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  area: string;
  message: string;
}

async function sendNotification(payload: NotificationPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_NOTIFY_EMAIL;
  if (!apiKey || !to) return false;

  const from = process.env.QUOTE_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.55;color:#050f2b;max-width:560px">
      <h2 style="margin:0 0 4px;font-size:18px">New quotation request</h2>
      <p style="margin:0 0 16px;color:#607693;font-size:13px">Reference ${payload.reference} · ${new Date().toLocaleString(
        "en-MY",
        { timeZone: "Asia/Kuala_Lumpur" },
      )}</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${tableRow("Name", payload.name)}
        ${tableRow("Phone", payload.phone)}
        ${payload.email ? tableRow("E-mail", payload.email) : ""}
        ${tableRow("Service", payload.service)}
        ${tableRow("Property", payload.propertyType)}
        ${tableRow("Area", payload.area)}
        ${payload.message ? tableRow("Details", payload.message) : ""}
      </table>
      <p style="margin-top:20px;font-size:13px">
        Reply on WhatsApp: <a href="https://wa.me/${normalise(payload.phone)}" style="color:#0776cc">wa.me/${normalise(payload.phone)}</a>
      </p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      // Never let the notification hang the customer's request.
      signal: AbortSignal.timeout(5_000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email || undefined,
        subject: `[Quote ${payload.reference}] ${payload.name} · ${payload.area} · ${payload.service}`,
        html,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("[quote] e-mail delivery failed", response.status, detail);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[quote] e-mail delivery error", error);
    return false;
  }
}

function tableRow(label: string, value: string) {
  return `<tr>
    <td style="padding:7px 12px 7px 0;color:#607693;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
    <td style="padding:7px 0;font-weight:600;vertical-align:top">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
  </tr>`;
}

function normalise(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("60")) return digits;
  if (digits.startsWith("0")) return `6${digits}`;
  return digits;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
