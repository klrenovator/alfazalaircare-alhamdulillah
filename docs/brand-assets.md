# Brand assets

Everything raster is generated from one master file. Nothing in `app/` or
`public/brand/` is hand-edited, so the tab icon, the header mark, the footer mark
and the social card can never drift apart.

## The master

`public/brand/logo.png` — the owner's artwork, 2172 × 724, transparent PNG.

It is the **full lockup**: the 3D emblem (roof, snowflake, window, wall unit and
airflow swoosh) fused to the `AL-FAZAL / AIR CARE` wordmark and the tagline pill.
Do not trim, recolour or re-export it. Replace it and re-run the script.

## Adding or replacing the logo

1. Drop the new artwork at **`public/brand/logo.png`**, transparent, at least
   2000 px on the long edge.
2. Run:

   ```bash
   npm run brand
   ```

The script has no fallback master on purpose: if `logo.png` is missing it stops
and says so, rather than silently regenerating the site from an older logo.

## What it produces

| File | Size | Used by |
| --- | --- | --- |
| `public/brand/logo-mark.png` | 281 × 200 | header + footer mark on light surfaces (`LogoMark`) |
| `public/brand/logo-mark.webp` | 281 × 200 | same, WebP, ~20 % smaller for the image optimiser |
| `public/brand/logo-mark-tile.png` | 512² | footer and any dark surface — emblem on a white plate |
| `public/brand/logo-lockup.png` | 1000w | press, invoices, anywhere the wordmark must be baked in (on white) |
| `app/icon.png` | 1024² | browser tab, PWA, Android home screen |
| `app/apple-icon.png` | 180² | iOS home screen (flattened onto white — iOS does not honour transparency) |
| `app/favicon.ico` | 32 + 48 | legacy browsers, multi-size ICO |
| `public/og-image.png` | 1200 × 630 | Open Graph / Twitter card |

## Decisions behind it

- **The mark is a crop, not a square.** The swoosh runs continuously under
  `AL-FAZAL`, so there is no seam to cut on. The emblem is taken from the left
  44.5 % of the lockup and the trailing swoosh is faded out over 86 px with an
  alpha mask — it dissolves instead of being sliced off.
- **The mark keeps the artwork's own ratio.** 281:200, not a square. Squeezing it
  into a 40 × 40 box would leave the emblem about 29 px wide and muddy; rendered
  at the natural ratio it is 56 × 40 and stays crisp.
- **The wordmark stays live text.** `AL-FAZAL AIR CARE` and the trilingual tagline
  are text in the header, so they stay selectable, translatable and legible at
  any zoom. Only the emblem is an image.
- **Dark surfaces get a white plate, not a recolour.** The roof face of the
  emblem is dark navy and disappears against the footer. `logo-mark-tile.png`
  seats the same emblem on the same rounded white plate the app icon uses, so
  footer, tab icon and any social avatar read as one family.
- **The OG card is light.** The wordmark is dark navy, so a dark social card
  would bury it.
- **`app/icon.svg` was removed** so the generated PNG owns the tab icon. Two icon
  files in `app/` is a race the framework wins silently and inconsistently.
- **`/brand` is in the middleware `PASSTHROUGH` list.** Without it the locale
  rewrite swallows the path and the mark 404s in production while working in dev.
- **PNGs are palette-quantised** (`quality: 92`, `effort: 10`). A truecolour 3D
  render at 512 px costs ~245 KB; the same asset quantised is ~25 KB with no
  visible banding on this artwork.
- **The ICO is 32 + 48 only.** Larger layers add bytes nobody requests, and a
  flattened (alpha-less) layer fails the Next image build — `.ensureAlpha()` is
  applied to every layer for that reason.
