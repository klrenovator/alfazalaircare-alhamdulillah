import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
}

/** Consistent dark header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink-950 text-white",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden
        className="absolute -left-24 -top-24 size-[28rem] rounded-full bg-brand-700/25 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute -right-20 bottom-0 size-[22rem] rounded-full bg-teal-500/10 blur-[100px]"
      />
      <div className="container-page relative py-10 sm:py-14 lg:py-16">
        {crumbs ? (
          <Breadcrumbs
            items={crumbs}
            className="mb-6 [&_a]:text-white/55 [&_a:hover]:text-white [&_span]:text-white/85 [&_svg]:text-white/25"
          />
        ) : null}
        <div className="max-w-3xl">
          {eyebrow ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-brand-200">
              {eyebrow}
            </span>
          ) : null}
          <h1 className="mt-4 font-display text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-white/65 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}
