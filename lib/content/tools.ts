import type { ToolContent } from "@/lib/content/tools-types";
import { capacityToolContent } from "@/lib/content/tools-capacity";
import { costToolContent } from "@/lib/content/tools-costs";
import { planningToolContent } from "@/lib/content/tools-planning";

/**
 * All long-form tool copy, keyed by slug. A tool with no entry here still
 * renders its calculator; the page simply omits the supporting sections.
 */
export const toolContent: Record<string, ToolContent> = {
  ...capacityToolContent,
  ...costToolContent,
  ...planningToolContent,
};

export type { ToolContent };
