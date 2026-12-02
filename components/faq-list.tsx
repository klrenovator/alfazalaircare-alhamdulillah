import type { Faq } from "@/lib/content/types";

/**
 * Always-visible FAQ list.
 *
 * Answers used to sit inside a collapsed accordion, which meant the text was
 * absent from the served HTML until a click. Search engines and answer engines
 * read the HTML, so the answers now render open: same content, same schema,
 * but crawlable and useful without JavaScript.
 */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
      {items.map((faq) => (
        <div key={faq.question} className="p-4 sm:p-5">
          <h3 className="font-display text-[14.5px] font-bold leading-snug text-ink-950">
            {faq.question}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}
