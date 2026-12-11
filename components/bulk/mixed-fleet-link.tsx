import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mixedFleetLinkCopy } from "@/lib/content/bulk-servicing";
import { href } from "@/lib/i18n/routes";
import type { Locale } from "@/lib/i18n/config";

/**
 * The pointer from a single-system bulk page to the mixed-fleet calculator.
 *
 * Wall and cassette pages each price one ladder, and the wash/routine pages each
 * price one service — all four leave the same question unanswered: what if the
 * building has both kinds of unit? This is the one line that answers it, on the
 * page where the question gets asked.
 */
export function MixedFleetLink({ locale, className }: { locale: Locale; className?: string }) {
  const c = mixedFleetLinkCopy[locale];

  return (
    <div
      className={[
        "flex flex-col gap-1.5 rounded-2xl border border-border bg-muted/40 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="text-[12.5px] leading-relaxed text-ink-600">{c.line}</p>
      <Link
        href={`${href(locale, "bulkServicing")}#mixed-fleet`}
        className="inline-flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold text-brand-700 underline-offset-2 hover:underline"
      >
        {c.cta}
        <ArrowRight aria-hidden className="size-3.5" />
      </Link>
    </div>
  );
}
