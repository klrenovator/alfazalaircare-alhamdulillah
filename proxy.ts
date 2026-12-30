import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, localeMeta, locales, type Locale } from "@/lib/i18n/config";
import { routes, type RouteKey } from "@/lib/i18n/routes";
import { categories, posts } from "@/lib/content/blog";
import { problems, services } from "@/lib/content";
import { liveTools } from "@/lib/tools/registry";

/**
 * Locale routing (Next 16 `proxy` — the file used to be `middleware.ts`).
 *
 * The whole site is statically generated under `/[locale]/…`. English is the
 * default and must live at the root (`/`, `/services`, `/pricing`) so that we
 * keep the existing URL equity and every English URL stays clean.
 *
 * This proxy does two things:
 *  1. `/about`  → internal rewrite → `/en/about`   (URL stays `/about`)
 *  2. `/en/about` → 308 redirect → `/about`        (one canonical form only)
 *
 * Everything else (assets, /api, /sitemap.xml, /robots.txt) passes through.
 */

/** Paths that must never be rewritten or redirected. */
const PASSTHROUGH = [
  "/api",
  "/_next",
  "/_vercel",
  "/sitemap.xml",
  "/robots.txt",
  "/manifest.webmanifest",
  "/icon.svg",
  "/apple-icon.png",
  "/favicon.ico",
  "/og-image.png",
  "/brand",
  "/icon.png",
  "/images",
  "/fonts",
];

/**
 * Anything with a file extension is an asset, not a page.
 *
 * No page URL on this site contains a dot, so this is unambiguous — and it is
 * what makes `/blog/<slug>.jpg` work. Without it the rewrite sends the image to
 * `/en/blog/<slug>.jpg`, which does not exist, and every post image 404s in
 * production while the files sit happily in `public/`.
 */
const STATIC_FILE = /\.(?:jpg|jpeg|png|webp|avif|gif|svg|ico|txt|xml|json|webmanifest|woff2?|ttf|otf|mp4|webm|pdf)$/i;

/** Every English URL that actually exists, so we do not rewrite junk. */
function englishPaths(): Set<string> {
  const set = new Set<string>();
  const add = (value: string) => {
    if (value) set.add(`/${value}`);
  };

  for (const key of Object.keys(routes) as RouteKey[]) {
    // `blogCategory` is a prefix; the real URLs are emitted below.
    if (key === "blogCategory") continue;
    add(routes[key].en);
  }
  for (const category of categories) {
    add(`${routes.blogCategory.en}/${category.key}`);
  }
  for (const post of posts) {
    add(`blog/${post.slug}`);
  }
  // Services and problems are already covered by the route dictionary, but
  // keeping these loops makes the set resilient if data and routes drift.
  for (const service of services) add(routes[service.route].en);
  for (const problem of problems) add(routes[problem.route].en);

  // Search is not a `routes` key (it takes a query string, is noindex, and is
  // rendered per request), so its English path is listed explicitly.
  add("search");

  // Calculators: the hub plus one page per live tool. Slugs are identical in
  // every locale, so only the English paths need to be listed here.
  add("aircon-calculators");
  for (const tool of liveTools) add(`tools/${tool.slug}`);

  return set;
}

const EN_PATHS = englishPaths();

/**
 * `Content-Language` tells caches and crawlers which language variant a
 * response belongs to, independently of the `hreflang` links in the head.
 * Cheap to send, and it makes the three locale trees unambiguous at the HTTP
 * level for anything that reads headers rather than HTML.
 */
function withLanguage<T extends NextResponse>(response: T, locale: Locale): T {
  response.headers.set("Content-Language", localeMeta[locale].htmlLang);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (STATIC_FILE.test(pathname)) return NextResponse.next();

  if (PASSTHROUGH.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return NextResponse.next();
  }

  /*
   * Case is not a synonym for a different page.
   *
   * `/Services` and `/Pricing` are what people type when they share a link from
   * a phone keyboard that autocapitalises, or when a print piece sets the URL in
   * a headline. Next resolves paths case-sensitively, so both returned a 404 —
   * a dead end on a URL that clearly means something. Every page slug on this
   * site is lowercase by construction, so collapsing the whole path is safe;
   * the query string is preserved and the redirect is permanent.
   */
  if (pathname !== pathname.toLowerCase()) {
    const lower = pathname.toLowerCase();
    return NextResponse.redirect(new URL(`${lower}${search}`, request.url), 308);
  }

  // A bare category prefix (`/blog/topic`) is a prefix, not a page. Send it to
  // the blog index rather than letting it 404 — a truncated URL is a real thing
  // people do, and a permanent redirect is the honest answer.
  const barePrefix = (["en", "ms", "zh"] as const).find(
    (locale) =>
      pathname ===
      `${locale === defaultLocale ? "" : `/${locale}`}/${routes.blogCategory[locale]}`,
  );
  if (barePrefix) {
    const target = new URL(
      `${barePrefix === defaultLocale ? "" : `/${barePrefix}`}/${routes.blog[barePrefix]}${search}`,
      request.url,
    );
    return NextResponse.redirect(target, 308);
  }

  // ── Locale prefixes ───────────────────────────────────────────────────────
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];

  if (first && (locales as readonly string[]).includes(first)) {
    // `/en/...` is a duplicate of the root — redirect permanently.
    if (first === defaultLocale) {
      const rest = segments.slice(1).join("/");
      const target = new URL(`/${rest}${search}`, request.url);
      return NextResponse.redirect(target, 308);
    }
    return withLanguage(NextResponse.next(), first as Locale);
  }

  // Non-English locales are served directly by `/[locale]` — nothing to do.
  if (pathname === "/" || pathname === "") {
    return withLanguage(
      NextResponse.rewrite(new URL(`/${defaultLocale}`, request.url)),
      defaultLocale,
    );
  }

  // ── Root-level English URLs ───────────────────────────────────────────────
  const normalised = pathname.replace(/\/+$/, "") || "/";
  if (EN_PATHS.has(normalised)) {
    return withLanguage(
      NextResponse.rewrite(new URL(`/${defaultLocale}${normalised}${search}`, request.url)),
      defaultLocale,
    );
  }

  // Unknown path: let the app render the 404 (rewritten to English so the
  // header/footer are present and the visitor can navigate away).
  const response = NextResponse.rewrite(
    new URL(`/${defaultLocale}${normalised}${search}`, request.url),
  );
  response.headers.set("x-alfazal-not-found", "1");
  return withLanguage(response, defaultLocale);
}

export const config = {
  matcher: [
    /*
     * Match everything except Next internals and files with an extension.
     * The explicit PASSTHROUGH list above still guards the important ones.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
