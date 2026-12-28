/**
 * Shared page-text helpers for the QA gates.
 *
 * Small on purpose: every gate needs to turn rendered HTML into text, links and
 * hreflang pairs, and three slightly different copies of that logic is how two
 * gates end up disagreeing about the same page.
 */

/** English UI phrases that must never appear on an MS or ZH page. */
export const LEAKS = [
  "Guides for this service",
  "Read this before you book a repair",
  "Guides for this kind of building",
  "Before you book in this area",
  "Guides worth reading first",
  "Read before you choose",
  "Guides for this system",
  "Read before you book",
  "Read the job before you book it",
  "More guides",
  "Related services and fixes",
  "In the same cluster",
  "Related problems",
  "Common problems this fixes",
  "What is included",
  "Common questions",
  "min read",
];

const ENTITIES = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#x27;": "'",
  "&#39;": "'",
  "&nbsp;": " ",
  "&mdash;": "—",
  "&ndash;": "–",
  "&hellip;": "…",
  "&rsquo;": "’",
  "&lsquo;": "‘",
  "&ldquo;": "“",
  "&rdquo;": "”",
};

export function decode(text) {
  return text.replace(/&[a-z#0-9]+;/gi, (entity) => ENTITIES[entity] ?? " ");
}

/** Visible text of an HTML fragment, tags and scripts removed. */
export function textOf(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

/** The `<main>` element, or the whole document if the page has none. */
export function mainOf(html) {
  return html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
}

/** Locale of a path as the site defines it: prefix, not slug. */
export function localeOf(path) {
  if (path === "/ms" || path.startsWith("/ms/")) return "ms";
  if (path === "/zh" || path.startsWith("/zh/")) return "zh";
  return "en";
}

/** hreflang alternates on a page, as `{ lang, href }` pairs. */
export function alternatesOf(html) {
  return [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/gi)]
    .map((tag) => ({
      lang: (tag[0].match(/hreflang="([^"]+)"/i) || [])[1],
      href: (tag[0].match(/href="([^"]+)"/i) || [])[1],
    }))
    .filter((entry) => entry.lang && entry.href);
}

/**
 * Every internal, non-hash link in a fragment, as `{ path, anchor }`.
 *
 * Relative hrefs resolve against the page they were found on, so `base` is the
 * page URL, not the site root — comparing `url.origin` against a full URL was
 * the bug that made every page look like an orphan on the first run.
 */
export function linksOf(fragment, pageUrl, site) {
  const pageOrigin = new URL(pageUrl).origin;
  const links = [];
  for (const match of fragment.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = decode(match[1]);
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      continue;
    }
    let url;
    try {
      url = new URL(href, pageUrl);
    } catch {
      continue;
    }
    if (url.origin !== pageOrigin && url.origin !== site) continue;
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (path.startsWith("/_next")) continue;
    if (/\.[a-z0-9]{2,4}$/i.test(path)) continue;
    links.push({ path, anchor: textOf(match[2]).slice(0, 90) });
  }
  return links;
}
