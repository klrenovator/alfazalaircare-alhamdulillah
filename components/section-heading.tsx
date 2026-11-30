import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
  as?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  invert = false,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]",
            invert ? "text-brand-300" : "text-brand-700",
          )}
        >
          <span
            className={cn(
              "h-px w-6",
              invert ? "bg-brand-300/60" : "bg-brand-600/50",
            )}
          />
          {eyebrow}
        </span>
      ) : null}
      <Heading
        className={cn(
          "max-w-3xl font-display text-3xl font-extrabold leading-[1.12] sm:text-4xl lg:text-[2.65rem]",
          invert ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-[15px] leading-relaxed sm:text-base",
            invert ? "text-white/70" : "text-ink-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
