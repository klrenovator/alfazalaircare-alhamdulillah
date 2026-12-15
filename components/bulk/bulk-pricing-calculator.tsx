"use client";

import * as React from "react";
import { ArrowRight, Calculator } from "lucide-react";
import { bulkPageCopy } from "@/lib/content/bulk-servicing";
import {
  bulkCapacities,
  quoteForUnits,
  type BulkCapacityId,
  type BulkServiceKey,
} from "@/lib/pricing/bulk";
import {
  cassetteBulkCapacities,
  cassetteQuoteForUnits,
  type CassetteCapacityId,
} from "@/lib/pricing/bulk-cassette";
import type { Locale } from "@/lib/i18n/config";
import { track, type EventName } from "@/lib/analytics";
import { readStoredConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";

/**
 * Bulk servicing estimate.
 *
 * Deliberately arithmetic only: it reads the same tier data the page and the
 * quotation desk read, so a visitor can never be shown a number the team would
 * not honour. Above 99 units it stops inventing figures and asks for a site
 * check instead, which is the honest answer.
 */

const unitWord: Record<Locale, string> = { en: "units", ms: "unit", zh: "台" };

function rm(amount: number): string {
  return `RM ${amount.toLocaleString("en-MY")}`;
}

function trackEvent(name: EventName, data: Record<string, string | number>) {
  try {
    if (readStoredConsent() === "denied") return;
    track(name, data);
  } catch {
    // Analytics is optional; never let it break the calculator.
  }
}

/** Cassette ladder note — the wall note names wall bands, so it cannot be reused. */
export const cassetteNote: Record<Locale, string> = {
  en: "Cassette bands: 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 and 5.0–6.0 HP. Per unit, one visit; the cassette ladder is never blended with the wall ladder.",
  ms: "Kelas cassette: 1.0–1.5, 2.0–2.5, 3.0–3.5, 4.0–4.5 dan 5.0–6.0 HP. Seunit, satu lawatan; tangga cassette tidak pernah dicampur dengan tangga unit dinding.",
  zh: "卡式机匹数段：1.0–1.5、2.0–2.5、3.0–3.5、4.0–4.5、5.0–6.0 HP。每台、每次上门；卡式机阶梯绝不与壁挂机混算。",
};

export function BulkPricingCalculator({
  locale,
  system = "wall",
  fixedService,
  title,
  note,
}: {
  locale: Locale;
  /** Cassette uses its own ladder and its own five capacity bands. */
  system?: "wall" | "cassette";
  /** Locks the calculator to one service on the service-specific bulk pages. */
  fixedService?: BulkServiceKey;
  /** Heading override — a wash-only page should not say "servicing estimate". */
  title?: string;
  /** Note override — the wall note is wrong once the calculator can switch systems. */
  note?: string;
}) {
  const c = bulkPageCopy[locale];
  const isCassette = system === "cassette";
  const capacities: { id: string; label: string }[] = isCassette
    ? cassetteBulkCapacities
    : bulkCapacities;
  const [units, setUnits] = React.useState(30);
  const [service, setService] = React.useState<BulkServiceKey>(
    fixedService ?? "servicing",
  );
  const [capacity, setCapacity] = React.useState<string>(
    isCassette ? "c15" : "w15",
  );

  const quote = isCassette
    ? cassetteQuoteForUnits(units, service, capacity as CassetteCapacityId)
    : quoteForUnits(units, service, capacity as BulkCapacityId);
  const tierLabel =
    quote.tier.max === null
      ? `${quote.tier.min}+ ${unitWord[locale]}`
      : `${quote.tier.min}–${quote.tier.max} ${unitWord[locale]}`;
  const isQuotation = quote.perUnit === null;

  const presets = [20, 50, 100, 200];

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft">
      <div className="grid gap-0 lg:grid-cols-2">
        {/* Inputs */}
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Calculator aria-hidden className="size-4.5" />
            </span>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-ink-950">
              {title ?? c.calculatorTitle}
            </h3>
          </div>

          <label
            htmlFor="bulk-units"
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500"
          >
            {c.calculatorUnits}
          </label>
          <input
            id="bulk-units"
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            step={1}
            value={Number.isFinite(units) ? units : ""}
            onChange={(event) => {
              const next = Number(event.target.value);
              setUnits(
                Number.isFinite(next)
                  ? Math.min(5000, Math.max(1, Math.round(next)))
                  : 1,
              );
            }}
            className="mt-2 h-12 w-full rounded-xl border border-ink-200 bg-white px-3.5 font-display text-lg font-bold text-ink-950 outline-none transition focus-visible:border-brand-500 focus-visible:ring-2 focus-visible:ring-ring"
          />

          <div className="mt-2.5 flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setUnits(preset);
                  trackEvent("bulk_calculator_preset", { units: preset });
                }}
                className={cn(
                  "rounded-full border px-3 py-1 text-[12px] font-semibold transition",
                  units === preset
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-border bg-white text-ink-600 hover:border-brand-400 hover:text-brand-700",
                )}
              >
                {preset}
              </button>
            ))}
          </div>

          <fieldset className="mt-6">
            <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              {c.calculatorCapacity}
            </legend>
            <div
              className={cn(
                "mt-2 grid gap-2",
                isCassette ? "grid-cols-2" : "grid-cols-3",
              )}
            >
              {capacities.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={capacity === option.id}
                  onClick={() => {
                    setCapacity(option.id);
                    trackEvent("bulk_calculator_capacity", {
                      capacity: option.id,
                    });
                  }}
                  className={cn(
                    "rounded-xl border px-2 py-2.5 text-[12px] font-semibold transition",
                    capacity === option.id
                      ? "border-brand-600 bg-brand-50 text-brand-800"
                      : "border-border bg-white text-ink-600 hover:border-brand-300",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          {fixedService ? null : (
            <fieldset className="mt-5">
              <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                {c.calculatorService}
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    {
                      key: "servicing" as BulkServiceKey,
                      label: c.calculatorNormal,
                    },
                    {
                      key: "chemicalWash" as BulkServiceKey,
                      label: c.calculatorWash,
                    },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={service === option.key}
                    onClick={() => {
                      setService(option.key);
                      trackEvent("bulk_calculator_service", {
                        service: option.key,
                      });
                    }}
                    className={cn(
                      "rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition",
                      service === option.key
                        ? "border-brand-600 bg-brand-50 text-brand-800"
                        : "border-border bg-white text-ink-600 hover:border-brand-300",
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
        </div>

        {/* Result */}
        <div className="border-t border-border bg-ink-950 p-6 text-white sm:p-8 lg:border-l lg:border-t-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
            {c.calculatorTier}
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-brand-200">
            {tierLabel} · {quote.capacity.label}
          </p>

          {isQuotation ? (
            <div className="mt-5">
              <p className="font-display text-xl font-extrabold leading-tight">
                {c.calculatorCustomTitle}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">
                {c.calculatorCustomBody}
              </p>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">
                  {c.calculatorPerUnit}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {rm(quote.perUnit!)}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">
                  {c.calculatorTotal}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-brand-200 sm:text-3xl">
                  {rm(quote.total!)}
                </p>
              </div>
            </div>
          )}

          <p className="mt-5 text-[12px] leading-relaxed text-white/55">
            {note ?? (isCassette ? cassetteNote[locale] : c.calculatorNote)}
          </p>

          <a
            href="#bulk-quote"
            onClick={() =>
              trackEvent("bulk_calculator_to_form", {
                units: quote.units,
                service,
                capacity,
                tier: quote.tier.id,
              })
            }
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-ink-950 transition hover:bg-brand-50"
          >
            {c.calculatorCta}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
