import Link from "next/link";
import { Clock } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { whatsIncludedCopy } from "@/lib/content/whats-included";

/**
 * The same-day rule, stated the same way everywhere it appears.
 *
 * One source (`whatsIncludedCopy`) so the contact page, the installation page,
 * the pricing page and `/aircond-price-included` cannot drift into three
 * different promises. The rule is a cut-off and a route, not a slogan: before
 * 12:00 inside KL, Selangor and Putrajaya, subject to a free slot, with the
 * exceptions named rather than hidden.
 */
export function SameDayBlock({ locale, className = "" }: { locale: Locale; className?: string }) {
  const c = whatsIncludedCopy[locale];

  return (
    <section className={`border-y border-border bg-brand-50/60 py-10 sm:py-12 ${className}`}>
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
            <Clock aria-hidden className="size-3.5" />
            {c.sameDayHeading}
          </p>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-700">{c.sameDayLead}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {c.sameDayPoints.map((point) => (
              <li
                key={point.slice(0, 32)}
                className="rounded-xl border border-border bg-white px-4 py-3 text-[12.5px] leading-relaxed text-ink-700"
              >
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] leading-relaxed text-ink-500">{c.sameDayExceptions}</p>
          <Link
            href={`${locale === "en" ? "" : `/${locale}`}/blog/aircond-service-same-day-kl`}
            className="mt-3 inline-flex text-[12.5px] font-semibold text-brand-800 hover:underline"
          >
            {locale === "zh"
              ? "看当天上门的完整规则 →"
              : locale === "ms"
                ? "Baca peraturan penuh hari sama →"
                : "Read how the same-day rule works →"}
          </Link>
        </div>
      </div>
    </section>
  );
}
