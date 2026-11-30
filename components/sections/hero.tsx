import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Snowflake,
  Sparkles,
  Star,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { siteConfig, whatsappLink } from "@/lib/site";
import { waMessages } from "@/lib/whatsapp-messages";

const trustPoints = [
  { icon: BadgeCheck, label: "Trained, uniformed technicians" },
  { icon: CheckCircle2, label: "Fixed price agreed before we start" },
  { icon: CalendarClock, label: "Same-day & next-day slots" },
];

const floatingCards = [
  { icon: Snowflake, label: "Chemical wash", detail: "Deep coil clean" },
  { icon: Wrench, label: "Repair & gas", detail: "Diagnosed properly" },
  { icon: Sparkles, label: "Installation", detail: "Done to spec" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 text-white">
      {/* Backdrop */}
      <div aria-hidden className="absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden
        className="absolute -left-32 -top-32 size-[34rem] rounded-full bg-brand-600/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="absolute right-[-12rem] top-10 size-[30rem] rounded-full bg-teal-500/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent"
      />

      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        {/* Copy */}
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-white/80 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-teal-400" />
            </span>
            Now serving the Klang Valley · Same-day slots available
          </span>

          <h1 className="mt-5 font-display text-[2.15rem] font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.35rem]">
            Cold air back in your home —{" "}
            <span className="text-gradient">without the guesswork.</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70 sm:text-[17px]">
            Air-cond chemical wash, servicing, repair, gas top-up and
            installation across Kuala Lumpur and Selangor. Fixed prices agreed
            before we start, and a {siteConfig.warranties.workmanship} on every job.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="xl" variant="brand" className="w-full sm:w-auto">
              <Link href="/contact#quote">
                Get free quotation
                <CheckCircle2 aria-hidden />
              </Link>
            </Button>
            <Button asChild size="xl" variant="whatsapp" className="w-full sm:w-auto">
              <a
                href={whatsappLink(waMessages.hero)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="size-[18px]" />
                WhatsApp us
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-col gap-2.5 text-[13.5px] text-white/65 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {trustPoints.map((point) => (
              <li key={point.label} className="inline-flex items-center gap-2">
                <point.icon aria-hidden className="size-4 text-teal-400" />
                {point.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
            <div className="flex -space-x-2.5">
              {["N", "D", "H", "S"].map((initial, index) => (
                <span
                  key={initial}
                  className="inline-flex size-9 items-center justify-center rounded-full border-2 border-ink-950 bg-gradient-to-br from-brand-500 to-teal-500 font-display text-xs font-bold text-white"
                  style={{ zIndex: 10 - index }}
                  aria-hidden
                >
                  {initial}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5" aria-label="Rated 5 out of 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    aria-hidden
                    className="size-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-0.5 text-[12.5px] text-white/60">
                Trusted by homeowners, landlords &amp; businesses in the Klang Valley
              </p>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] ring-1 ring-white/15 sm:aspect-[5/5] lg:aspect-[4.6/5]">
            <Image
              src="/images/hero-technician.jpg"
              alt="Al Fazal Air Care technician performing a chemical wash on a wall-mounted air-conditioner"
              fill
              priority
              sizes="(min-width: 1024px) 44vw, (min-width: 640px) 70vw, 92vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/5 to-transparent"
            />

            {/* Floating service pills */}
            <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 gap-2">
              {floatingCards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-white/15 bg-ink-950/55 p-2.5 backdrop-blur-md"
                >
                  <card.icon aria-hidden className="size-4 text-brand-300" />
                  <p className="mt-1.5 text-[11.5px] font-semibold leading-tight text-white">
                    {card.label}
                  </p>
                  <p className="text-[10.5px] leading-tight text-white/55">{card.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Floating stat card */}
          <div className="absolute -left-3 top-6 hidden rounded-2xl border border-white/15 bg-white/95 p-3.5 text-ink-900 shadow-lift backdrop-blur sm:block lg:-left-8">
            <p className="font-display text-xl font-extrabold tracking-tight">12 mo</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
              Workmanship
              <br />
              warranty
            </p>
          </div>
          <div className="absolute -right-2 bottom-24 hidden rounded-2xl border border-white/15 bg-white/95 p-3.5 text-ink-900 shadow-lift backdrop-blur sm:block lg:-right-6">
            <p className="font-display text-xl font-extrabold tracking-tight">15 min</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
              Typical WhatsApp
              <br />
              reply
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
