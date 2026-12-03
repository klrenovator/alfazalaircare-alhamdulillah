/**
 * Colour-contrast gate for the logo-derived palette.
 *
 * The theme in app/globals.css is generated from the artwork, where the
 * "AIR CARE" blue is bright enough to look right but too light to carry white
 * text (4.18:1). Rather than eyeball which step is safe where, this script
 * reads the tokens straight out of the stylesheet and checks every pair the
 * components actually render. If someone re-samples the logo and lightens a
 * ramp, this fails before the build ships.
 *
 * Thresholds are WCAG 2.2 AA: 4.5:1 for body copy, 3:1 for large text and UI
 * borders, 7:1 where we promise comfortable long-form reading.
 */
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/--color-([a-z]+-\d{2,3}):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]),
);
// Shadcn-style aliases point at the same ramps; pull them out too.
for (const [, name, value] of [...css.matchAll(/--([a-z-]+):\s*(#[0-9a-fA-F]{6});/g)]) {
  if (!tokens[name]) tokens[name] = value;
}
// Tailwind defaults still in use for the hazard blocks, not declared in @theme.
tokens.white = "#ffffff";
tokens["amber-50"] ??= "#fffbeb";
tokens["amber-900"] ??= "#78350f";

const hex = (name) => {
  const v = tokens[name];
  if (!v) throw new Error(`unknown colour token: ${name}`);
  return v;
};

const luminance = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

const ratio = (a, b) => {
  const [hi, lo] = [luminance(hex(a)), luminance(hex(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** [foreground, background, minimum ratio, where it appears] */
const pairs = [
  ["ink-950", "white", 7, "body copy on white"],
  ["ink-600", "white", 4.5, "secondary copy on white"],
  ["ink-500", "white", 4.5, "muted copy / meta on white"],
  ["ink-700", "brand-50", 4.5, "note text on brand tint"],
  ["brand-900", "brand-50", 4.5, "note heading on brand tint"],
  ["brand-700", "white", 4.5, "links and eyebrows on white"],
  ["brand-700", "brand-50", 4.5, "links on brand tint"],
  ["brand-600", "white", 4.5, "brand button fill vs white page"],
  ["white", "brand-600", 4.5, "button label on brand-600"],
  ["white", "brand-700", 4.5, "button label on brand-700 (hover)"],
  ["white", "primary", 4.5, "default button (logo navy)"],
  ["primary-foreground", "primary", 4.5, "default button label"],
  ["cyan-700", "white", 4.5, "checkmarks and inline accents"],
  ["cyan-800", "cyan-50", 4.5, "cyan badge"],
  ["brand-300", "ink-950", 4.5, "hero eyebrow icons on navy"],
  ["ink-300", "ink-950", 4.5, "footer links on navy"],
  ["white", "ink-950", 7, "footer and hero copy on navy"],
  ["amber-900", "amber-50", 4.5, "hazard callout (kept warm on purpose)"],
  ["ink-200", "ink-950", 3, "borders on navy"],
];

let failed = 0;
const rows = pairs.map(([fg, bg, min, where]) => {
  const value = ratio(fg, bg);
  const pass = value >= min;
  if (!pass) failed++;
  return { pair: `${fg} on ${bg}`, ratio: value.toFixed(2), min, pass: pass ? "pass" : "FAIL", where };
});

console.table(rows);
console.log(failed ? `\n${failed} pair(s) below threshold` : `\nAll ${rows.length} pairs pass AA`);

// The banner is only visible from the hero, so keep it short and useful.
if (failed) process.exit(1);
