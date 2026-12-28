import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Info,
  Mail,
  Sparkles,
  Wrench,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import type { Locale } from "@/lib/i18n/config";
import { href } from "@/lib/i18n/routes";
import { dictionaries } from "@/lib/i18n/dictionary";
import { mailtoLink, publishedPhone, whatsappLink } from "@/lib/site";
import {
  conceptLabels,
  kindLabels,
  searchHref,
  searchUi,
} from "@/lib/search/i18n";
import type { DocKind, SearchResponse } from "@/lib/search/types";

function AnswerList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink-600">
          <span
            aria-hidden
            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-[10.5px] font-bold text-brand-700"
          >
            {numbered ? index + 1 : "✓"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SearchResults({ locale, response }: { locale: Locale; response: SearchResponse }) {
  const ui = searchUi[locale];
  const primary = response.hits[0];
  const answer = primary?.answer;

  if (!response.matched) {
    return (
      <div className="rounded-3xl border border-ink-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-400">
            <Info aria-hidden className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-ink-900">{ui.noResultsTitle}</h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-600">{ui.noResultsBody}</p>
          </div>
        </div>

        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
          {ui.tryThese}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {response.suggestions.map((item) => (
            <Link
              key={item.label}
              href={item.href ?? searchHref(locale, item.query ?? item.label)}
              prefetch={false}
              className="rounded-full border border-ink-200 px-3 py-1.5 text-[13px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href={href(locale, "services")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink-900 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-ink-800"
          >
            {ui.ctaServices}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link
            href={href(locale, "problems")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-semibold text-ink-700 transition hover:border-ink-300"
          >
            <Wrench aria-hidden className="size-4" />
            {kindLabels[locale].problem}
          </Link>
          <Link
            href={href(locale, "pricing")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-ink-200 px-4 py-2.5 text-[13px] font-semibold text-ink-700 transition hover:border-ink-300"
          >
            {ui.ctaPrices}
          </Link>
        </div>
      </div>
    );
  }

  const understood = response.understood
    .map((concept) => conceptLabels[locale][concept])
    .filter(Boolean)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* What the engine understood, so the ranking is never a black box. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] text-ink-500">
        <span className="font-semibold text-ink-700">
          {ui.resultCount(response.total)}
        </span>
        {understood.length ? (
          <>
            <span aria-hidden className="text-ink-300">
              ·
            </span>
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <span>{ui.understood}:</span>
              {understood.map((label) => (
                <span
                  key={label}
                  className="rounded-full bg-white px-2 py-0.5 text-[11.5px] font-medium text-ink-600 ring-1 ring-ink-200"
                >
                  {label}
                </span>
              ))}
            </span>
          </>
        ) : null}
      </div>

      {response.safetyAlert ? (
        <div role="alert" className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4">
          <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0 text-red-600" />
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-red-700">{ui.safetyTitle}</p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-red-900">{response.safetyAlert}</p>
          </div>
        </div>
      ) : null}

      {primary ? (
        <article className="overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-sm">
          <div className="border-b border-ink-100 bg-gradient-to-br from-white via-white to-brand-50/40 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
                <Sparkles aria-hidden className="size-3.5" />
                {ui.answerTitle}
              </span>
              <span className="rounded-full bg-ink-50 px-2.5 py-1 text-[11px] font-semibold text-ink-500">
                {kindLabels[locale][primary.kind]}
              </span>
            </div>

            <h2 className="mt-3 font-display text-[1.35rem] font-extrabold leading-tight text-ink-900 sm:text-2xl">
              <Link href={primary.href} className="hover:text-brand-700">
                {primary.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-ink-600">{primary.summary}</p>
          </div>

          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              {answer?.safety ? (
                <div className="rounded-2xl border border-amber-300/70 bg-amber-50 p-4">
                  <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-amber-800">
                    <AlertTriangle aria-hidden className="size-4" />
                    {ui.safetyTitle}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-amber-900">{answer.safety}</p>
                </div>
              ) : null}

              {answer?.causes?.length ? (
                <section aria-labelledby="causes-heading">
                  <h3 id="causes-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.causesTitle}
                  </h3>
                  <ol className="mt-3 space-y-3">
                    {answer.causes.slice(0, 4).map((cause, index) => (
                      <li key={cause.title} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink-900 text-[11px] font-bold text-white"
                        >
                          {index + 1}
                        </span>
                        <div>
                          <p className="text-[13.5px] font-semibold text-ink-900">{cause.title}</p>
                          {cause.body ? (
                            <p className="mt-0.5 text-[13px] leading-relaxed text-ink-600">{cause.body}</p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {answer?.checks?.length ? (
                <section aria-labelledby="checks-heading">
                  <h3 id="checks-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.checksTitle}
                  </h3>
                  <div className="mt-3">
                    <AnswerList items={answer.checks.slice(0, 4)} />
                  </div>
                </section>
              ) : null}

              {answer?.includes?.length ? (
                <section aria-labelledby="includes-heading">
                  <h3 id="includes-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.includesTitle}
                  </h3>
                  <div className="mt-3">
                    <AnswerList items={answer.includes.slice(0, 5)} />
                  </div>
                </section>
              ) : null}

              {answer?.diagnostic?.length && primary.kind === "problem" ? (
                <section aria-labelledby="diagnostic-heading">
                  <h3 id="diagnostic-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.diagnosticTitle}
                  </h3>
                  <div className="mt-3">
                    <AnswerList items={answer.diagnostic.slice(0, 3)} />
                  </div>
                </section>
              ) : null}
            </div>

            <div className="space-y-5">
              {answer?.prices?.length ? (
                <section
                  aria-labelledby="prices-heading"
                  className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4"
                >
                  <h3 id="prices-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.pricesTitle}
                  </h3>
                  <dl className="mt-3 divide-y divide-ink-200/70">
                    {answer.prices.slice(0, 4).map((line) => (
                      <div key={`${line.label}-${line.price}`} className="flex items-baseline justify-between gap-3 py-2">
                        <dt className="text-[12.5px] text-ink-600">{line.label}</dt>
                        <dd className="font-display text-[14px] font-bold text-ink-900">{line.price}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-ink-500">{ui.priceNote}</p>
                  <Link
                    href={href(locale, "pricing")}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {ui.ctaPrices}
                    <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </section>
              ) : null}

              {answer?.faqs?.length ? (
                <section aria-labelledby="faq-heading">
                  <h3 id="faq-heading" className="font-display text-[15px] font-bold text-ink-900">
                    {ui.faqsTitle}
                  </h3>
                  <div className="mt-2 space-y-2">
                    {answer.faqs.slice(0, 2).map((faq) => (
                      <details
                        key={faq.question}
                        className="group rounded-xl border border-ink-200 bg-white px-3.5 py-3"
                      >
                        <summary className="cursor-pointer list-none text-[13px] font-semibold text-ink-800 marker:hidden">
                          <span className="flex items-center justify-between gap-2">
                            {faq.question}
                            <ChevronRight
                              aria-hidden
                              className="size-4 shrink-0 text-ink-400 transition group-open:rotate-90"
                            />
                          </span>
                        </summary>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}

              {primary.answer?.next ? (
                <p className="rounded-xl border border-ink-200 bg-white p-3.5 text-[11.5px] leading-relaxed text-ink-500">
                  {primary.answer.next}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-ink-100 bg-ink-50/50 p-4 sm:flex-row sm:items-center sm:px-7">
            <Link
              href={href(locale, "contact")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-brand-700"
            >
              <CalendarCheck aria-hidden className="size-4" />
              {ui.ctaQuote}
            </Link>
            <a
              href={whatsappLink(undefined, locale)}
              {...(publishedPhone ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1faa53] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#178f46]"
            >
              <WhatsAppIcon className="size-4" />
              {ui.ctaWhatsApp}
            </a>
            <a
              href={mailtoLink(
                dictionaries[locale].email.general,
                dictionaries[locale].email.body,
              )}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-ink-700 transition hover:border-ink-300"
            >
              <Mail aria-hidden className="size-4 text-brand-700" />
              {dictionaries[locale].actions.email}
            </a>
            <Link
              href={primary.href}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-ink-700 transition hover:border-ink-300"
            >
              <ClipboardList aria-hidden className="size-4" />
              {ui.openResult}
            </Link>
            <p className="text-[11.5px] leading-relaxed text-ink-500 sm:ml-auto sm:max-w-sm">
              {ui.photoHint}
            </p>
          </div>
        </article>
      ) : null}

      {/* Everything else, grouped so a visitor can ignore the parts they do not need. */}
      <div className="grid gap-6 lg:grid-cols-2">
        {response.groups.map((group) => {
          const rest = group.hits.filter((hit) => hit.id !== primary?.id);
          if (!rest.length) return null;
          return (
            <section key={group.kind} aria-labelledby={`group-${group.kind}`}>
              <h2
                id={`group-${group.kind}`}
                className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400"
              >
                {kindLabels[locale][group.kind as DocKind]}
              </h2>
              <ul className="mt-2.5 space-y-2">
                {rest.map((hit) => (
                  <li key={hit.id}>
                    <Link
                      href={hit.href}
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-ink-200 bg-white px-4 py-3 transition hover:border-brand-300 hover:shadow-sm"
                    >
                      <span className="min-w-0">
                        <span className="block text-[13.5px] font-semibold text-ink-900 group-hover:text-brand-700">
                          {hit.title}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-relaxed text-ink-500">
                          {hit.summary}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {response.followUps.length ? (
        <section aria-labelledby="followups-heading" className="rounded-2xl border border-ink-200 bg-white p-5">
          <h2 id="followups-heading" className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-400">
            {ui.followUpLabel}
          </h2>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {response.followUps.map((question) => (
              <Link
                key={question}
                href={searchHref(locale, question)}
                prefetch={false}
                className="rounded-full border border-ink-200 px-3 py-1.5 text-[12.5px] font-medium text-ink-600 transition hover:border-brand-300 hover:text-brand-700"
              >
                {question}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {response.needsInspection ? (
        <div className="flex items-start gap-3 rounded-2xl border border-ink-200 bg-white p-4">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink-900 text-white">
            <CheckCircle2 aria-hidden className="size-4" />
          </span>
          <div>
            <p className="text-[13px] font-bold text-ink-900">{ui.inspectionTitle}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-600">{ui.inspectionBody}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
