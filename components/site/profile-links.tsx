import { ArrowUpRight } from "lucide-react";
import { profileLinks } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";

/**
 * The places a customer can independently check us, rendered from one list.
 *
 * Google is there from day one; each social network joins the row the moment
 * its address is filled in `siteConfig.socials`.
 *
 * Deliberately no star ratings, no review counts and no review badge: the
 * listing has none yet, and a "4.9 ★" chip would be the first thing a reader
 * (or Google) could disprove.
 */

const heading: Record<Locale, string> = {
  en: "Find us on",
  ms: "Cari kami di",
  zh: "在这些平台找到我们",
};

const toneClass = {
  dark: {
    heading: "text-white/45",
    link: "border-white/12 bg-white/6 text-white/80 hover:border-white/25 hover:bg-white/12 hover:text-white",
  },
  light: {
    heading: "text-ink-400",
    link: "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:text-ink-900",
  },
} as const;

export function ProfileLinks({
  locale,
  tone = "dark",
  showHeading = true,
  className,
}: {
  locale: Locale;
  tone?: keyof typeof toneClass;
  showHeading?: boolean;
  className?: string;
}) {
  const links = profileLinks();
  if (links.length === 0) return null;
  const styles = toneClass[tone];

  return (
    <div className={className}>
      {showHeading ? (
        <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.16em] ${styles.heading}`}>
          {heading[locale]}
        </p>
      ) : null}
      <ul className={`flex flex-wrap gap-2 ${showHeading ? "mt-3" : ""}`}>
        {links.map((link) => (
          <li key={link.key}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${styles.link}`}
            >
              {link.label}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
