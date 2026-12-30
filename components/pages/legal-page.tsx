import { Mail } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { legalDocs as docs, type LegalKey } from "@/lib/content/legal";
import { mailtoLink, siteConfig } from "@/lib/site";

const LEGAL_CONTACT: Record<Locale, { title: string; body: string; subject: string }> = {
  en: {
    title: "Questions about this notice",
    body: "Ask for a copy, a correction or a deletion of the data we hold about you.",
    subject: "PDPA request — ALFAZAL AIR CARE",
  },
  ms: {
    title: "Soalan tentang notis ini",
    body: "Minta salinan, pembetulan atau pemadaman data yang kami simpan tentang anda.",
    subject: "Permintaan PDPA — ALFAZAL AIR CARE",
  },
  zh: {
    title: "关于本通知的疑问",
    body: "您可要求查阅、更正或删除我们所保存的您的资料。",
    subject: "PDPA 请求 — ALFAZAL AIR CARE",
  },
};

const legalNav: { key: LegalKey; label: Record<Locale, string> }[] = [
  { key: "privacy", label: { en: "Privacy notice", ms: "Notis privasi", zh: "隐私声明" } },
  { key: "terms", label: { en: "Terms of service", ms: "Terma perkhidmatan", zh: "服务条款" } },
  { key: "cookies", label: { en: "Cookie policy", ms: "Dasar kuki", zh: "Cookie 政策" } },
];

export function LegalPage({ locale, doc }: { locale: Locale; doc: LegalKey }) {
  const t = dictionaries[locale];
  const lc = LEGAL_CONTACT[locale];
  const d = docs[doc][locale];

  return (
    <>
      <PageHeader
        title={d.title}
        description={d.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: d.title },
        ]}
      />

      <section className="bg-white py-12 sm:py-14 lg:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_16rem] lg:gap-14">
          <article className="min-w-0 max-w-2xl">
            <p className="text-[12px] font-medium uppercase tracking-wide text-ink-400">
              {d.updated}
            </p>

            {d.sections.map((section) => (
              <section key={section.heading} className="mt-8 first:mt-5">
                <h2 className="font-display text-[1.15rem] font-bold text-ink-950">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 30)}
                    className="mt-2.5 text-[14px] leading-[1.78] text-ink-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 space-y-1.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink-700"
                      >
                        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-600" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <ul className="space-y-2">
                {legalNav.map((item) => (
                  <li key={item.key}>
                    <a
                      href={href(locale, item.key)}
                      aria-current={item.key === doc ? "page" : undefined}
                      className={
                        item.key === doc
                          ? "text-[13px] font-semibold text-brand-700"
                          : "text-[13px] text-ink-600 transition hover:text-brand-700"
                      }
                    >
                      {item.label[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 rounded-2xl border border-border bg-white p-5">
              <p className="text-[13px] font-semibold text-ink-900">{lc.title}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{lc.body}</p>
              <a
                href={mailtoLink(lc.subject)}
                className="mt-2.5 inline-flex items-center gap-1.5 break-all text-[13px] font-semibold text-brand-700 hover:underline"
              >
                <Mail aria-hidden className="size-3.5 shrink-0" />
                {siteConfig.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
