"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Globe } from "lucide-react";
import { localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { switchLocalePath } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import { cn } from "@/lib/utils";

/**
 * Language switcher that preserves the current page.
 * It compares the current pathname against the route dictionary and links to
 * the equivalent page in the target language — never back to that home page.
 */
export function LanguageSwitcher({
  locale,
  variant = "header",
}: {
  locale: Locale;
  variant?: "header" | "footer";
}) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const t = dictionaries[locale];
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerStyles =
    variant === "header"
      ? "inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 text-[13px] font-semibold text-ink-700 transition hover:bg-muted"
      : "inline-flex items-center gap-2 text-white/60 transition hover:text-white";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={triggerStyles}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.header.changeLanguage}
      >
        <Globe aria-hidden className="size-4" />
        <span>{localeMeta[locale].short}</span>
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label={t.header.language}
          className={cn(
            "absolute z-50 mt-2 w-48 overflow-hidden rounded-xl border border-border bg-white p-1 shadow-lift",
            variant === "header" ? "right-0" : "bottom-full left-0 mb-2",
          )}
        >
          {locales.map((option) => {
            const active = option === locale;
            return (
              <li key={option} role="option" aria-selected={active}>
                <Link
                  href={switchLocalePath(pathname, option)}
                  hrefLang={localeMeta[option].hreflang}
                  lang={localeMeta[option].htmlLang}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition",
                    active
                      ? "bg-brand-50 font-semibold text-brand-800"
                      : "text-ink-700 hover:bg-muted",
                  )}
                >
                  <span className="flex flex-col">
                    <span>{localeMeta[option].label}</span>
                    <span className="text-[11px] text-ink-400">
                      {localeMeta[option].short} · {localeMeta[option].htmlLang}
                    </span>
                  </span>
                  {active ? <Check aria-hidden className="size-4 shrink-0" /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
