import type { Locale } from "@/lib/i18n/config";
import {
  CONTACT_FOR_QUOTATION,
  hasApprovedPrice,
  priceText,
  unitTypeLabels,
  type PriceRow,
  type UnitGroup,
} from "@/lib/pricing";

/**
 * The only two ways a price list is drawn on this site.
 *
 * Before this, the same data was rendered three different ways: a table on the
 * price page, a table on each service page, and a row of numbers glued together
 * with " · " on the area pages. The glued version was the worst of them — a
 * reader had to count across three prices to find the one for their machine.
 *
 * The rules these components keep:
 *
 *   · one price per line, never several in a cell;
 *   · the price column is the loudest thing in the row — right-aligned, bold,
 *     tabular figures, brand blue — because it is what the page is for;
 *   · every row says which machine it is for, so nothing depends on a heading
 *     that has scrolled away and no value is repeated as a second heading row;
 *   · a figure the owner has not approved never renders as a number: it renders
 *     as the quotation line, in muted italic, and cannot be mistaken for a price.
 */

const headCell =
  "px-4 py-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] sm:px-5";

const priceCell = "whitespace-nowrap px-4 py-3 text-right sm:px-5";

/** One price, styled once, for both tables. */
function Price({ row, locale }: { row: PriceRow; locale: Locale }) {
  return hasApprovedPrice(row) ? (
    <span className="font-display text-[14.5px] font-bold tabular-nums text-brand-800">
      {priceText(row, locale)}
    </span>
  ) : (
    <span className="text-[12.5px] italic text-ink-500">
      {CONTACT_FOR_QUOTATION[locale]}
    </span>
  );
}

export interface PriceTableLabels {
  unit: string;
  capacity: string;
  price: string;
}

export function UnitPriceTable({
  groups,
  locale,
  labels,
  caption,
  className = "",
}: {
  groups: UnitGroup[];
  locale: Locale;
  labels: PriceTableLabels;
  caption: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-white shadow-soft ${className}`}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-brand-700 text-white">
            <th scope="col" className={headCell}>
              {labels.unit}
            </th>
            <th scope="col" className={headCell}>
              {labels.capacity}
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              {labels.price}
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.flatMap((group) =>
            group.rows.map((row) => (
              <tr
                key={`${row.service}-${row.unitType}-${row.hp}`}
                className="border-t border-border/60 transition hover:bg-brand-50/40"
              >
                <th
                  scope="row"
                  className="px-4 py-2.5 text-left text-[12px] font-medium text-ink-500 sm:px-5"
                >
                  {unitTypeLabels[group.unitType][locale]}
                </th>
                <td className="px-4 py-2.5 text-[13px] font-semibold tabular-nums text-ink-800 sm:px-5">
                  {row.hp} HP
                </td>
                <td className={priceCell}>
                  <Price row={row} locale={locale} />
                </td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  );
}

export function ItemPriceTable({
  rows,
  locale,
  labels,
  caption,
  className = "",
}: {
  rows: PriceRow[];
  locale: Locale;
  labels: { item: string; basis: string; price: string };
  caption: string;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-border bg-white shadow-soft ${className}`}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-brand-700 text-white">
            <th scope="col" className={headCell}>
              {labels.item}
            </th>
            <th scope="col" className={`${headCell} hidden sm:table-cell`}>
              {labels.basis}
            </th>
            <th scope="col" className={`${headCell} text-right`}>
              {labels.price}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={`${row.category}-${row.service}-${row.specification}`}
              className="border-t border-border/60 transition hover:bg-brand-50/40"
            >
              <th scope="row" className="px-4 py-2.5 text-left text-[12.5px] font-medium text-ink-800 sm:px-5">
                {row.service}
                <span className="mt-0.5 block text-[11.5px] font-normal text-ink-500 sm:hidden">
                  {row.unit}
                </span>
              </th>
              <td className="hidden px-4 py-2.5 text-[12px] text-ink-500 sm:table-cell sm:px-5">
                {row.unit}
              </td>
              <td className={priceCell}>
                <Price row={row} locale={locale} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
