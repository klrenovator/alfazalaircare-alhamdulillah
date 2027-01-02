"use client";

import * as React from "react";
import Link from "next/link";
import { BarChart3, Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ANALYTICS_SETTINGS_EVENT,
  readStoredConsent,
  storeConsent,
} from "@/lib/consent";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

/**
 * Small, non-blocking consent strip for cookieless analytics.
 *
 * Implied consent: measurement runs unless the visitor presses Decline, and
 * Decline stops both layers — the cookieless counters and Google Analytics —
 * and deletes Google's cookies. The strip is a notice with a real opt-out, not a
 * wall. `openAnalyticsSettings()` from the footer re-opens it.
 */
export function ConsentBanner({ locale }: { locale: Locale }) {
  const [open, setOpen] = React.useState(false);
  const t = dictionaries[locale];

  React.useEffect(() => {
    const show = () => setOpen(true);

    if (!readStoredConsent()) {
      const timer = window.setTimeout(show, 1600);
      window.addEventListener(ANALYTICS_SETTINGS_EVENT, show);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener(ANALYTICS_SETTINGS_EVENT, show);
      };
    }

    window.addEventListener(ANALYTICS_SETTINGS_EVENT, show);
    return () => window.removeEventListener(ANALYTICS_SETTINGS_EVENT, show);
  }, []);

  const choose = (consent: "granted" | "denied") => {
    storeConsent(consent);
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label={t.consent.title}
      className="fixed inset-x-3 bottom-20 z-50 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-sm"
    >
      <div className="animate-in rounded-2xl border border-border bg-white/95 p-4 shadow-lift backdrop-blur-md">
        <div className="flex items-start gap-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <BarChart3 aria-hidden className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-[13.5px] font-bold text-ink-950">
              {t.consent.title}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-600">
              {t.consent.body}{" "}
              <Link
                href={href(locale, "privacy")}
                className="font-semibold text-brand-700 underline-offset-2 hover:underline"
              >
                {t.footer.privacy}
              </Link>
              .
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" variant="brand" onClick={() => choose("granted")}>
                <Cookie aria-hidden />
                {t.consent.accept}
              </Button>
              <Button size="sm" variant="outline" onClick={() => choose("denied")}>
                <X aria-hidden />
                {t.consent.reject}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
