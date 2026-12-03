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
| `public/brand/logo-lockup.webp` | 1000 × 317 | **the header** and the mobile menu — the full artwork, transparent |
| `public/brand/logo-lockup-plate.webp` | 1080 × 397 | **the footer** and any dark surface — the same lockup on a rounded white plate |
| `public/brand/logo-mark.png` | 281 × 200 | emblem only (`LogoMark`) for tight/square contexts |
| `public/brand/logo-mark.webp` | 281 × 200 | same, WebP, ~20 % smaller for the image optimiser |
| `public/brand/logo-mark-tile.png` | 512² | emblem on a white plate, where a square is required |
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
- **The header shows the artwork, not an approximation of it.** An earlier build
  paired the emblem with live text set in Manrope, which never matched the
  wordmark's gradient and bevel and read as a different (and wrong-coloured)
  logo. `logo-lockup.webp` is the owner's composition at header size, so the
  wordmark, the airflow swoosh and the tagline pill all render exactly as drawn.
  The localised tagline survives as real text under the lockup in the footer,
  where there is room for it.
- **The lockup is not recoloured for dark surfaces.** The wordmark is navy and
  would vanish on the footer, so the plated variant seats the identical artwork
  on the same rounded white plate the emblem tile uses, rather than inverting
  tones that exist only for light backgrounds.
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

## The site palette is sampled from this artwork

`app/globals.css` no longer carries an independently invented blue. A k-means
pass over `public/brand/logo.png` returns the artwork's own colours —
`#010c39`, `#02174d`, `#07296b`, `#073d93`, `#055aba`, `#077ee5`, `#05a2f6`,
`#23cbf9`, `#68e4fa`, plus the chrome greys `#ccdae8` / `#7d91ad`. That is one
continuous azure→cyan sweep sitting on a very dark navy-indigo, so the theme is
three ramps and nothing else:

| Ramp | Role |
| --- | --- |
| `brand` | the blues — buttons, links, eyebrows, glows, gradients |
| `ink` | the navy the artwork's shadows sit on — body text, dark sections, borders |
| `cyan` | the swoosh highlight — checkmarks, small accents, badges |

Two steps are load-bearing and should not be lightened casually:

- **`brand-600` is one step deeper than the logo's `#077ee5`.** The artwork's
  blue only reaches 4.18:1 against white, so solid fills use `#0776cc` (4.70:1)
  and the brighter `#05a2f6` stays for icons, glows and gradients, where no text
  sits on top.
- **`brand-700` (`#0568ad`) is the text blue** on white and on `brand-50`
  (5.85:1 and 5.47:1), which is what makes 12–13 px links safe.

`npm run qa:contrast` parses the tokens out of the stylesheet and checks every
foreground/background pair the components actually render, so a future
re-sample of the logo cannot quietly push copy below WCAG AA.

### Amber is deliberate, and only for hazards

Safety copy — switch the unit off at the breaker, burning smell, electrical
risk — keeps the warm `amber` treatment. A warning dyed in the logo's blue reads
as an ordinary note next to the other blue notes, and the whole point of a
hazard callout is that it looks unlike everything else. Everything that used
amber merely as decoration or as an information tint (quotation caveats,
"not included in this estimate" notes, Popular pills, the utility-bar star) is
now brand blue.
