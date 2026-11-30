import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Illustration, problemImageAlt, problemImages } from "@/components/media/illustration";
import { HomeCta } from "@/components/sections/home-cta";
import { problems } from "@/lib/content";
import { dictionaries } from "@/lib/i18n/dictionary";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";

const copy = {
  en: {
    eyebrow: "Troubleshooting",
    title: "Twelve air-cond problems, explained honestly",
    description:
      "Each guide shows the likely causes in order, the checks you can safely do yourself, what a technician will test, and when a repair is genuinely worth it. No scare tactics, no unnecessary gas.",
    read: "Read the guide",
    warning: "If water is near electrics or you smell burning, switch off at the breaker and call us.",
  },
  ms: {
    eyebrow: "Penyelesaian masalah",
    title: "Dua belas masalah aircond, diterangkan dengan jujur",
    description:
      "Setiap panduan menunjukkan punca yang mungkin mengikut urutan, semakan yang boleh anda buat sendiri dengan selamat, apa yang juruteknik akan uji, dan bila pembaikan benar-benar berbaloi. Tiada taktik menakutkan, tiada gas tidak perlu.",
    read: "Baca panduan",
    warning: "Jika air berhampiran elektrik atau anda terhidu bau terbakar, matikan pada pemutus dan hubungi kami.",
  },
  zh: {
    eyebrow: "故障排查",
    title: "十二种空调故障，老实说清楚",
    description:
      "每篇指南按可能性列出原因、您可以安全自查的项目、技师会检测什么，以及什么时候维修真的值得。不吓人，不乱卖冷媒。",
    read: "阅读指南",
    warning: "若水接近电气部位或闻到焦味，请关闭断路器并联系我们。",
  },
};

export function ProblemsIndexPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const c = copy[locale];

  return (
    <>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.description}
        homeLabel={t.a11y.home}
        breadcrumbLabel={t.a11y.breadcrumb}
        breadcrumbs={[
          { name: t.a11y.home, href: href(locale, "home") },
          { name: t.nav.problems },
        ]}
      />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-page">
          <p className="mb-7 inline-flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-[12.5px] leading-relaxed text-amber-900">
            <AlertTriangle aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            {c.warning}
          </p>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem, index) => (
              <li key={problem.slug}>
                <Link
                  href={href(locale, problem.route)}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
                >
                  {problemImages[problem.route] ? (
                    <Illustration
                      src={problemImages[problem.route]}
                      alt={problemImageAlt[problem.route]?.[locale] ?? problem.name[locale]}
                      locale={locale}
                      ratio="16/9"
                      className="mb-3"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      caption={false}
                    />
                  ) : null}
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-1.5 font-display text-[15.5px] font-bold leading-snug text-ink-950">
                    {problem.name[locale]}
                  </h2>
                  <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-ink-600">
                    {problem.summary[locale]}
                  </p>
                  <span className="mt-3.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700">
                    {c.read}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HomeCta locale={locale} />
    </>
  );
}
