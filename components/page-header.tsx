import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CrumbItem {
  name: string;
  href?: string;
}

/** Localised breadcrumb trail. */
export function PageBreadcrumbs({
  items,
  homeLabel,
  ariaLabel,
  className,
}: {
  items: CrumbItem[];
  homeLabel: string;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <nav aria-label={ariaLabel} className={cn("text-[12.5px]", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.name}-${index}`} className="flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight aria-hidden className="size-3.5 opacity-50" />
              ) : null}
              {item.href && !isLast ? (
                <Link href={item.href} className="transition hover:underline">
                  {index === 0 && !item.href ? homeLabel : item.name}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(isLast && "font-semibold")}
                >
                  {item.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: CrumbItem[];
  homeLabel: string;
  breadcrumbLabel: string;
  children?: React.ReactNode;
  tone?: "ink" | "light";
}

/** Shared hero band for every inner page. */
export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  homeLabel,
  breadcrumbLabel,
  children,
  tone = "ink",
}: PageHeaderProps) {
  const dark = tone === "ink";

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        dark ? "bg-ink-950 text-white" : "border-b border-border bg-muted/40",
      )}
    >
      {dark ? (
        <>
          <div aria-hidden className="absolute inset-0 bg-grid opacity-55" />
          <div
            aria-hidden
            className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand-600/20 blur-[120px]"
          />
        </>
      ) : null}

      <div className="container-page relative py-10 sm:py-14 lg:py-16">
        <PageBreadcrumbs
          items={breadcrumbs}
          homeLabel={homeLabel}
          ariaLabel={breadcrumbLabel}
          className={dark ? "text-white/55 [&_a:hover]:text-white" : "text-ink-500 [&_a:hover]:text-brand-700"}
        />

        <div className="mt-5 max-w-3xl">
          {eyebrow ? (
            <span
              className={cn(
                "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]",
                dark ? "text-brand-300" : "text-brand-700",
              )}
            >
              <span
                className={cn("h-px w-6", dark ? "bg-brand-300/60" : "bg-brand-600/50")}
              />
              {eyebrow}
            </span>
          ) : null}

          <h1
            className={cn(
              "mt-3 font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-tight sm:text-[2.5rem] lg:text-[2.9rem]",
              dark ? "text-white" : "text-ink-950",
            )}
          >
            {title}
          </h1>

          {description ? (
            <p
              className={cn(
                "mt-4 max-w-2xl text-[14.5px] leading-relaxed sm:text-[15.5px]",
                dark ? "text-white/70" : "text-ink-600",
              )}
            >
              {description}
            </p>
          ) : null}

          {children ? <div className="mt-6">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
