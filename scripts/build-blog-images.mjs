#!/usr/bin/env node
/**
 * Normalise the generated blog photographs.
 *
 *   node scripts/build-blog-images.mjs
 *
 * Generated art arrives at whatever size the model chose (currently 1408×768).
 * Every post image on the site is 1200 × 630 — the Open Graph / Twitter card
 * ratio — so one file serves the hero, the card thumbnail and the social
 * preview without three crops to keep in sync.
 *
 * Sources live in `public/blog/raw/` and are deleted after conversion: they are
 * 2–3 MB each and nothing needs them once the JPEG exists.
 */
import { readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const rawDir = path.join(process.cwd(), "public/blog/raw");
const outDir = path.join(process.cwd(), "public/blog");

let sources = [];
try {
  sources = readdirSync(rawDir).filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
} catch {
  console.log("No public/blog/raw directory — nothing to convert.");
  process.exit(0);
}

if (sources.length === 0) {
  console.log("No raw images to convert.");
  process.exit(0);
}

let total = 0;
for (const file of sources) {
  const slug = file.replace(/\.(png|jpe?g|webp)$/i, "");
  const target = path.join(outDir, `${slug}.jpg`);
  await sharp(path.join(rawDir, file))
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(target);
  const bytes = statSync(target).size;
  total += bytes;
  console.log(`  ${slug}.jpg  ${(bytes / 1024).toFixed(0)} KB`);
  rmSync(path.join(rawDir, file));
}

console.log(`\n${sources.length} images · ${(total / 1024).toFixed(0)} KB total · ${WIDTH}×${HEIGHT}`);
