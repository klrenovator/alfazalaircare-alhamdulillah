import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { RelatedLink } from "@/lib/seo/related";
import { cn } from "@/lib/utils";

/**
 * The small strip of hub links under a page body.
 *
 * `RelatedLinks` lists sibling topics (other areas, other services). This is the
 * opposite direction: the two or three index pages a reader needs when the topic
 * they wanted is not on this page. Those indexes — services, problems, brands,
 * FAQs, the price list — are in the header for a mouse, but a crawl path from
 * the body is what makes them part of the topical graph.
 */
const LABEL: Record<Locale, string> = {
  en: "More",
  ms: "Lagi",
  zh: "更多",
};

export function SeeAlso({
  locale,
  links,
  className,
}: {
  locale: Locale;
  links: RelatedLink[];
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <div
      className={cn(
        "mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-5",
        className,
      )}
    >
      <span className="text-[12px] font-bold uppercase tracking-wide text-ink-400">
        {LABEL[locale]}
      </span>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-[12.5px] font-semibold text-brand-700 underline-offset-2 transition hover:underline"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
