#!/usr/bin/env node
/**
 * Build every raster brand asset from one master.
 *
 *   node scripts/build-brand-assets.mjs
 *
 * Master: `assets/brand/logo.png` — the owner's artwork. There is no fallback on
 * purpose; a missing master should stop the build, not quietly regenerate the
 * site from an older logo.
 *
 * The artwork is a full horizontal lockup: an emblem (roof, snowflake, wall
 * unit, airflow swoosh) fused to a wordmark. That composition is right for a
 * press sheet and wrong for a 40 px header, so this script derives two assets
 * from it:
 *
 *   · **the emblem**, cropped out of the left third and with its trailing
 *     swoosh faded to transparent — the swoosh runs continuously into the
 *     wordmark, so a hard crop would look sliced. The fade is deliberate.
 *   · **the lockup**, trimmed but otherwise untouched, for places that have
 *     room to show the whole design.
 *
 * Two sharp constraints encoded here, both learned the hard way:
 *   · `composite()` rejects an input larger than the canvas — resize first.
 *   · an ICO built from flattened (no-alpha) PNGs fails the Next image build,
 *     so `.ensureAlpha()` is applied to every layer.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const brandDir = path.join(root, "public/brand");
/**
 * The master lives outside `public/`, so a 1.4 MB source image is not part of
 * the deployment. It is a build input, not an asset anyone should download.
 */
const masterDir = path.join(root, "assets/brand");
mkdirSync(brandDir, { recursive: true });

/**
 * The lockup's emblem ends around here in the source; tuned by inspection.
 * The roof's right vertex and the snowflake's outer lobes both sit just inside
 * this column, and the wordmark's first `A` begins just outside it.
 */
const EMBLEM_WIDTH_RATIO = 0.438;
/** How much of the emblem's right edge fades out, as a fraction of its width. */
const EDGE_FADE_RATIO = 0.15;
/**
 * The fade only applies below this fraction of the height. Above it the crop is
 * solid, because that is where the snowflake and the roof corner live — a
 * full-height fade washes them out. Below it there is nothing but the swoosh,
 * which has to be softened rather than sliced.
 */
const EDGE_FADE_TOP_RATIO = 0.44;
/** Emblem size inside an app-icon tile. */
const ICON_INSET = 0.9;
/** Rendered height of the emblem asset, in pixels (≈6× the 40 px header use). */
const MARK_HEIGHT = 200;

const WHITE = "#ffffff";
// Social card colours, kept in step with the tokens in app/globals.css
// (brand-600 bar, brand-50 card, ink-600 / ink-400 copy).
const OG_BG = "#eef9ff";
const OG_BAR = "#0776cc";
const OG_TEXT = "#4a5f7a";
const OG_TEXT_MUTED = "#8195b6";

function pickMaster() {
  const master = path.join(masterDir, "logo.png");
  if (!existsSync(master)) {
    console.error(
      "No master found. Expected assets/brand/logo.png (the owner's artwork).",
    );
    process.exit(1);
  }
  return master;
}

/**
 * Alpha mask for the emblem crop: opaque everywhere, then in the lower band only
 * a horizontal white→black gradient over the last `fadePx` columns.
 */
function fadeMask(width, height, fadePx, topY) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
       <defs>
         <linearGradient id="f" gradientUnits="userSpaceOnUse"
                         x1="${width - fadePx}" y1="0" x2="${width}" y2="0">
           <stop offset="0" stop-color="#ffffff"/>
           <stop offset="1" stop-color="#000000"/>
         </linearGradient>
       </defs>
       <rect width="${width}" height="${height}" fill="#ffffff"/>
       <rect x="${width - fadePx}" y="${topY}"
             width="${fadePx}" height="${height - topY}" fill="url(#f)"/>
     </svg>`,
  );
}

async function main() {
  const masterPath = pickMaster();
  const meta = await sharp(masterPath).metadata();
  console.log(`master : ${path.relative(root, masterPath)} (${meta.width}×${meta.height})`);

  // ── Lockup: trim only ────────────────────────────────────────────────────
  const lockup = await sharp(masterPath).trim({ threshold: 1 }).png().toBuffer();
  const lockupMeta = await sharp(lockup).metadata();
  const lw = lockupMeta.width ?? 1;
  const lh = lockupMeta.height ?? 1;
  console.log(`lockup : ${lw}×${lh}`);

  // ── Emblem: left crop + faded trailing edge ──────────────────────────────
  const emblemW = Math.min(Math.round(lw * EMBLEM_WIDTH_RATIO), lw);
  const cropped = await sharp(lockup)
    .extract({ left: 0, top: 0, width: emblemW, height: lh })
    .png()
    .toBuffer();

  const fadePx = Math.round(emblemW * EDGE_FADE_RATIO);
  const faded = await sharp(cropped)
    .composite([
      {
        input: fadeMask(emblemW, lh, fadePx, Math.round(lh * EDGE_FADE_TOP_RATIO)),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  // Trim the fade back to content, then scale to the shipping height.
  const emblemTrimmed = await sharp(faded).trim({ threshold: 1 }).png().toBuffer();
  const eMeta = await sharp(emblemTrimmed).metadata();
  const markH = MARK_HEIGHT;
  const markW = Math.round((markH * (eMeta.width ?? 1)) / (eMeta.height ?? 1));
  const mark = await sharp(emblemTrimmed)
    .resize(markW, markH, { fit: "inside" })
    .png()
    .toBuffer();
  console.log(`emblem : ${markW}×${markH} (crop ${emblemW}px, fade ${fadePx}px)`);

  // Palette-quantised PNG: this artwork is a 3D render, so a truecolour PNG is
  // several hundred KB for a 40 px asset. PNG8 keeps alpha and cuts ~80 %.
  const lean = (buf) => sharp(buf).png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 });
  writeFileSync(path.join(brandDir, "logo-mark.png"), await lean(mark).toBuffer());
  writeFileSync(
    path.join(brandDir, "logo-mark.webp"),
    await sharp(mark).webp({ quality: 82, alphaQuality: 100, effort: 6 }).toBuffer(),
  );

  // ── Tile: the emblem on a white plate ────────────────────────────────────
  // Used wherever the transparent emblem would disappear — the navy footer,
  // and anywhere the mark is a standalone avatar. Same plate as the app icon,
  // so the footer, the tab icon and a social avatar are visibly one system.
  const tileSize = 512;
  const tileArt = await sharp(mark)
    .resize(Math.round(tileSize * 0.88), null, { fit: "inside" })
    .png()
    .toBuffer();
  const tileArtMeta = await sharp(tileArt).metadata();
  const tilePlate = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${tileSize}" height="${tileSize}">
       <rect width="${tileSize}" height="${tileSize}" rx="${tileSize * 0.22}" fill="${WHITE}"/>
     </svg>`,
  );
  writeFileSync(
    path.join(brandDir, "logo-mark-tile.png"),
    await sharp(tilePlate)
      .composite([
        {
          input: tileArt,
          left: Math.round((tileSize - (tileArtMeta.width ?? 0)) / 2),
          top: Math.round((tileSize - (tileArtMeta.height ?? 0)) / 2),
        },
      ])
      .png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 })
      .toBuffer(),
  );

  // ── App icon tile: a favicon has to read on a light AND a dark tab bar, so
  //    the emblem sits on a white rounded plate rather than on transparency. ──
  const iconBase = 1024;
  const iconPlate = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${iconBase}" height="${iconBase}">
       <rect width="${iconBase}" height="${iconBase}" rx="${iconBase * 0.22}" fill="${WHITE}"/>
     </svg>`,
  );
  const iconArt = await sharp(mark)
    .resize(Math.round(iconBase * ICON_INSET), null, { fit: "inside" })
    .png()
    .toBuffer();
  const iconArtMeta = await sharp(iconArt).metadata();
  const iconTile = await sharp(iconPlate)
    .composite([
      {
        input: iconArt,
        left: Math.round((iconBase - (iconArtMeta.width ?? 0)) / 2),
        top: Math.round((iconBase - (iconArtMeta.height ?? 0)) / 2),
      },
    ])
    .png()
    .toBuffer();

  writeFileSync(path.join(root, "app/icon.png"), await sharp(iconTile).resize(192, 192).png({ palette: true, quality: 95, effort: 10 }).toBuffer());
  writeFileSync(
    path.join(root, "app/apple-icon.png"),
    await sharp(iconTile).resize(180, 180).flatten({ background: WHITE }).png({ palette: true, quality: 95, effort: 10 }).toBuffer(),
  );

  // ── favicon.ico: 32 + 48 only, both with alpha ───────────────────────────
  const sizes = [32, 48];
  const images = await Promise.all(
    sizes.map((size) =>
      sharp(iconTile).resize(size, size).ensureAlpha().png({ compressionLevel: 9 }).toBuffer(),
    ),
  );
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach((img, i) => {
    const at = i * 16;
    dir.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], at);
    dir.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], at + 1);
    dir.writeUInt8(0, at + 2);
    dir.writeUInt8(0, at + 3);
    dir.writeUInt16LE(1, at + 4);
    dir.writeUInt16LE(32, at + 6);
    dir.writeUInt32LE(img.length, at + 8);
    dir.writeUInt32LE(offset, at + 12);
    offset += img.length;
  });
  writeFileSync(path.join(root, "app/favicon.ico"), Buffer.concat([header, dir, ...images]));

  // ── Web lockups: the full artwork, for the header and footer ─────────────
  // The site used to pair the emblem with live text, which never matched the
  // wordmark's gradient and glow. These two files let the real lockup render at
  // header size: transparent for light surfaces, plated for dark ones.
  const webW = 1000;
  const webH = Math.round((webW * lh) / lw);
  const webArt = await sharp(lockup).resize(webW, webH).png().toBuffer();
  writeFileSync(
    path.join(brandDir, "logo-lockup.webp"),
    await sharp(webArt).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toBuffer(),
  );

  const platePad = Math.round(webW * 0.04);
  const lockupPlateW = webW + platePad * 2;
  const lockupPlateH = webH + platePad * 2;
  const lockupPlateRadius = Math.round(lockupPlateW * 0.055);
  const lockupPlate = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${lockupPlateW}" height="${lockupPlateH}">
       <rect width="${lockupPlateW}" height="${lockupPlateH}" rx="${lockupPlateRadius}" fill="${WHITE}"/>
     </svg>`,
  );
  writeFileSync(
    path.join(brandDir, "logo-lockup-plate.webp"),
    await sharp(lockupPlate)
      .composite([{ input: webArt, left: platePad, top: platePad }])
      .webp({ quality: 90, alphaQuality: 100, effort: 6 })
      .toBuffer(),
  );

  // ── Press lockup: the full composition, trimmed, on white ────────────────
  const pressW = 1000;
  const pressH = Math.round((pressW * lh) / lw);
  const pressArt = await sharp(lockup).resize(pressW, pressH).png().toBuffer();
  writeFileSync(
    path.join(brandDir, "logo-lockup.png"),
    await sharp({ create: { width: pressW, height: pressH, channels: 4, background: WHITE } })
      .composite([{ input: pressArt }])
      .png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 })
      .toBuffer(),
  );

  // ── OG card: light, because this artwork's wordmark is dark navy and would
  //    disappear on a dark card. ────────────────────────────────────────────
  const ogW = 1200;
  const ogH = 630;
  const ogArtW = 980;
  const ogArtH = Math.round((ogArtW * lh) / lw);
  const ogArt = await sharp(lockup).resize(ogArtW, ogArtH).png().toBuffer();
  const ogTop = Math.round((ogH - ogArtH) / 2) - 40;
  const ogSvg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ogW}" height="${ogH}">
       <rect width="${ogW}" height="${ogH}" fill="${OG_BG}"/>
       <rect width="${ogW}" height="10" fill="${OG_BAR}"/>
       <g font-family="system-ui,-apple-system,'Segoe UI',sans-serif"
          text-anchor="middle" fill="${OG_TEXT}" font-size="23" font-weight="600">
         <text x="${ogW / 2}" y="${ogTop + ogArtH + 62}">
           Air-cond service · Chemical wash · Repair · Installation
         </text>
         <text x="${ogW / 2}" y="${ogTop + ogArtH + 100}" fill="${OG_TEXT_MUTED}" font-size="20">
           Kuala Lumpur &amp; Selangor · www.alfazalaircare.com
         </text>
       </g>
     </svg>`,
  );
  writeFileSync(
    path.join(root, "public/og-image.png"),
    await sharp(ogSvg)
      .composite([{ input: ogArt, left: Math.round((ogW - ogArtW) / 2), top: Math.max(12, ogTop) }])
      .png({ palette: true, quality: 92, effort: 10, compressionLevel: 9 })
      .toBuffer(),
  );

  const outputs = [
    "public/brand/logo-mark.png",
    "public/brand/logo-mark.webp",
    "public/brand/logo-mark-tile.png",
    "public/brand/logo-lockup.webp",
    "public/brand/logo-lockup-plate.webp",
    "public/brand/logo-lockup.png",
    "app/icon.png",
    "app/apple-icon.png",
    "app/favicon.ico",
    "public/og-image.png",
  ];
  console.log("");
  for (const file of outputs) {
    const bytes = readFileSync(path.join(root, file)).length;
    console.log(`  ${file.padEnd(36)} ${(bytes / 1024).toFixed(1)} KB`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
