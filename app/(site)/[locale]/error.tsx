"use client";

import { useParams } from "next/navigation";
import { ErrorPage } from "@/components/pages/error-page";
import type { Locale } from "@/lib/i18n/config";

/**
 * Error boundary for everything under `/[locale]`.
 *
 * The page-level 404 has its own component; this is the page that appears when
 * a server component throws instead — a bad CMS value, a price row the parser
 * cannot read, a render that assumes data it did not get. The header and footer
 * from the layout stay in place, so the visitor keeps a way out.
 */
export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const raw = params?.locale;
  const locale: Locale = raw === "ms" || raw === "zh" ? raw : "en";
  return <ErrorPage locale={locale} digest={error.digest} reset={reset} />;
}
