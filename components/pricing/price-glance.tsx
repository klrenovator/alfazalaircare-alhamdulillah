import Link from "next/link";

/**
 * The first thing a reader sees on a price page: six figures, nothing else.
 *
 * The price list used to open with a paragraph and two bulk-tier callouts, so a
 * visitor had to scroll past an argument to find a number. This strip puts the
 * starting figures above everything, one card per service, each one a link to
 * the table it came from — and every figure is read from `lib/pricing`, so a
 * card cannot go stale against the table below it.
 */

export interface GlanceItem {
  label: string;
  price: string;
  note?: string;
  href?: string;
}

function Card({ item }: { item: GlanceItem }) {
  const body = (
    <>
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-500">
        {item.label}
      </span>
      <span className="mt-1.5 block font-display text-[22px] font-extrabold leading-none tabular-nums text-ink-950">
        {item.price}
      </span>
      {item.note ? (
        <span className="mt-1.5 block text-[11.5px] leading-snug text-ink-500">{item.note}</span>
      ) : null}
    </>
  );

  const shell =
    "flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-4 transition";

  return item.href ? (
    <Link
      href={item.href}
      className={`${shell} hover:border-brand-300 hover:bg-brand-50/40 hover:shadow-soft`}
    >
      {body}
    </Link>
  ) : (
    <div className={shell}>{body}</div>
  );
}

export function PriceGlance({
  items,
  className = "",
}: {
  items: GlanceItem[];
  className?: string;
}) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item) => (
        <li key={item.label} className="min-w-0">
          <Card item={item} />
        </li>
      ))}
    </ul>
  );
}
