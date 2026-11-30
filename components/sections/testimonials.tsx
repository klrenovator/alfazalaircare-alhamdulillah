import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section className="bg-muted/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Customer stories"
          title="Straight-talking service, repeated customers"
          description="Most of our work comes from repeat customers and referrals — the clearest sign that a job was done properly."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal as="article" key={testimonial.name} delay={index * 80}>
              <figure className="relative flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-soft">
                <Quote
                  aria-hidden
                  className="absolute right-5 top-5 size-8 text-brand-100"
                  strokeWidth={1.5}
                />
                <div className="flex items-center gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      aria-hidden
                      className="size-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-ink-700">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span
                    aria-hidden
                    className="inline-flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-teal-500 font-display text-xs font-bold text-white"
                  >
                    {testimonial.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-bold text-ink-950">
                      {testimonial.name}
                    </p>
                    <p className="text-[11.5px] text-ink-500">
                      {testimonial.service} · {testimonial.location}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
