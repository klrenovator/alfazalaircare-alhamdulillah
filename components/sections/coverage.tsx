import Link from "next/link";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { coverageGroups, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

export function CoverageSection() {
  return (
    <section id="areas" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="Where we work"
              title="Serving the Klang Valley, door to door"
              description="Kuala Lumpur, Selangor and everything in between. Tell us your area and we'll confirm the soonest slot — usually same or next day."
            />

            <div className="mt-7 rounded-2xl border border-border bg-muted/60 p-5">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
                  <Navigation aria-hidden className="size-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink-950">
                    Outside these areas?
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                    We occasionally cover outlying townships for larger jobs. Send your
                    postcode and we&apos;ll be upfront about travel charges, if any.
                  </p>
                </div>
              </div>
              <Button asChild variant="outline" className="mt-4 w-full bg-white">
                <a
                  href={whatsappLink(waMessages.inspection)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check my area
                  <ArrowRight aria-hidden />
                </a>
              </Button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {coverageGroups.map((group, index) => (
              <Reveal key={group.name} delay={index * 90}>
                <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <MapPin aria-hidden className="size-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-ink-950">
                      {group.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-500">
                    {group.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.areas.map((area) => (
                      <li
                        key={area}
                        className="rounded-md bg-muted px-2 py-1 text-[11.5px] font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-800"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}

            <div className="rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-teal-500/[0.07] p-6 sm:col-span-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-[15px] font-bold text-ink-950">
                    A local team that knows these roads
                  </h3>
                  <p className="mt-1 max-w-md text-[13px] leading-relaxed text-ink-600">
                    Being Klang Valley based means shorter travel times, fewer
                    reschedules and a technician who already knows your building&apos;s
                    parking situation.
                  </p>
                </div>
                <Button asChild variant="brand" className="shrink-0">
                  <Link href="/service-areas">
                    See full coverage
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
