#!/usr/bin/env node
/**
 * Build every raster brand asset from one master.
 *
 *   node scripts/build-brand-assets.mjs
 *
 * Master priority:
 *   1. `public/brand/logo-source.png` — the artwork the owner supplies. Drop it
 *      in and re-run; nothing else needs to change.
 *   2. `public/brand/logo-source.svg` — the vector fallback, so the pipeline is
 *      never blocked on a file we do not have.
 *
 * Outputs (all regenerated, never hand-edited):
 *   public/brand/logo-mark.png     256²  square mark, transparent-ready
 *   public/brand/logo-mark.webp     256²  same, for modern browsers
 *   public/brand/logo-lockup.png   1200w  mark + wordmark, for OG/press use
 *   app/icon.png                    192²  browser tab
 *   app/apple-icon.png              180²  iOS home screen
 *   app/favicon.ico              32 + 48 multi-size ICO
 *   public/og-image.png        1200 × 630 social card
 *
 * Two constraints learned the hard way:
 *   · `sharp .extract()` fails if the region exceeds the image — resize first.
 *   · An ICO built from flattened (no-alpha) PNGs fails the Next image build,
 *     so `.ensureAlpha()` is applied to every layer.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const brandDir = path.join(root, "public/brand");
mkdirSync(brandDir, { recursive: true });

/** Fraction of the mark's width that the glyph occupies inside the tile. */
const MARK_WIDTH_RATIO = 0.4;

const pngMaster = path.join(brandDir, "logo-source.png");
const svgMaster = path.join(brandDir, "logo-source.svg");
const masterPath = existsSync(pngMaster) ? pngMaster : svgMaster;

if (!existsSync(masterPath)) {
  console.error("No master found. Expected public/brand/logo-source.png (or .svg).");
  process.exit(1);
}

/**
 * The wordmark is set as live text in the site header, but the lockup and the
 * OG card need it baked in. These are the only two places type is rasterised.
 */
function lockupSvg(markBuffer, markWidth = 168) {
  const b64 = markBuffer.toString("base64");
  const totalW = markWidth + 34 + 700;
  const h = markWidth + 56;
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${h}">
  <rect width="${totalW}" height="${h}" fill="#ffffff"/>
  <image x="0" y="28" width="${markWidth}" height="${markWidth}"
         href="data:image/png;base64,${b64}"/>
  <g font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
    <text x="${markWidth + 34}" y="${28 + markWidth * 0.52}"
          font-size="${markWidth * 0.44}" font-weight="800" fill="#06121f"
          letter-spacing="-0.5">ALFAZAL</text>
    <text x="${markWidth + 34}" y="${28 + markWidth * 0.52 + markWidth * 0.3}"
          font-size="${markWidth * 0.2}" font-weight="650" fill="#1457e1"
          letter-spacing="1.6">AIR CARE</text>
    <text x="${markWidth + 34}" y="${28 + markWidth * 0.52 + markWidth * 0.56}"
          font-size="${markWidth * 0.105}" font-weight="600" fill="#8294b0"
          letter-spacing="1.8">AIR-COND SPECIALISTS · KLANG VALLEY</text>
  </g>
</svg>`);
}

function ogSvg(markBuffer) {
  const b64 = markBuffer.toString("base64");
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#06121f"/>
      <stop offset="0.55" stop-color="#0b2d4f"/>
      <stop offset="1" stop-color="#0f766e"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="90" r="260" fill="#1b6ef5" opacity="0.16"/>
  <circle cx="180" cy="560" r="220" fill="#0f766e" opacity="0.2"/>
  <image x="80" y="86" width="132" height="132"
         href="data:image/png;base64,${b64}"/>
  <g font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
    <text x="80" y="292" font-size="62" font-weight="800" fill="#ffffff"
          letter-spacing="-1.6">ALFAZAL AIR CARE</text>
    <text x="80" y="356" font-size="27" font-weight="500" fill="#bfe3ff">
      Air-cond service, chemical wash, repair &amp; installation
    </text>
    <text x="80" y="400" font-size="25" font-weight="500" fill="#ffffff" opacity="0.62">
      Kuala Lumpur · Selangor · Same-day slots
    </text>
    <text x="80" y="536" font-size="21" font-weight="600" fill="#8ecdff"
          letter-spacing="2.4">WWW.ALFAZALAIRCARE.COM</text>
  </g>
</svg>`);
}

async function main() {
  const meta = await sharp(masterPath).metadata();
  console.log(`master: ${path.relative(root, masterPath)} ${meta.width}×${meta.height}`);

  // ── The square mark ───────────────────────────────────────────────────────
  // Trim to content, pad to a square, then render at 512 and downsample so the
  // 256 and 192 versions stay crisp rather than aliased.
  const trimmed = await sharp(masterPath).trim({ threshold: 8 }).png().toBuffer();
  const tMeta = await sharp(trimmed).metadata();
  const side = Math.max(tMeta.width ?? 1, tMeta.height ?? 1);
  const square = await sharp(trimmed)
    .resize({
      width: Math.round(side * (1 / MARK_WIDTH_RATIO)),
      height: Math.round(side * (1 / MARK_WIDTH_RATIO)),
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .extend({
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const mark512 = await sharp(square)
    .resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  writeFileSync(path.join(brandDir, "logo-mark.png"), await sharp(mark512).resize(256, 256).png().toBuffer());
  writeFileSync(
    path.join(brandDir, "logo-mark.webp"),
    await sharp(mark512).resize(256, 256).webp({ quality: 88 }).toBuffer(),
  );
  writeFileSync(path.join(root, "app/icon.png"), await sharp(mark512).resize(192, 192).png().toBuffer());
  writeFileSync(
    path.join(root, "app/apple-icon.png"),
    await sharp(mark512)
      .resize(180, 180)
      .flatten({ background: "#06121f" })
      .png()
      .toBuffer(),
  );

  // ── favicon.ico: 32 + 48 only, both with alpha ────────────────────────────
  const icoPng = async (size) =>
    sharp(mark512).resize(size, size).ensureAlpha().png({ compressionLevel: 9 }).toBuffer();

  const sizes = [32, 48];
  const images = await Promise.all(sizes.map(icoPng));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);

  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach((img, i) => {
    const at = i * 16;
    dir.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], at);
    dir.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], at + 1);
    dir.writeUInt8(0, at + 2); // palette
    dir.writeUInt8(0, at + 3); // reserved
    dir.writeUInt16LE(1, at + 4); // planes
    dir.writeUInt16LE(32, at + 6); // bpp
    dir.writeUInt32LE(img.length, at + 8);
    dir.writeUInt32LE(offset, at + 12);
    offset += img.length;
  });
  writeFileSync(path.join(root, "app/favicon.ico"), Buffer.concat([header, dir, ...images]));

  // ── Lockup + OG card (type baked in, mark reused) ─────────────────────────
  const markForLockup = await sharp(mark512).resize(336, 336).png().toBuffer();
  writeFileSync(
    path.join(brandDir, "logo-lockup.png"),
    await sharp(lockupSvg(markForLockup, 168)).png().toBuffer(),
  );
  writeFileSync(
    path.join(root, "public/og-image.png"),
    await sharp(ogSvg(markForLockup)).png({ compressionLevel: 9 }).toBuffer(),
  );

  for (const file of [
    "public/brand/logo-mark.png",
    "public/brand/logo-mark.webp",
    "public/brand/logo-lockup.png",
    "app/icon.png",
    "app/apple-icon.png",
    "app/favicon.ico",
    "public/og-image.png",
  ]) {
    const bytes = readFileSync(path.join(root, file)).length;
    console.log(`  ${file.padEnd(34)} ${(bytes / 1024).toFixed(1)} KB`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
