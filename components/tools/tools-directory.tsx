"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bolt,
  Calculator,
  Gauge,
  Layers,
  PiggyBank,
  Ruler,
  Search,
  Sparkles,
  Stethoscope,
  ArrowLeftRight,
  Wrench,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { toolUi } from "@/lib/tools/i18n";
import {
  liveTools,
  toolCategories,
  toolHref,
  type ToolCategoryKey,
  type ToolIcon,
} from "@/lib/tools/registry";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const icons: Record<ToolIcon, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  ruler: Ruler,
  gauge: Gauge,
  bolt: Bolt,
  piggy: PiggyBank,
  wrench: Wrench,
  sparkles: Sparkles,
  swap: ArrowLeftRight,
  stethoscope: Stethoscope,
  layers: Layers,
  calculator: Calculator,
};

export function ToolsDirectory({ locale }: { locale: Locale }) {
  const t = toolUi[locale];
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<ToolCategoryKey | "all">("all");

  const normalised = query.trim().toLowerCase();

  const filtered = liveTools.filter((tool) => {
    const inCategory = category === "all" || tool.category === category;
    if (!inCategory) return false;
    if (!normalised) return true;
    const haystack = [
      tool.title[locale],
      tool.short[locale],
      tool.benefit[locale],
      tool.slug.replace(/-/g, " "),
      tool.title.en,
      tool.title.ms,
      tool.title.zh,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalised);
  });

  const grouped = toolCategories
    .map((group) => ({
      ...group,
      tools: filtered.filter((tool) => tool.category === group.key),
    }))
    .filter((group) => group.tools.length > 0);

  return (
    <div>
      {/* Search + filters */}
      <div className="rounded-3xl border border-border bg-white p-4 shadow-soft sm:p-5">
        <label htmlFor="tools-search" className="text-[13px] font-semibold text-ink-800">
          {t.searchTools}
        </label>
        <div className="relative mt-2">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400"
          />
          <Input
            id="tools-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.searchPlaceholder}
            className="pl-10"
            aria-describedby="tools-search-hint"
          />
        </div>
        <p id="tools-search-hint" className="mt-2 text-[12px] text-ink-500">
          {t.searchToolsHint}
        </p>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.allCategories}>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition",
              category === "all"
                ? "bg-brand-600 text-white shadow-soft"
                : "border border-border bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50",
            )}
          >
            {t.allCategories}
          </button>
          {toolCategories.map((group) => (
            <button
              key={group.key}
              type="button"
              onClick={() => setCategory(group.key)}
              aria-pressed={category === group.key}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition",
                category === group.key
                  ? "bg-brand-600 text-white shadow-soft"
                  : "border border-border bg-white text-ink-700 hover:border-brand-200 hover:bg-brand-50",
              )}
            >
              {group.name[locale]}
            </button>
          ))}
        </div>
      </div>

      {grouped.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-border bg-muted/30 px-5 py-8 text-center text-[13.5px] text-ink-600">
          {t.noResults}
        </p>
      ) : null}

      {grouped.map((group) => (
        <section key={group.key} id={group.key} className="mt-10 scroll-mt-28">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-[1.3rem] font-extrabold tracking-tight text-ink-950">
              {group.name[locale]}
            </h2>
            <p className="text-[12.5px] text-ink-500">{group.tools.length} {t.liveTools}</p>
          </div>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-ink-600">{group.blurb[locale]}</p>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {group.tools.map((tool) => {
              const Icon = icons[tool.icon] ?? Calculator;
              return (
                <Link
                  key={tool.slug}
                  href={toolHref(locale, tool.slug)}
                  className="group flex flex-col rounded-2xl border border-border bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-soft"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="mt-3 font-display text-[15.5px] font-bold leading-snug text-ink-950 group-hover:text-brand-800">
                    {tool.title[locale]}
                  </span>
                  <span className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">
                    {tool.short[locale]}
                  </span>
                  <span className="mt-3 text-[12px] font-medium leading-relaxed text-ink-500">
                    {tool.benefit[locale]}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700">
                    {t.calculateNow}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
