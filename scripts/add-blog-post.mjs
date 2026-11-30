#!/usr/bin/env node
/**
 * Append a blog post to lib/content/blog.ts from a JSON file.
 *
 *   node scripts/add-blog-post.mjs content/post.json
 *
 * The JSON shape is the BlogPost type minus the TypeScript wrapping. Keeping
 * posts in JSON for authoring means a 1,200-word trilingual post is written as
 * data and formatting is never a source of build errors.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [, , input] = process.argv;
if (!input) {
  console.error("usage: node scripts/add-blog-post.mjs <post.json>");
  process.exit(1);
}

const post = JSON.parse(readFileSync(input, "utf8"));
const q = (value) => JSON.stringify(value);
const LOCALES = ["en", "ms", "zh"];

function toTypeScript(p) {
  const out = [];
  out.push("  {");
  out.push(`    slug: ${q(p.slug)},`);
  out.push(`    categoryKey: ${q(p.categoryKey)},`);
  out.push(
    `    category: { en: ${q(p.category.en)}, ms: ${q(p.category.ms)}, zh: ${q(p.category.zh)} },`,
  );
  out.push("    title: {");
  for (const locale of LOCALES) out.push(`      ${locale}: ${q(p.title[locale])},`);
  out.push("    },");
  out.push("    excerpt: {");
  for (const locale of LOCALES) out.push(`      ${locale}: ${q(p.excerpt[locale])},`);
  out.push("    },");
  out.push(`    date: ${q(p.date)},`);
  out.push(`    readingMinutes: ${p.readingMinutes},`);
  out.push("    body: {");
  for (const locale of LOCALES) {
    out.push(`      ${locale}: [`);
    for (const section of p.body[locale]) {
      out.push("        {");
      out.push(`          heading: ${q(section.heading)},`);
      out.push("          paragraphs: [");
      for (const paragraph of section.paragraphs) {
        out.push(`            ${q(paragraph)},`);
      }
      out.push("          ],");
      out.push("        },");
    }
    out.push("      ],");
  }
  out.push("    },");
  if (p.related) {
    out.push("    related: {");
    out.push(`      services: [${p.related.services.map(q).join(", ")}],`);
    out.push(`      problems: [${p.related.problems.map(q).join(", ")}],`);
    out.push("    },");
  }
  out.push("  },");
  return out.join("\n");
}

const target = path.join(process.cwd(), "lib/content/blog.ts");
const source = readFileSync(target, "utf8");

if (source.includes(`slug: "${post.slug}"`)) {
  console.error(`Post ${post.slug} already exists — refusing to duplicate.`);
  process.exit(1);
}

const close = source.lastIndexOf("\n];");
if (close === -1) {
  console.error("Could not find the closing of the posts array.");
  process.exit(1);
}

writeFileSync(
  target,
  `${source.slice(0, close)}\n${toTypeScript(post)}${source.slice(close)}`,
);

const words = (locale) =>
  post.body[locale]
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

console.log(
  `added ${post.slug} — en ${words("en")} words, ms ${words("ms")} words, zh ${post.body.zh
    .flatMap((section) => [section.heading, ...section.paragraphs])
    .join("")
    .replace(/[^\u4e00-\u9fff]/g, "").length} CJK chars`,
);
