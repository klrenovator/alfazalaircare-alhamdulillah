import { bulkPageCopy } from "@/lib/content/bulk-servicing";
import { mixedFleetQuote, mixedTierLabel } from "@/lib/pricing/mixed";
import type { Locale } from "@/lib/i18n/config";

/**
 * The two worked examples that sit under the mixed-fleet calculator.
 *
 * Rendered on the server from the same function the calculator uses, so the
 * numbers a visitor reads are the numbers the desk would quote — and
 * `.qa/mixed-pricing.mjs` can recompute them from the JSON ladders and fail the
 * build if they ever disagree.
 *
 * The second example deliberately crosses 100 units: it proves on the page that
 * we stop publishing a total at that size rather than inventing one.
 */
const BELOW_100 = mixedFleetQuote({
  lines: [
    { system: "wall", capacityId: "w15", units: 20 },
    { system: "cassette", capacityId: "c25", units: 12 },
    { system: "cassette", capacityId: "c46", units: 8 },
  ],
  service: "servicing",
});

const ABOVE_100 = mixedFleetQuote({
  lines: [
    { system: "wall", capacityId: "w15", units: 60 },
    { system: "cassette", capacityId: "c25", units: 60 },
  ],
  service: "servicing",
});

const rm = (amount: number) => `RM ${amount.toLocaleString("en-MY")}`;

export function MixedFleetExample({ locale }: { locale: Locale }) {
  const c = bulkPageCopy[locale].mixed;

  return (
    <div className="mt-6 grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
          {mixedTierLabel(BELOW_100, c.units.toLowerCase())} · {BELOW_100.totalUnits}{" "}
          {c.units.toLowerCase()}
        </p>
        <table className="mt-4 w-full text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] uppercase tracking-[0.1em] text-ink-500">
              <th scope="col" className="pb-2 font-bold">
                {c.line}
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                {c.units}
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                {c.perUnit}
              </th>
              <th scope="col" className="pb-2 text-right font-bold">
                {c.lineTotal}
              </th>
            </tr>
          </thead>
          <tbody>
            {BELOW_100.lines.map((line) => (
              <tr
                key={`${line.system}-${line.capacityLabel}`}
                className="border-b border-border/60"
                data-qa="mixed-line"
                data-system={line.system}
                data-capacity={line.capacityLabel}
                data-units={line.units}
                data-per-unit={line.perUnit ?? ""}
                data-subtotal={line.subtotal ?? ""}
              >
                <th scope="row" className="py-2 font-semibold text-ink-800">
                  {line.system === "cassette" ? c.cassette : c.wall} {line.capacityLabel}
                </th>
                <td className="py-2 text-right text-ink-600">{line.units}</td>
                <td className="py-2 text-right text-ink-600">{rm(line.perUnit ?? 0)}</td>
                <td className="py-2 text-right font-semibold text-ink-950">
                  {rm(line.subtotal ?? 0)}
                </td>
              </tr>
            ))}
            <tr data-qa="mixed-total" data-total={BELOW_100.total ?? ""}>
              <th scope="row" className="pt-3 font-display text-[13.5px] font-extrabold text-ink-950">
                {c.total}
              </th>
              <td className="pt-3 text-right text-ink-600">{BELOW_100.totalUnits}</td>
              <td />
              <td className="pt-3 text-right font-display text-base font-extrabold text-brand-800">
                {rm(BELOW_100.total ?? 0)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        className="rounded-2xl border border-brand-200 bg-brand-50/50 p-5 sm:p-6"
        data-qa="mixed-quotation"
        data-units={ABOVE_100.totalUnits}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-800">
          {mixedTierLabel(ABOVE_100, c.units.toLowerCase())} · {ABOVE_100.totalUnits}{" "}
          {c.units.toLowerCase()}
        </p>
        <p className="mt-3 font-display text-[15px] font-extrabold text-ink-950">
          {c.quotationTitle}
        </p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-700">{c.quotationBody}</p>
        <p className="mt-3 text-[13px] text-ink-600">
          {ABOVE_100.lines
            .map(
              (line) =>
                `${line.system === "cassette" ? c.cassette : c.wall} ${line.capacityLabel} × ${line.units}`,
            )
            .join(" · ")}
        </p>
        <a
          href="#bulk-quote"
          className="mt-4 inline-flex text-[13px] font-semibold text-brand-800 underline-offset-2 hover:underline"
        >
          {c.cta}
        </a>
      </div>
    </div>
  );
}
