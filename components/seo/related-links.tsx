import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { RelatedLink } from "@/lib/seo/related";
import { cn } from "@/lib/utils";

/**
 * One neutral block for every contextual link list on the site.
 *
 * Anchors arrive already varied (`lib/seo/anchors.ts`), so this component only
 * has to be quiet: a heading, an optional sentence of context, and a grid of
 * links that reads the same on a phone as on a desktop.
 */
export function RelatedLinks({
  heading,
  description,
  links,
  columns = 2,
  className,
}: {
  heading: string;
  description?: string;
  links: RelatedLink[];
  columns?: 1 | 2;
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <div className={cn("mt-9", className)}>
      <h2 className="font-display text-xl font-bold text-ink-950">{heading}</h2>
      {description ? (
        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink-600">{description}</p>
      ) : null}
      <ul className={cn("mt-4 grid gap-2", columns === 2 && "sm:grid-cols-2")}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-4 py-3 transition hover:border-brand-200 hover:shadow-soft"
            >
              <span className="text-[13px] font-semibold text-ink-800">{link.label}</span>
              <ArrowRight
                aria-hidden
                className="size-3.5 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
