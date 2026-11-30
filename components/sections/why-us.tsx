import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  ClipboardCheck,
  HandCoins,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const pillars = [
  {
    icon: BadgeCheck,
    title: "Technicians, not freelancers",
    description:
      "Every technician is trained, uniformed and works to a written checklist. The person at your door is the person accountable for the job.",
  },
  {
    icon: HandCoins,
    title: "Transparent, agreed-upon pricing",
    description:
      "You approve a fixed quotation before any tool comes out. No surprise add-ons, no inflated ‘emergency’ rates.",
  },
  {
    icon: ClipboardCheck,
    title: "Free site inspection",
    description:
      "For installations and multi-unit jobs, we survey, measure and advise for free — so the quote reflects your actual property.",
  },
  {
    icon: ShieldCheck,
    title: "Satisfaction guarantee",
    description:
      "12-month workmanship warranty. If something we touched isn't right, we return and fix it — that's the deal.",
  },
];

const stats = [
  { value: "12mo", label: "Workmanship warranty" },
  { value: "7 days", label: "Open every week" },
  { value: "15 min", label: "Typical reply time" },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-brand-50/80 to-transparent"
      />
      <div className="container-page relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[1.5rem] ring-1 ring-border">
            <Image
              src="/images/team-van.jpg"
              alt="Al Fazal Air Care technicians with their service van outside a Klang Valley condominium"
              width={1312}
              height={816}
              sizes="(min-width: 1024px) 46vw, 92vw"
              className="h-auto w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-4 right-4 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-white/95 p-3 shadow-lift backdrop-blur sm:left-6 sm:right-auto sm:w-[22rem]">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-display text-lg font-extrabold tracking-tight text-ink-950">
                  {stat.value}
                </p>
                <p className="text-[10.5px] font-semibold uppercase leading-tight tracking-wide text-ink-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="Why Al Fazal"
            title="The air-cond team your neighbours already call"
            description="Air-cond work is easy to do badly and hard to do well. We built this business on the opposite of the usual story: show up on time, explain the problem, quote a fair price, and stand behind the work."
          />

          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <Reveal as="li" key={pillar.title} delay={index * 70}>
                <div className="flex gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-soft ring-1 ring-border">
                    <pillar.icon aria-hidden className="size-[19px]" strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold leading-snug text-ink-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="default">
              <Link href="/about">
                More about us
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/contact#quote">Book a free inspection</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
