"use client";

import { openAnalyticsSettings } from "@/lib/consent";

/** Footer control that re-opens the analytics consent strip. */
export function ConsentSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openAnalyticsSettings} className={className}>
      Cookie settings
    </button>
  );
}
