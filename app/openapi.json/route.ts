import { NextResponse } from "next/server";
import { locales } from "@/lib/i18n/config";
import { siteUrl } from "@/lib/site";
import { businessFacts } from "@/lib/seo/aeo";

/**
 * /openapi.json — the only API this site actually has, described honestly.
 *
 * `GET /api/search` is a real, unauthenticated, read-only endpoint that answers
 * a query against the site's own index. Nothing else is public: the quote and
 * bulk-quote endpoints accept a form submission and do not return data.
 *
 * The manifest at `/.well-known/ai-plugin.json` points here, so an agent that
 * reads it gets a working endpoint rather than a description of one.
 */
export const dynamic = "force-static";

export function GET() {
  const facts = businessFacts();

  const spec = {
    openapi: "3.1.0",
    info: {
      title: `${facts.name} search`,
      version: "1.0.0",
      description:
        "Read-only search over the air-cond service pages, fault guides, brand pages and area pages published on this site.",
      contact: { name: facts.name, email: facts.email, url: facts.url },
    },
    servers: [{ url: siteUrl }],
    paths: {
      "/api/search": {
        get: {
          operationId: "search",
          summary: "Search the site",
          description:
            "Returns ranked results for a query. Use `mode=suggest` for autocomplete (shorter payload, no analytics).",
          parameters: [
            {
              name: "q",
              in: "query",
              required: true,
              description: "What the user is asking for, up to 160 characters.",
              schema: { type: "string", maxLength: 160 },
            },
            {
              name: "locale",
              in: "query",
              required: false,
              description: "Language of the query and of the results.",
              schema: { type: "string", enum: [...locales], default: "en" },
            },
            {
              name: "mode",
              in: "query",
              required: false,
              schema: { type: "string", enum: ["search", "suggest"], default: "search" },
            },
          ],
          responses: {
            200: {
              description: "Ranked results.",
              content: { "application/json": { schema: { type: "object" } } },
            },
            429: { description: "Rate limited: 240 requests per minute per address." },
          },
        },
      },
    },
    externalDocs: { url: `${siteUrl}/llms-full.txt`, description: "The site's full content in one file." },
  };

  return NextResponse.json(spec, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}
