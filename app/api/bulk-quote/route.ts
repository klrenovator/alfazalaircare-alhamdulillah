import { NextResponse } from "next/server";
import { bulkQuoteSchema } from "@/lib/bulk-quote-schema";
import type { BulkQuoteApiResponse } from "@/lib/bulk-quote-options";
import { publishedPhone, siteConfig } from "@/lib/site";

/**
 * Bulk quotation endpoint.
 *
 * Same shape as `/api/quote`: zod validation shared with the form, honeypot,
 * a best-effort per-IP throttle, a server-side log line, and an e-mail when the
 * deployment has RESEND_API_KEY + QUOTE_NOTIFY_EMAIL configured. Without those
 * variables the lead is still captured in the function logs and the visitor is
 * offered a WhatsApp hand-off, so an enquiry is never silently dropped.
 *
 * The bulk path is separate from the single-unit one because the payload is
 * different (company, unit band, property type, phasing) and because a large
 * request deserves its own log line to search for.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  if (hits.size > 5_000) hits.clear();
  return timestamps.length > MAX_REQUESTS;
}

function genericFieldMessage(field: string): string {
  switch (field) {
    case "name":
      return "Please enter your name.";
    case "company":
      return "Please enter the company or organisation.";
    case "phone":
      return "Enter a valid phone number, e.g. 012-345 6789.";
    case "whatsapp":
      return "Enter a valid WhatsApp number.";
    case "email":
      return "Enter a valid e-mail address.";
    case "location":
      return "Please tell us where the project is.";
    case "propertyType":
      return "Please choose a property type.";
    case "units":
      return "Please choose how many units are involved.";
    case "serviceType":
      return "Please choose the service you need.";
    case "acType":
      return "Please choose the aircond type.";
    case "frequency":
      return "Please choose one-time or recurring.";
    case "consent":
      return "Please accept the privacy notice to continue.";
    default:
      return "Please check this field.";
  }
}

function buildReference(): string {
  // BU- prefix so a bulk lead is identifiable at a glance in the inbox.
  const date = new Date();
  const stamp = [
    date.getFullYear().toString().slice(-2),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BULK-${stamp}-${random}`;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json<BulkQuoteApiResponse>(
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
    return NextResponse.json<BulkQuoteApiResponse>(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot first: accept silently so the bot does not retry.
  if (isHoneypotTripped(body)) {
    return NextResponse.json<BulkQuoteApiResponse>({
      ok: true,
      message: "Thank you — your request has been received.",
    });
  }

  const parsed = bulkQuoteSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message.startsWith("Invalid input")
          ? genericFieldMessage(key)
          : issue.message;
      }
    }
    return NextResponse.json<BulkQuoteApiResponse>(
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

  const lead = {
    reference,
    receivedAt: new Date().toISOString(),
    name: data.name,
    company: data.company,
    phone: data.phone,
    whatsapp: data.whatsapp || null,
    email: data.email || null,
    location: data.location,
    propertyType: data.propertyType,
    units: data.units,
    serviceType: data.serviceType,
    acType: data.acType,
    hp: data.hp || null,
    preferredDate: data.date || null,
    frequency: data.frequency,
    details: data.details || null,
    source: "bulk-servicing-page",
    ip,
  };

  console.info("[bulk-quote] new lead", JSON.stringify(lead));

  const emailed = await sendNotification(lead);

  return NextResponse.json<BulkQuoteApiResponse>({
    ok: true,
    reference,
    emailed,
    message: emailed
      ? `Thanks ${data.name.split(" ")[0]}! Your bulk request (${reference}) is with our team — we reply during working hours (Mon–Sat 9am–7pm) with a written quotation.`
      : publishedPhone
        ? `Thanks ${data.name.split(" ")[0]}! Your request is logged as ${reference}. For the fastest reply, tap "Continue on WhatsApp" — your details are pre-filled.`
        : `Thanks ${data.name.split(" ")[0]}! Your request is logged as ${reference}. We reply during working hours (Mon–Sat 9am–7pm) with a written quotation.`,
  });
}

function isHoneypotTripped(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const value = (body as Record<string, unknown>).website;
  return typeof value === "string" && value.trim().length > 0;
}

interface BulkLead {
  reference: string;
  name: string;
  company: string;
  phone: string;
  whatsapp: string | null;
  email: string | null;
  location: string;
  propertyType: string;
  units: string;
  serviceType: string;
  acType: string;
  hp: string | null;
  preferredDate: string | null;
  frequency: string;
  details: string | null;
}

async function sendNotification(lead: BulkLead): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_NOTIFY_EMAIL;
  if (!apiKey || !to) return false;

  const from = process.env.QUOTE_FROM_EMAIL || `${siteConfig.name} <onboarding@resend.dev>`;

  const rows: [string, string][] = [
    ["Reference", lead.reference],
    ["Name", lead.name],
    ["Company", lead.company],
    ["Phone", lead.phone],
    ["WhatsApp", lead.whatsapp ?? "—"],
    ["Email", lead.email ?? "—"],
    ["Location", lead.location],
    ["Property type", lead.propertyType],
    ["Units", lead.units],
    ["Service", lead.serviceType],
    ["Aircond type", lead.acType],
    ["HP", lead.hp ?? "—"],
    ["Preferred date", lead.preferredDate ?? "—"],
    ["Frequency", lead.frequency],
    ["Details", lead.details ?? "—"],
  ];

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.55;color:#050f2b;max-width:600px">
      <h2 style="margin:0 0 4px;font-size:18px">New bulk servicing request</h2>
      <p style="margin:0 0 16px;color:#475467">A quotation request for 20+ units arrived from ${siteConfig.name}.</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:6px 8px;background:#f4f6fb;font-weight:600;width:150px">${label}</td><td style="padding:6px 8px">${String(
                value,
              )
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")}</td></tr>`,
          )
          .join("")}
      </table>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email || undefined,
        subject: `Bulk quotation request — ${lead.company} (${lead.units} units)`,
        html,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
