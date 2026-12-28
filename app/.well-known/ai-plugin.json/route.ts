import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site";
import { businessFacts } from "@/lib/seo/aeo";

/**
 * /.well-known/ai-plugin.json — the legacy plugin manifest, served because
 * agents still probe for it, and pointed at something that exists.
 *
 * It is deliberately thin. The ChatGPT plugin programme was retired in 2024,
 * so the value here is not the plugin: it is that an agent reading this file
 * learns the name, the description, the contact address and one real,
 * read-only endpoint — `GET /api/search`, described by `/openapi.json`.
 *
 * What is *not* here: no auth story, no logo guessing, no "api" that answers
 * 404. A manifest that promises an endpoint the site does not have is worse
 * than no manifest at all.
 */
export const dynamic = "force-static";

export function GET() {
  const facts = businessFacts();

  const manifest = {
    schema_version: "v1",
    name_for_human: facts.name,
    name_for_model: "alfazal_air_care",
    description_for_human: `${facts.tagline}. Servicing, chemical wash, repair, installation and gas top-up across ${facts.coverage.states.join(", ")}.`,
    description_for_model:
      "Use the search endpoint to find the page that answers a question about air-cond servicing, chemical wash, repair, installation, gas top-up, a specific brand, or a specific area in Kuala Lumpur or Selangor. Every price is on /llms.txt; every question and its answer is on /aeo-faq.txt.",
    auth: { type: "none" },
    api: { type: "openapi", url: `${siteUrl}/openapi.json` },
    logo_url: `${siteUrl}/icon.png`,
    contact_email: facts.email,
    legal_info_url: `${siteUrl}/terms`,
  };

  return NextResponse.json(manifest, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
