#!/usr/bin/env node
/**
 * Append sections to an existing blog post, per locale.
 *
 *   node scripts/append-blog-section.mjs <slug> <sections.json>
 *
 * sections.json: { "en": [{heading, paragraphs}], "ms": [...], "zh": [...] }
 *
 * Exists so a post can be deepened without being rewritten — the alternative
 * is deleting and re-adding it, which loses the array position.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [, , slug, input] = process.argv;
if (!slug || !input) {
  console.error("usage: node scripts/append-blog-section.mjs <slug> <sections.json>");
  process.exit(1);
}

const sections = JSON.parse(readFileSync(input, "utf8"));
const q = (value) => JSON.stringify(value);
const target = path.join(process.cwd(), "lib/content/blog.ts");
let source = readFileSync(target, "utf8");

const start = source.indexOf(`slug: "${slug}"`);
if (start === -1) {
  console.error(`Post ${slug} not found.`);
  process.exit(1);
}
const nextSlug = source.indexOf('slug: "', start + 10);
const end = nextSlug === -1 ? source.indexOf("\n];") : nextSlug;

let segment = source.slice(start, end);

// Work from the last locale backwards so earlier offsets stay valid.
for (const locale of ["zh", "ms", "en"]) {
  const list = sections[locale];
  if (!list?.length) continue;

  const marker = `\n      ${locale}: [`;
  const markerAt = segment.indexOf(marker);
  if (markerAt === -1) {
    console.error(`Could not find the ${locale} body array.`);
    process.exit(1);
  }
  const closeAt = segment.indexOf("\n      ],", markerAt);

  const block = list
    .map((section) =>
      [
        "",
        "        {",
        `          heading: ${q(section.heading)},`,
        "          paragraphs: [",
        ...section.paragraphs.map((paragraph) => `            ${q(paragraph)},`),
        "          ],",
        "        },",
      ].join("\n"),
    )
    .join("");

  // The array already ends with "}," — strip it so we can add siblings cleanly
  // only if the appended block is the first thing after it. Our block starts
  // with a newline and a full object, so a trailing comma is correct as-is.
  segment = `${segment.slice(0, closeAt)}${block}${segment.slice(closeAt)}`;
}

source = source.slice(0, start) + segment + source.slice(end);
writeFileSync(target, source);

const words = (locale) =>
  (sections[locale] ?? [])
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

console.log(
  `appended to ${slug} — +${words("en")} en, +${words("ms")} ms, +${words("zh")} zh`,
);
