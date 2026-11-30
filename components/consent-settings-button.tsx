"use client";

import { openAnalyticsSettings } from "@/lib/consent";

/** Footer control that re-opens the analytics consent strip. */
export function ConsentSettingsButton({
  className,
  label = "Cookie settings",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button type="button" onClick={openAnalyticsSettings} className={className}>
      {label}
    </button>
  );
}
