import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/quote-form";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { Badge } from "@/components/ui/badge";
import { siteConfig, telLink, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

interface QuoteSectionProps {
  defaultService?: string;
  title?: string;
  description?: string;
  id?: string;
}

export function QuoteSection({
  defaultService,
  title = "Get your free quotation",
  description = "Tell us what's happening and we'll come back with a clear, fixed price — usually within 15 minutes during working hours.",
  id = "quote",
}: QuoteSectionProps) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 via-white to-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 size-[26rem] rounded-full bg-brand-200/30 blur-[110px]"
      />
      <div className="container-page relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <Badge variant="brand" className="bg-white/80">
            Free · No obligation
          </Badge>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] text-ink-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-600">
            {description}
          </p>

          <ul className="mt-7 space-y-3.5">
            <li>
              <a
                href={whatsappLink(waMessages.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-border bg-white p-3.5 shadow-soft transition hover:border-[#1faa53]/40 hover:shadow-lift"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1faa53]/10 text-[#178f46]">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span>
                  <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink-400">
                    Fastest response
                  </span>
                  <span className="block font-display text-sm font-bold text-ink-950">
                    WhatsApp {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={telLink}
                className="group flex items-center gap-3.5 rounded-xl border border-border bg-white p-3.5 shadow-soft transition hover:border-brand-200 hover:shadow-lift"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Phone aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink-400">
                    Call us
                  </span>
                  <span className="block font-display text-sm font-bold text-ink-950">
                    {siteConfig.phoneDisplay}
                  </span>
                </span>
              </a>
            </li>
            <li className="flex items-center gap-3.5 rounded-xl border border-border bg-white/70 p-3.5">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-ink-600">
                <Mail aria-hidden className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-semibold uppercase tracking-wide text-ink-400">
                  E-mail
                </span>
                <span className="block truncate font-display text-sm font-bold text-ink-950">
                  {siteConfig.email}
                </span>
              </span>
            </li>
          </ul>

          <dl className="mt-7 grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-2">
            <div className="flex items-start gap-2.5 rounded-lg bg-white/70 p-3 ring-1 ring-border">
              <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
              <div>
                <dt className="font-semibold text-ink-800">Opening hours</dt>
                <dd className="text-ink-500">Mon–Sat 9am–7pm · Sun 10am–5pm</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-lg bg-white/70 p-3 ring-1 ring-border">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-700" />
              <div>
                <dt className="font-semibold text-ink-800">Coverage</dt>
                <dd className="text-ink-500">Kuala Lumpur &amp; Selangor</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-border bg-white p-5 shadow-lift sm:p-7">
          <QuoteForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
