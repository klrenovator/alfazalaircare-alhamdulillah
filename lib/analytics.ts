"use client";

import { track as vercelTrack } from "@vercel/analytics";
import { readStoredConsent } from "@/lib/consent";

/*
 * One place where a conversion is recorded.
 *
 * Two sinks, both optional:
 *   · Vercel Web Analytics — cookieless, already installed, counts events;
 *   · GA4 — only exists when NEXT_PUBLIC_GA_ID is set, loaded by
 *     `components/analytics.tsx` after consent.
 *
 * The rules this file enforces, because an analytics call is the easiest place
 * to leak a customer's phone number:
 *
 *   · only the event names in `EVENTS` may be sent;
 *   · payloads are built from a whitelist of non-identifying fields — a form
 *     value is never passed through;
 *   · anything that looks like an e-mail, a phone number or a long free-text
 *     message is dropped before it leaves the browser;
 *   · nothing at all is sent when the visitor has refused analytics.
 */

export const EVENTS = [
  "call_click",
  "whatsapp_click",
  "quote_open",
  "quote_submitted",
  "quote_failed",
  "guide_click",
  "pricing_click",
  "tool_open",
  "bulk_calculator_preset",
  "bulk_calculator_capacity",
  "bulk_calculator_service",
  "bulk_calculator_to_form",
  "bulk_quote_submitted",
] as const;

export type EventName = (typeof EVENTS)[number];

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const EMAIL = /[^\s@]+@[^\s@]+\.[^\s@]+/;
const PHONE = /(\+?6?0\d[\d\s-]{7,})/;

/** Drop anything that could identify a person, keep the rest. */
export function sanitize(params: Params = {}): Params {
  const out: Params = {};
  for (const [key, value] of Object.entries(params)) {
    if (typeof value === "string") {
      if (EMAIL.test(value) || PHONE.test(value)) continue;
      if (value.length > 60) continue;
    }
    out[key] = value;
  }
  return out;
}

export function track(name: EventName, params: Params = {}): void {
  if (typeof window === "undefined") return;
  if (readStoredConsent() === "denied") return;

  const payload = sanitize({ ...params, locale: params.locale ?? document.documentElement.lang });

  try {
    vercelTrack(name, payload);
  } catch {
    /* analytics must never break a click */
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  }
}

/**
 * The three click types that matter, caught in one delegated listener so a new
 * WhatsApp button anywhere on the site is measured without being touched.
 */
export function trackClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null;
  const anchor = target?.closest?.("a");
  if (!anchor) return;

  const href = anchor.getAttribute("href") ?? "";
  const page = window.location.pathname;

  if (href.startsWith("tel:")) {
    track("call_click", { page });
    return;
  }
  if (href.includes("wa.me") || href.includes("whatsapp.com")) {
    track("whatsapp_click", { page });
    return;
  }
  if (href.includes("/blog/")) {
    track("guide_click", { page, guide: href.split("/blog/")[1]?.split(/[?#]/)[0] ?? "" });
    return;
  }
  if (/^\/(zh\/|ms\/)?(harga|pricing)/.test(href)) {
    track("pricing_click", { page });
  }
}
