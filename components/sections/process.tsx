import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { processSteps } from "@/lib/data/process";

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 rounded-full bg-brand-700/25 blur-[120px]"
      />
      <div className="container-page relative">
        <SectionHeading
          invert
          eyebrow="How it works"
          title="Booked in five minutes, sorted in one visit"
          description="No call centres, no vague estimates. A real conversation with the technician who will do the work."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 80}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-white/20 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-extrabold text-white/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-10 bg-gradient-to-r from-brand-400/70 to-transparent" />
                </div>
                <h3 className="mt-4 font-display text-[15.5px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
