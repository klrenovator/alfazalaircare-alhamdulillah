import type { Localized } from "@/lib/content/types";
import type { Faq } from "@/lib/content/types";

/**
 * Supporting copy for a tool page: what it does, how to use it, the method,
 * a worked example, the things people get wrong, and three FAQs. The
 * calculator itself lives in `components/tools/`; this is the text around it.
 */
export interface ToolContent {
  intro: Localized<string[]>;
  steps: Localized<string[]>;
  method: Localized<string[]>;
  example: Localized<string>;
  notes: Localized<string[]>;
  faqs: Localized<Faq[]>;
}
