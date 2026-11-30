import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/icon-map";
import { services } from "@/lib/data/services";
import { cn } from "@/lib/utils";

export function ServicesGrid({ showAllLink = true }: { showAllLink?: boolean }) {
  return (
    <section id="services" className="relative bg-muted/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="What we do"
            title="Every air-cond problem, one trusted team"
            description="From a routine service to a full installation, we cover the whole job — with parts in the van, honest diagnostics and pricing you approve before we start."
          />
          {showAllLink ? (
            <Button asChild variant="outline" className="shrink-0 self-start md:self-end">
              <Link href="/services">
                All services
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          ) : null}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 60} as="article">
              <Card
                className={cn(
                  "group relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift",
                  service.popular && "ring-1 ring-brand-200",
                )}
              >
                {service.popular ? (
                  <Badge
                    variant="brand"
                    className="absolute right-4 top-4 z-10 bg-white/90 backdrop-blur"
                  >
                    Most booked
                  </Badge>
                ) : null}
                <CardContent className="flex h-full flex-col p-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-[0_10px_24px_-10px_rgba(27,110,245,0.7)] transition-transform duration-300 group-hover:scale-105">
                    <ServiceIcon name={service.icon} className="size-[22px]" />
                  </span>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink-950">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[12.5px] font-medium text-ink-700"
                      >
                        <Check
                          aria-hidden
                          className="mt-0.5 size-3.5 shrink-0 text-teal-600"
                          strokeWidth={3}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="text-[11.5px] font-semibold uppercase tracking-wide text-ink-400">
                      {service.recommendedInterval}
                    </span>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-700 transition-colors hover:text-brand-800"
                    >
                      Details
                      <ArrowRight
                        aria-hidden
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-white p-5 sm:flex-row sm:p-6">
          <p className="text-center text-sm text-ink-600 sm:text-left">
            <span className="font-semibold text-ink-900">Not sure what your unit needs?</span>{" "}
            Send a photo on WhatsApp — we&apos;ll tell you honestly whether it needs a
            service, a wash or a repair.
          </p>
          <Button asChild variant="secondary" className="shrink-0">
            <Link href="/contact">
              Ask a technician
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
