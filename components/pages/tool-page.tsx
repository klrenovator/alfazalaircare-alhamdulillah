import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { HomeCta } from "@/components/sections/home-cta";
import { toolComponents } from "@/components/tools/registry";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { siteConfig, siteUrl } from "@/lib/site";
import { toolUi } from "@/lib/tools/i18n";
import { toolBySlug, toolCategories, toolHref, toolsHubHref, type ToolDef } from "@/lib/tools/registry";
import { getService } from "@/lib/content";
import type { RouteKey } from "@/lib/i18n/routes";
import { toolContent } from "@/lib/content/tools";
import { getBreadcrumbSchema, getFaqSchema, graph } from "@/lib/structured-data";

const categoryName = (slug: string, locale: Locale) =>
  toolCategories.find((group) => group.key === slug)?.name[locale] ?? "";

export function ToolPage({ locale, tool }: { locale: Locale; tool: ToolDef }) {
  const t = dictionaries[locale];
  const ui = toolUi[locale];
  const ToolComponent = toolComponents[tool.slug];
  const content = toolContent[tool.slug];
  // Localised path so the FAQPage @id differs per locale — three translations of
  // the same page must not share one schema id.
  const path = `${locale === "en" ? "" : `/${locale}`}/tools/${tool.slug}`;
  const pageUrl = `${siteUrl}${path}`;

  const relatedTools = tool.related
    .map((slug) => toolBySlug(slug))
    .filter((entry): entry is ToolDef => Boolean(entry) && entry?.status === "live")
    .slice(0, 3);

  const services = tool.services
    .map((route) => ({ route: route as RouteKey, service: getService(route as RouteKey) }))
    .filter((entry) => Boolean(entry.service));

  const badge =
    locale === "en"
      ? ["Free to use", "Results update as you type", "No sign-up"]
      : locale === "ms"
        ? ["Percuma", "Keputusan dikemas kini semasa menaip", "Tiada pendaftaran"]
        : ["免费使用", "输入即时出结果", "无需注册"];

  return (
    <>
      <JsonLd
        id="tool-schema"
        data={graph([
          {
            "@type": "WebApplication",
            name: tool.title[locale],
            description: tool.metaDescription[locale],
            url: pageUrl,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any modern browser",
            browserRequirements: "Requires JavaScript",
            inLanguage: locale === "en" ? "en-MY" : locale === "ms" ? "ms-MY" : "zh-MY",
            isAccessibleForFree: true,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "MYR",
            },
            provider: {
              "@type": "Organization",
              name: siteConfig.name,
              url: siteUrl,
            },
          },
          ...(content?.faqs[locale]?.length
            ? [getFaqSchema(content.faqs[locale], path)]
            : []),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: ui.toolsTitle, path: toolsHubHref(locale) },
            { name: tool.title[locale], path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={categoryName(tool.category, locale)}
        title={tool.title[locale]}
        description={tool.short[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: ui.toolsTitle, href: toolsHubHref(locale) },
          { name: tool.title[locale] },
        ]}
      >
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12.5px] text-white/75">
          {badge.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2 aria-hidden className="size-3.5 text-brand-300" />
              {item}
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-start lg:gap-12">
          <div className="min-w-0">
            {ToolComponent ? <ToolComponent locale={locale} /> : null}

            {content ? (
              <div className="mt-12 space-y-10">
                <section aria-labelledby="about-tool">
                  <h2
                    id="about-tool"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.aboutTool}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {content.intro[locale].map((paragraph) => (
                      <p key={paragraph.slice(0, 40)} className="text-[14px] leading-relaxed text-ink-600">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="how-to-use">
                  <h2
                    id="how-to-use"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.howToUse}
                  </h2>
                  <ol className="mt-3 space-y-2">
                    {content.steps[locale].map((step, index) => (
                      <li key={step.slice(0, 40)} className="flex gap-3 text-[14px] leading-relaxed text-ink-600">
                        <span aria-hidden="true" className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[11.5px] font-bold text-brand-700 ring-1 ring-brand-100">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </section>

                <section aria-labelledby="methodology">
                  <h2
                    id="methodology"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.methodology}
                  </h2>
                  <div className="mt-3 space-y-3 rounded-2xl border border-border bg-muted/30 p-5">
                    {content.method[locale].map((paragraph) => (
                      <p key={paragraph.slice(0, 40)} className="text-[13.5px] leading-relaxed text-ink-700">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="worked-example">
                  <h2
                    id="worked-example"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.workedExample}
                  </h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-ink-600">{content.example[locale]}</p>
                </section>

                <section aria-labelledby="good-to-know">
                  <h2
                    id="good-to-know"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.goodToKnow}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {content.notes[locale].map((note) => (
                      <li key={note.slice(0, 40)} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-600">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="tool-faqs">
                  <h2
                    id="tool-faqs"
                    className="font-display text-[1.35rem] font-extrabold tracking-tight text-ink-950"
                  >
                    {ui.faqs}
                  </h2>
                  <FaqList items={content.faqs[locale]} />
                </section>
              </div>
            ) : null}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-border bg-muted/30 p-5">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{ui.needHelp}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">{ui.needHelpBody}</p>
              <div className="mt-4 space-y-2">
                <Link
                  href={href(locale, "contact")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-semibold text-white shadow-soft transition hover:bg-brand-700"
                >
                  <MessageCircle aria-hidden className="size-4" />
                  {ui.professionalAssessment}
                </Link>
                <Link
                  href={href(locale, "pricing")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-[13px] font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <Calculator aria-hidden className="size-4" />
                  {t.nav.pricing}
                </Link>
                <Link
                  href={href(locale, "contact")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-[13px] font-semibold text-ink-800 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  <Phone aria-hidden className="size-4" />
                  {ui.requestQuote}
                </Link>
              </div>
            </div>

            {relatedTools.length ? (
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{ui.relatedTools}</h2>
                <ul className="mt-3 space-y-2">
                  {relatedTools.map((def) => {
                    return (
                      <li key={def.slug}>
                        <Link
                          href={toolHref(locale, def.slug)}
                          className="group flex items-start gap-2 text-[13px] font-medium leading-snug text-ink-700 transition hover:text-brand-700"
                        >
                          <ArrowRight
                            aria-hidden
                            className="mt-0.5 size-3.5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5"
                          />
                          {def.title[locale]}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}

            {services.length ? (
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="font-display text-[15px] font-bold text-ink-950">{ui.relatedServices}</h2>
                <ul className="mt-3 space-y-2">
                  {services.map((entry) => (
                    <li key={entry.route}>
                      <Link
                        href={href(locale, entry.route)}
                        className="group flex items-start gap-2 text-[13px] font-medium leading-snug text-ink-700 transition hover:text-brand-700"
                      >
                        <ArrowRight
                          aria-hidden
                          className="mt-0.5 size-3.5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5"
                        />
                        {entry.service?.name[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href={toolsHubHref(locale)}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-700 hover:underline"
            >
              {ui.allTools}
              <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </aside>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
