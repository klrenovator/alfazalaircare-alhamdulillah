import { BadgeCheck, Clock, FileCheck2, MapPin } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "Trained technicians",
    description: "Vetted, uniformed and insured",
  },
  {
    icon: FileCheck2,
    title: "Transparent pricing",
    description: "Fixed quote before work begins",
  },
  {
    icon: MapPin,
    title: "Klang Valley wide",
    description: "KL, Selangor & surrounding areas",
  },
  {
    icon: Clock,
    title: "Fast response",
    description: "Same-day slots most days",
  },
];

export function TrustBar() {
  return (
    <section className="relative z-10 border-b border-border bg-white">
      <div className="container-page">
        <ul className="grid grid-cols-2 divide-x divide-border/70 lg:grid-cols-4">
          {items.map((item, index) => (
            <li
              key={item.title}
              className={`flex items-center gap-3.5 py-5 lg:py-6 ${
                index % 2 === 0 ? "pr-4" : "pl-4"
              } ${index < 2 ? "border-b border-border/70 lg:border-b-0" : ""} lg:px-6 ${
                index === 0 ? "lg:pl-0" : ""
              }`}
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <item.icon aria-hidden className="size-5" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[13.5px] font-bold leading-tight text-ink-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[12px] leading-tight text-ink-500">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
