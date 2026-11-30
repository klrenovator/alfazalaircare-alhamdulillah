# Brand assets

Everything raster is generated. Nothing in `app/` or `public/` is hand-edited, so
the tab icon, the header mark and the social card can never drift apart.

## Adding or replacing the logo

1. Put the artwork at **`public/brand/logo-source.png`** (square-ish, at least
   1024 px on the long edge, transparent background preferred).
2. Run:

   ```bash
   node scripts/build-brand-assets.mjs
   ```

That is the whole process. The script prefers `logo-source.png` and falls back to
`logo-source.svg`, so the pipeline is never blocked on a file that has not arrived
yet.

## What it produces

| File | Size | Used by |
| --- | --- | --- |
| `public/brand/logo-mark.png` | 256² | header / footer mark via `LogoMark` |
| `public/brand/logo-mark.webp` | 256² | reserved for `next/image` format negotiation |
| `public/brand/logo-lockup.png` | 1200w | press, invoices, anywhere the wordmark must be baked in |
| `app/icon.png` | 192² | browser tab |
| `app/apple-icon.png` | 180² | iOS home screen (flattened onto navy — iOS does not honour transparency) |
| `app/favicon.ico` | 32 + 48 | legacy browsers, multi-size ICO |
| `public/og-image.png` | 1200 × 630 | Open Graph / Twitter card |

## Decisions behind it

- **The wordmark stays live text.** `ALFAZAL AIR CARE` and the trilingual tagline
  are rendered as text in the header, so they stay selectable, translatable and
  legible at any zoom. Only the mark is an image.
- **One master, many sizes.** The mark is rendered once at 512² and downsampled,
  because downsampling is sharper than rendering each derivative from the vector
  at small sizes.
- **`app/icon.svg` was removed** so the generated PNG owns the tab icon. Two icon
  files in `app/` is a race the framework wins silently and inconsistently.
- **`/brand` is in the middleware `PASSTHROUGH` list.** Without it the locale
  rewrite swallows the path and the mark 404s in production while working in dev.
- **The ICO is 32 + 48 only.** Larger layers add bytes nobody requests, and a
  flattened (alpha-less) layer fails the Next image build — `.ensureAlpha()` is
  applied to every layer for that reason.
