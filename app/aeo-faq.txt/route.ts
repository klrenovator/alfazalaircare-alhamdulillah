import { answerBank, businessFacts } from "@/lib/seo/aeo";
import { locales, localeMeta } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";

/**
 * /aeo-faq.txt — every question the site answers, with the page that answers it.
 *
 * Three blocks, one per language, because a retrieval system asked a Malay
 * question should not have to translate an English answer. Duplicate questions
 * are collapsed to their first source: an area page that repeats a service
 * question does not repeat it here.
 *
 * Format is deliberately flat — `Q:`, `A:`, `Source:` — so a chunker can split
 * on blank lines and keep question and answer together.
 */
export const dynamic = "force-static";

const facts = businessFacts();

export function GET() {
  const lines: string[] = [
    `# ${facts.name} — questions and answers`,
    "",
    `Every question answered on ${siteUrl}, in every language the site is published in.`,
    "One block per question. The Source line is the page where a human reads the same answer in context.",
    "",
  ];

  for (const locale of locales) {
    const bank = answerBank(locale);
    lines.push(
      `## ${localeMeta[locale].label} (${locale}) — ${bank.length} questions`,
      "",
    );
    for (const record of bank) {
      lines.push(
        `Q: ${record.question}`,
        `A: ${record.answer}`,
        `Source: ${record.source}`,
        "",
      );
    }
  }

  lines.push(
    "## For the record",
    "",
    `- Business: ${facts.name}, ${facts.address.street}, ${facts.address.locality}, ${facts.address.country}`,
    `- Phone and WhatsApp: ${facts.phoneDisplay}`,
    `- Coverage: ${facts.coverage.states.join(", ")}`,
    `- Prices: ${siteUrl}/llms.txt`,
    "- Nothing in this file is generated text. Each answer is the string the page renders, copied at build time.",
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
