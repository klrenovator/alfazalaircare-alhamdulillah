import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  HelpCircle,
  MapPin,
  Search,
  Sparkles,
  Tag,
  Wrench,
} from "lucide-react";
import { PageBreadcrumbs } from "@/components/page-header";
import { HeroSearch } from "@/components/search/hero-search";
import { SearchResults } from "@/components/search/search-results";
import { AssistantPanel } from "@/components/search/assistant-panel";
import { dictionaries } from "@/lib/i18n/dictionary";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteConfig, siteUrl } from "@/lib/site";
import { searchPath, searchUi } from "@/lib/search/i18n";
import { runSearch } from "@/lib/search/engine";
import { recordSearch } from "@/lib/search/analytics";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

function assertLocale(value: string): Locale {
  if (!(locales as readonly string[]).includes(value)) notFound();
  return value as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const ui = searchUi[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const canonical = `${siteUrl}${prefix}/search`;

  const languages: Record<string, string> = {};
  for (const entry of locales) {
    languages[localeMeta[entry].hreflang] = `${siteUrl}/${entry === "en" ? "" : `${entry}/`}search`;
  }
  languages["x-default"] = `${siteUrl}/search`;

  return {
    title: ui.pageTitle,
    description: ui.pageDescription,
    alternates: { canonical, languages },
    // Search result URLs are infinite and query-dependent: indexable pages
    // already cover every topic, so this stays out of the index and passes
    // its link equity onward.
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: localeMeta[locale].ogAlternates,
      url: canonical,
      siteName: siteConfig.name,
      title: ui.pageTitle,
      description: ui.pageDescription,
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: ui.pageTitle }],
    },
    other: {
      "content-language": localeMeta[locale].htmlLang,
    },
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const ui = searchUi[locale];
  const t = dictionaries[locale];

  const resolved = await searchParams;
  const rawQuery = Array.isArray(resolved.q) ? resolved.q[0] : resolved.q;
  const query = (rawQuery ?? "").trim().slice(0, 160);

  const response = query.length > 1 ? runSearch(query, locale) : null;
  if (response) {
    recordSearch({ query, locale, intent: response.intent, total: response.total, mode: "page" });
  }

  const browse = [
    { key: "services" as const, icon: Wrench, label: t.nav.services },
    { key: "problems" as const, icon: Search, label: t.nav.problems },
    { key: "pricing" as const, icon: Tag, label: t.nav.pricing },
    { key: "faq" as const, icon: HelpCircle, label: t.nav.faq },
    { key: "blog" as const, icon: BookOpen, label: t.nav.blog },
    { key: "serviceAreas" as const, icon: MapPin, label: t.nav.areas },
  ];

  return (
    <div>
      <section className="relative bg-ink-950 text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute -right-32 -top-32 size-[30rem] rounded-full bg-brand-600/25 blur-[130px]" />
          <div className="absolute -left-24 bottom-0 size-[22rem] rounded-full bg-cyan-500/10 blur-[110px]" />
        </div>

        <div className="container-page relative py-10 sm:py-14">
          <PageBreadcrumbs
            items={[
              { name: t.nav.home, href: href(locale, "home") },
              { name: ui.pageTitle },
            ]}
            homeLabel={t.nav.home}
            ariaLabel={t.a11y.breadcrumb}
            className="text-white/55 [&_a:hover]:text-white"
          />

          <div className="mt-6 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-300">
              <Sparkles aria-hidden className="size-3.5" />
              {ui.pageTitle}
            </span>
            <h1 className="mt-3 font-display text-[1.9rem] font-extrabold leading-[1.08] tracking-tight sm:text-[2.6rem]">
              {ui.pageH1}
            </h1>
            <p className="mt-3 text-[14.5px] leading-relaxed text-white/70">{ui.pageLead}</p>
          </div>

          <div className="mt-6 max-w-4xl">
            <HeroSearch locale={locale} defaultQuery={query} autoFocus={false} />
          </div>

          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-white/40">
            <span>{ui.keyboardHint}</span>
            <span aria-hidden>·</span>
            <Link href="#assistant" prefetch={false} className="underline-offset-4 hover:text-white hover:underline">
              {ui.assistantTitle}
            </Link>
          </p>
        </div>
      </section>

      <div className="container-page py-8 sm:py-12">
        {response ? (
          <div className="space-y-8">
            <h2 className="sr-only">
              {ui.resultsFor} {query}
            </h2>
            <SearchResults locale={locale} response={response} />

            <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-[15px] font-bold text-ink-900">{ui.ctaTools}</p>
                <p className="mt-1 text-[12.5px] text-ink-500">
                  {locale === "en"
                    ? "BTU and HP sizing, running cost and installation estimates."
                    : locale === "ms"
                      ? "Saiz BTU dan HP, kos elektrik dan anggaran pemasangan."
                      : "BTU 与匹数选型、电费与安装估算。"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={href(locale, "pricing")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-3.5 py-2 text-[12.5px] font-semibold text-ink-700 transition hover:border-ink-300"
                >
                  {ui.ctaPrices}
                </Link>
                <Link
                  href={locale === "en" ? "/aircon-calculators" : `/${locale}/aircon-calculators`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-3.5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-ink-800"
                >
                  <Calculator aria-hidden className="size-3.5" />
                  {ui.ctaTools}
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <section aria-labelledby="browse-heading">
              <h2 id="browse-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                {locale === "en" ? "Browse by need" : locale === "ms" ? "Layari mengikut keperluan" : "按需求浏览"}
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {browse.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={href(locale, item.key)}
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-ink-200 bg-white px-4 py-3.5 transition hover:border-brand-300 hover:shadow-sm"
                    >
                      <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink-800 group-hover:text-brand-700">
                        <item.icon aria-hidden className="size-4 text-ink-400 group-hover:text-brand-600" />
                        {item.label}
                      </span>
                      <ArrowRight aria-hidden className="size-4 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="popular-heading" className="rounded-2xl border border-ink-200 bg-white p-5">
              <h2 id="popular-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                {ui.popular}
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {searchUi[locale].homeChips.map((chip) => (
                  <Link
                    key={chip}
                    href={`${searchPath(locale)}?q=${encodeURIComponent(chip)}`}
                    prefetch={false}
                    className="rounded-full border border-ink-200 px-3 py-1.5 text-[12.5px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
                  >
                    {chip}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        )}

        <div className="mt-8">
          <AssistantPanel locale={locale} initialQuery={query || undefined} followUps={response?.followUps} />
        </div>
      </div>
    </div>
  );
}
