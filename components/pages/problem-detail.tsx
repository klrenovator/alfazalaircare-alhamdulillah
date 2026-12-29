import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ClipboardList,
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { FaqList } from "@/components/faq-list";
import { Illustration, problemImages, problemImageAlt } from "@/components/media/illustration";
import { HomeCta } from "@/components/sections/home-cta";
import { GuideLinks } from "@/components/sections/guide-links";
import { guidesForProblem } from "@/lib/content/guides";
import { JsonLd } from "@/components/json-ld";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Button } from "@/components/ui/button";
import { problems, serviceByRoute } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import type { ProblemContent } from "@/lib/content/types";
import { mailtoLink, publishedPhone, telLink, whatsappLink } from "@/lib/site";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeeAlso } from "@/components/seo/see-also";
import { hubLinks, problemServiceLinks } from "@/lib/seo/related";
import { errorCodePairs, brandErrorCodesHref } from "@/lib/content/brand-error-codes";
import {
  faqPageSchema,
  getBreadcrumbSchema,
  graph,
} from "@/lib/structured-data";

const ui = {
  en: {
    causes: "Most likely causes, in order",
    selfChecks: "Checks you can do safely",
    diagnostic: "What our technician actually tests",
    repairVsReplace: "Repair or replace?",
    prevention: "How to stop it coming back",
    safety: "Safety first",
    fix: "The service that fixes this",
    moreServices: "Often booked with this repair",
    fixCta: "See what is included",
    faq: "Common questions",
    other: "Other problems",
    book: "Book a diagnosis",
  },
  ms: {
    causes: "Punca paling biasa, mengikut urutan",
    selfChecks: "Semakan yang boleh anda buat dengan selamat",
    diagnostic: "Apa yang juruteknik kami benar-benar uji",
    repairVsReplace: "Baiki atau ganti?",
    prevention: "Cara menghalangnya berulang",
    safety: "Utamakan keselamatan",
    fix: "Perkhidmatan yang menyelesaikannya",
    moreServices: "Biasa ditempah bersama pembaikan ini",
    fixCta: "Lihat apa yang termasuk",
    faq: "Soalan biasa",
    other: "Masalah lain",
    book: "Tempah diagnosis",
  },
  zh: {
    causes: "最可能的原因（按可能性排序）",
    selfChecks: "您可以安全自查的项目",
    diagnostic: "我们的技师实际会检测什么",
    repairVsReplace: "该修还是该换？",
    prevention: "如何避免再次发生",
    safety: "安全优先",
    fix: "能解决此问题的服务",
    moreServices: "常与此维修一起预约",
    fixCta: "查看包含内容",
    faq: "常见问题",
    other: "其他故障",
    book: "预约诊断",
  },
};

export function ProblemDetailPage({
  locale,
  problem,
}: {
  locale: Locale;
  problem: ProblemContent;
}) {
  const t = dictionaries[locale];
  const u = ui[locale];

  // Guides that name this problem in their `related.problems` — the writing
  // that explains the fault at length, linked from the page that names it.
  const problemGuides = guidesForProblem(problem.route);
  /* Only the fault pages where a code is the reason someone opens the page. */
  const codeFaults = ["pcb", "not-turning-on", "tripping", "compressor", "freezing"];
  const codeBrands = codeFaults.includes(problem.slug) ? errorCodePairs() : [];
  const guidesHeading =
    locale === "en"
      ? "Read this before you book a repair"
      : locale === "ms"
        ? "Baca ini sebelum menempah pembaikan"
        : "在预约维修之前，先看这几篇";
  const guidesIntro =
    locale === "en"
      ? "The same fault explained at length: what causes it, what a technician tests, and what a fair fix costs."
      : locale === "ms"
        ? "Kerosakan yang sama dijelaskan dengan panjang: puncanya, apa yang diuji juruteknik, dan kos pembaikan yang wajar."
        : "同一个故障的详细说明：成因、技师会测什么，以及合理的维修价格。";
  const path = href(locale, problem.route);
  const service = serviceByRoute[problem.primaryService];
  /* A rotating window of six siblings, starting just after this problem, so
     every page is linked from six others as the family grows past a dozen.
     A fixed first-six list left the newer problems reachable only from the
     index and their service page. */
  const order = problems.findIndex((item) => item.slug === problem.slug);
  const others = Array.from({ length: Math.min(6, problems.length - 1) }, (_, step) =>
    problems[(order + 1 + step) % problems.length],
  ).filter((item) => item.slug !== problem.slug);

  return (
    <>
      <JsonLd
        id="problem-schema"
        data={graph([
          faqPageSchema(problem.faqs[locale], path),
          getBreadcrumbSchema([
            { name: t.nav.home, path: href(locale, "home") },
            { name: t.nav.problems, path: href(locale, "problems") },
            { name: problem.name[locale], path },
          ]),
        ])}
      />

      <PageHeader
        eyebrow={problem.name[locale]}
        title={problem.headline[locale]}
        description={problem.summary[locale]}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.problems, href: href(locale, "problems") },
          { name: problem.name[locale] },
        ]}
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <Button asChild variant="light" size="lg">
            <a
              href={whatsappLink(`${t.whatsapp.problem} ${problem.name[locale]}`, locale)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4 text-[#1faa53]" />
              {u.book}
            </a>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <a href={telLink(locale)}>
              <Phone aria-hidden />
              {publishedPhone || t.nav.contact}
            </a>
          </Button>
          <a
            href={mailtoLink(`${problem.name[locale]}: ${t.email.problem}`, t.email.body)}
            className="inline-flex h-11 items-center gap-1.5 px-1 text-[13px] font-semibold text-white/80 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
          >
            <Mail aria-hidden className="size-4" />
            {t.header.emailUs}
          </a>
        </div>
      </PageHeader>

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <div className="min-w-0">
            {/* Illustration — only rendered once a file is mapped. */}
            {problemImages[problem.route] ? (
              <Illustration
                src={problemImages[problem.route]}
                alt={problemImageAlt[problem.route]?.[locale] ?? problem.name[locale]}
                locale={locale}
                ratio="16/9"
                className="mb-7 border border-border"
                sizes="(max-width: 1024px) 100vw, 720px"
              />
            ) : null}

            {/* Safety callout — always first when present */}
            {problem.safety ? (
              <div className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/[0.07] p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-amber-900">
                  <AlertTriangle aria-hidden className="size-4" />
                  {u.safety}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-amber-900/90">
                  {problem.safety[locale]}
                </p>
              </div>
            ) : null}

            {/* Causes */}
            <h2 className="font-display text-xl font-bold text-ink-950">{u.causes}</h2>
            <ol className="mt-4 space-y-2.5">
              {problem.causes[locale].map((cause, index) => (
                <li
                  key={cause.title}
                  className="rounded-2xl border border-border bg-white p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-ink-950 text-[12px] font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[14.5px] font-bold leading-snug text-ink-950">
                        {cause.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                        {cause.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            {/* Self checks */}
            <div className="mt-9 rounded-2xl border border-brand-600/20 bg-brand-50/60 p-5">
              <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                <ClipboardList aria-hidden className="size-4 text-brand-700" />
                {u.selfChecks}
              </h2>
              <ul className="mt-3 space-y-2">
                {problem.selfChecks[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                    <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-brand-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Diagnostic */}
            <div className="mt-9">
              <h2 className="inline-flex items-center gap-2 font-display text-xl font-bold text-ink-950">
                <Stethoscope aria-hidden className="size-5 text-cyan-700" />
                {u.diagnostic}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {problem.diagnostic[locale].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-xl bg-muted/60 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-ink-700"
                  >
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Repair vs replace */}
            <div className="mt-9 rounded-2xl border border-border bg-ink-950 p-5 text-white sm:p-6">
              <h2 className="inline-flex items-center gap-2 font-display text-[16px] font-bold">
                <ShieldCheck aria-hidden className="size-4.5 text-brand-300" />
                {u.repairVsReplace}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/75">
                {problem.repairVsReplace[locale]}
              </p>
            </div>

            {/* Prevention */}
            <div className="mt-9">
              <h2 className="font-display text-xl font-bold text-ink-950">{u.prevention}</h2>
              <ul className="mt-4 space-y-2">
                {problem.prevention[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-700">
                    <Check aria-hidden className="mt-0.5 size-3.5 shrink-0 text-cyan-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary service */}
            {service ? (
              <div className="mt-9 rounded-2xl border border-brand-600/25 bg-brand-50/50 p-5">
                <h2 className="inline-flex items-center gap-2 font-display text-[15px] font-bold text-ink-950">
                  <Wrench aria-hidden className="size-4 text-brand-700" />
                  {u.fix}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-700">
                  <Link
                    href={href(locale, service.route)}
                    className="font-semibold text-brand-800 underline-offset-4 hover:underline"
                  >
                    {service.name[locale]}
                  </Link>{" "}
                  — {service.summary[locale]}
                </p>
                <Link
                  href={href(locale, service.route)}
                  className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-brand-700 hover:underline"
                >
                  {u.fixCta}
                  <ArrowRight aria-hidden className="size-3.5" />
                </Link>
              </div>
            ) : null}

            {/* The primary fix is above; these are the two that usually follow it. */}
            <RelatedLinks
              heading={u.moreServices}
              links={problemServiceLinks(problem.primaryService, problem.slug, locale).slice(1)}
            />

            {/* A reader who arrived holding a code should land on the table. */}
            {codeBrands.length ? (
              <RelatedLinks
                heading={
                  locale === "zh"
                    ? "机器在报码？先查它报的是哪个"
                    : locale === "ms"
                      ? "Unit tunjuk kod? Semak kod itu dahulu"
                      : "Is the unit showing a code? Start with the table"
                }
                links={codeBrands.map((brand) => ({
                  href: brandErrorCodesHref(locale, brand.slug),
                  label:
                    locale === "zh"
                      ? `${brand.name} 故障码对照表`
                      : locale === "ms"
                        ? `Kod ralat ${brand.name}`
                        : `${brand.name} error codes`,
                }))}
              />
            ) : null}

            <SeeAlso locale={locale} links={hubLinks(locale, ["problems", "services", "faq", "pricing"])} />

            <GuideLinks
              locale={locale}
              posts={problemGuides}
              heading={guidesHeading}
              description={guidesIntro}
            />

            {/* FAQ */}
            <div className="mt-9">
              <h2 className="font-display text-xl font-bold text-ink-950">{u.faq}</h2>
              <FaqList items={problem.faqs[locale]} />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h2 className="font-display text-[15px] font-bold text-ink-950">{u.book}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-600">
                {t.whatsapp.callNudgeBody}
              </p>
              <div className="mt-3 space-y-2">
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <a
                    href={whatsappLink(`${t.whatsapp.problem} ${problem.name[locale]}`, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="size-4" />
                    {t.actions.whatsapp}
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={telLink(locale)}>
                    <Phone aria-hidden />
                    {publishedPhone || t.nav.contact}
                  </a>
                </Button>
                <Button asChild variant="ghost" size="lg" className="w-full">
                  <a
                    href={mailtoLink(`${problem.name[locale]}: ${t.email.problem}`, t.email.body)}
                  >
                    <Mail aria-hidden />
                    {t.actions.email}
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">
                {u.other}
              </h2>
              <ul className="mt-3 space-y-1.5">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={href(locale, item.route)}
                      className="text-[13px] text-ink-700 transition hover:text-brand-700"
                    >
                      {item.name[locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
