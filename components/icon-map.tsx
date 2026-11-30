import {
  Sparkles,
  Droplets,
  Wrench,
  Snowflake,
  Gauge,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/lib/data/services";

const icons = {
  sparkles: Sparkles,
  droplets: Droplets,
  wrench: Wrench,
  snowflake: Snowflake,
  gauge: Gauge,
  "shield-check": ShieldCheck,
} satisfies Record<Service["icon"], LucideIcon>;

export type ServiceIconName = keyof typeof icons;

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = icons[name] ?? Snowflake;
  return <Icon aria-hidden className={className} strokeWidth={1.75} />;
}
