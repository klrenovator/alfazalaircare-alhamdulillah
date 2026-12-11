"use client";

import * as React from "react";
import { ArrowRight, Layers } from "lucide-react";
import { bulkPageCopy } from "@/lib/content/bulk-servicing";
import { bulkCapacities, type BulkServiceKey } from "@/lib/pricing/bulk";
import { cassetteBulkCapacities } from "@/lib/pricing/bulk-cassette";
import { mixedFleetQuote, mixedTierLabel } from "@/lib/pricing/mixed";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics";
import { readStoredConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";

/**
 * Mixed-fleet estimate: wall units and cassettes in the same job.
 *
 * The arithmetic lives in `lib/pricing/mixed.ts`, so this component only decides
 * what to show. Above 99 units it shows no figure at all — the same honesty rule
 * the single-type calculator follows, applied to the case where a building has
 * both kinds of unit.
 */

const unitWord: Record<Locale, string> = { en: "units", ms: "unit", zh: "台" };

function rm(amount: number): string {
  return `RM ${amount.toLocaleString("en-MY")}`;
}

function trackEvent(name: "bulk_calculator_to_form" | "bulk_calculator_capacity", data: Record<string, string | number>) {
  try {
    if (readStoredConsent() === "denied") return;
    track(name, data);
  } catch {
    // Analytics is optional; never let it break the calculator.
  }
}

function QuantityInput({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500"
      >
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        max={5000}
        step={1}
        value={Number.isFinite(value) ? value : ""}
        onChange={(event) => {
          const next = Number(event.target.value);
          onChange(Number.isFinite(next) ? Math.min(5000, Math.max(0, Math.round(next))) : 0);
        }}
        className="mt-2 h-12 w-full rounded-xl border border-ink-200 bg-white px-3.5 font-display text-lg font-bold text-ink-950 outline-none transition focus-visible:border-brand-500 focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}

function BandPicker({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
        {legend}
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={cn(
              "rounded-xl border px-2.5 py-2 text-[12px] font-semibold transition",
              value === option.id
                ? "border-brand-600 bg-brand-50 text-brand-800"
                : "border-border bg-white text-ink-600 hover:border-brand-300",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function MixedFleetCalculator({ locale }: { locale: Locale }) {
  const c = bulkPageCopy[locale].mixed;
  const [wallUnits, setWallUnits] = React.useState(20);
  const [wallCapacity, setWallCapacity] = React.useState("w15");
  const [cassetteUnits, setCassetteUnits] = React.useState(12);
  const [cassetteCapacity, setCassetteCapacity] = React.useState("c25");
  const [service, setService] = React.useState<BulkServiceKey>("servicing");

  const quote = mixedFleetQuote({
    lines: [
      { system: "wall", capacityId: wallCapacity, units: wallUnits },
      { system: "cassette", capacityId: cassetteCapacity, units: cassetteUnits },
    ],
    service,
  });

  return (
    <div
      className="overflow-hidden rounded-3xl border border-border bg-white shadow-soft"
      data-qa="mixed-calculator"
    >
      <div className="grid gap-0 lg:grid-cols-2">
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Layers aria-hidden className="size-4.5" />
            </span>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-ink-950">
              {c.title}
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <QuantityInput
              id="mixed-wall-units"
              label={`${c.wall} · ${c.units}`}
              value={wallUnits}
              onChange={setWallUnits}
            />
            <QuantityInput
              id="mixed-cassette-units"
              label={`${c.cassette} · ${c.units}`}
              value={cassetteUnits}
              onChange={setCassetteUnits}
            />
          </div>

          <div className="mt-4 grid gap-x-6 sm:grid-cols-2">
            <BandPicker
              legend={`${c.wall} · ${c.band}`}
              options={bulkCapacities}
              value={wallCapacity}
              onChange={(id) => {
                setWallCapacity(id);
                trackEvent("bulk_calculator_capacity", { capacity: id, mode: "mixed" });
              }}
            />
            <BandPicker
              legend={`${c.cassette} · ${c.band}`}
              options={cassetteBulkCapacities}
              value={cassetteCapacity}
              onChange={(id) => {
                setCassetteCapacity(id);
                trackEvent("bulk_calculator_capacity", { capacity: id, mode: "mixed" });
              }}
            />
          </div>

          <fieldset className="mt-5">
            <legend className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
              {bulkPageCopy[locale].calculatorService}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(
                [
                  { key: "servicing" as BulkServiceKey, label: bulkPageCopy[locale].calculatorNormal },
                  { key: "chemicalWash" as BulkServiceKey, label: bulkPageCopy[locale].calculatorWash },
                ] as const
              ).map((option) => (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={service === option.key}
                  onClick={() => setService(option.key)}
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
        </div>

        <div className="border-t border-border bg-ink-950 p-6 text-white sm:p-8 lg:border-l lg:border-t-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/50">
            {bulkPageCopy[locale].calculatorTier}
          </p>
          <p className="mt-1 font-display text-sm font-semibold text-brand-200">
            {mixedTierLabel(quote, unitWord[locale])}
          </p>

          {quote.quotationOnly ? (
            <div className="mt-5">
              <p className="font-display text-xl font-extrabold leading-tight">{c.quotationTitle}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/70">{c.quotationBody}</p>
            </div>
          ) : (
            <div className="mt-5">
              <dl className="space-y-2.5">
                {quote.lines.map((line) => (
                  <div
                    key={`${line.system}-${line.capacityLabel}`}
                    className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2.5"
                  >
                    <dt className="text-[13px] text-white/70">
                      {line.system === "cassette" ? c.cassette : c.wall} {line.capacityLabel}
                      <span className="text-white/40">
                        {" · "}
                        {rm(line.perUnit ?? 0)} × {line.units}
                      </span>
                    </dt>
                    <dd className="font-display text-sm font-bold text-white">
                      {rm(line.subtotal ?? 0)}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.12em] text-white/45">{c.total}</p>
                <p className="font-display text-2xl font-extrabold tracking-tight text-brand-200 sm:text-3xl">
                  {rm(quote.total ?? 0)}
                </p>
              </div>
            </div>
          )}

          <p className="mt-5 text-[12px] leading-relaxed text-white/55">{c.note}</p>

          <a
            href="#bulk-quote"
            onClick={() =>
              trackEvent("bulk_calculator_to_form", {
                units: quote.totalUnits,
                service,
                tier: quote.tier.id,
                mode: "mixed",
              })
            }
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-[13.5px] font-semibold text-ink-950 transition hover:bg-brand-50"
          >
            {c.cta}
            <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
