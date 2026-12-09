"use client";

import * as React from "react";
import { BulkPricingCalculator } from "@/components/bulk/bulk-pricing-calculator";
import type { BulkServiceKey } from "@/lib/pricing/bulk";
import type { Locale } from "@/lib/i18n/config";

/**
 * Calculator for the service-specific bulk pages.
 *
 * Those pages price one service across both equipment systems, so the visitor
 * needs a system switch. Switching remounts the calculator so the capacity
 * selection resets to a band that exists in the newly selected ladder.
 */
const labels: Record<
  Locale,
  { legend: string; wall: string; cassette: string }
> = {
  en: {
    legend: "Equipment",
    wall: "Wall-mounted",
    cassette: "Ceiling cassette",
  },
  ms: {
    legend: "Peralatan",
    wall: "Unit dinding",
    cassette: "Cassette siling",
  },
  zh: { legend: "机型", wall: "壁挂机", cassette: "天花卡式机" },
};

export function BulkServiceCalculator({
  locale,
  service,
  title,
}: {
  locale: Locale;
  service: BulkServiceKey;
  title?: string;
}) {
  const [system, setSystem] = React.useState<"wall" | "cassette">("wall");
  const l = labels[locale];

  return (
    <div>
      <fieldset className="mb-4">
        <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
          {l.legend}
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(["wall", "cassette"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={system === option}
              onClick={() => setSystem(option)}
              className={
                system === option
                  ? "rounded-xl border border-brand-600 bg-brand-50 px-4 py-2 text-[12.5px] font-semibold text-brand-800"
                  : "rounded-xl border border-border bg-white px-4 py-2 text-[12.5px] font-semibold text-ink-600 transition hover:border-brand-300"
              }
            >
              {l[option]}
            </button>
          ))}
        </div>
      </fieldset>
      <BulkPricingCalculator
        title={title}
        key={system}
        locale={locale}
        system={system}
        fixedService={service}
      />
    </div>
  );
}
