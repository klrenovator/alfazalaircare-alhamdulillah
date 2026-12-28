import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site";

/**
 * POST /api/indexnow — push this site's URLs to the IndexNow endpoints.
 *
 * IndexNow is how Bing, Yandex, Seznam and Naver learn about a change without
 * waiting for a crawl. It is not a Google product (Google uses Search Console),
 * so this is one of two notification paths, not a replacement for the other.
 *
 * The key is public by design: `/<key>.txt` is served from `public/`, and the
 * key is in the request body. What protects this route is `INDEXNOW_SECRET` —
 * an environment variable that must match the `Authorization: Bearer` header,
 * so the endpoint cannot be used by anyone who finds the URL. With the variable
 * unset the route refuses to do anything and says why.
 *
 * Bodies:
 *   { "urls": ["/pricing", "https://www.alfazalaircare.com/blog/aircond-3-minute-rule"] }
 *   {} (empty) — submits every URL in the sitemap
 */
export const dynamic = "force-dynamic";

/** Served at `/<key>.txt`; the value is public and means nothing without the file. */
const INDEXNOW_KEY = "a6914602614b0562fe777bf17776b7bc";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_PER_REQUEST = 10_000;

function authorised(request: Request): boolean {
  const secret = process.env.INDEXNOW_SECRET;
  if (!secret) return false;
  const header = request.headers.get("authorization") ?? "";
  return header === `Bearer ${secret}`;
}

async function sitemapUrls(): Promise<string[]> {
  const response = await fetch(`${siteUrl}/sitemap.xml`, { cache: "no-store" });
  if (!response.ok) throw new Error(`sitemap ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
}

function normalise(input: string): string | null {
  const value = input.trim();
  if (!value) return null;
  try {
    const url = new URL(value, siteUrl);
    if (url.origin !== new URL(siteUrl).origin) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (!process.env.INDEXNOW_SECRET) {
    return NextResponse.json(
      {
        error: "INDEXNOW_SECRET is not set on this deployment.",
        fix: "Add INDEXNOW_SECRET in Vercel, redeploy, then call this route with 'Authorization: Bearer <secret>'.",
      },
      { status: 503 },
    );
  }

  if (!authorised(request)) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let requested: string[] | undefined;
  try {
    const body = (await request.json()) as { urls?: unknown };
    if (Array.isArray(body.urls)) {
      requested = body.urls.filter((item): item is string => typeof item === "string");
    }
  } catch {
    /* empty body means "everything" */
  }

  let urls: string[];
  try {
    const source = requested?.length ? requested : await sitemapUrls();
    urls = source
      .map(normalise)
      .filter((url): url is string => Boolean(url))
      .slice(0, MAX_PER_REQUEST);
  } catch (error) {
    return NextResponse.json(
      { error: `Could not build the URL list: ${(error as Error).message}` },
      { status: 502 },
    );
  }

  const host = new URL(siteUrl).host;
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`,
      urlList: urls,
    }),
  });

  return NextResponse.json(
    {
      submitted: urls.length,
      endpointStatus: response.status,
      ok: response.status === 200 || response.status === 202,
    },
    { status: response.ok ? 200 : 502 },
  );
}

export async function GET() {
  return NextResponse.json(
    {
      usage: "POST this route with 'Authorization: Bearer $INDEXNOW_SECRET'. Body { urls: [...] } or {} for the whole sitemap.",
      key: INDEXNOW_KEY,
      keyLocation: `${siteUrl}/${INDEXNOW_KEY}.txt`,
      sitemap: `${siteUrl}/sitemap.xml`,
    },
    { status: 405 },
  );
}
