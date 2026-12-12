/**
 * Gate: the installation discount ladder.
 *
 * This is the one number on the site that a customer will check with a
 * calculator in their hand, so it is tested rather than trusted: every tier
 * boundary the brief names, the brief's own worked example, a mixed wall +
 * cassette project, and the rule that materials are never discounted.
 *
 * The TypeScript module is compiled to a temporary directory first so this gate
 * exercises the same code the site ships, not a copy of it.
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { rmSync } from "node:fs";

const OUT = "/tmp/qa-installation-pricing";
rmSync(OUT, { recursive: true, force: true });
execFileSync(
  "npx",
  [
    "tsc",
    "lib/pricing/installation.ts",
    "--outDir",
    OUT,
    "--module",
    "commonjs",
    "--target",
    "es2022",
    "--moduleResolution",
    "node",
    "--resolveJsonModule",
    "--esModuleInterop",
    "--skipLibCheck",
  ],
  { stdio: "pipe" },
);

const require = createRequire(import.meta.url);
const { quoteInstallation, installationTierFor, installationRates, installationTiers } = require(
  `${OUT}/installation.js`,
);

const failures = [];
let checks = 0;

function check(label, actual, expected) {
  checks += 1;
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failures.push(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

/* ── 1. The ladder matches the approved table ─────────────────────────────── */

check(
  "tiers",
  installationTiers.map((t) => [t.min, t.max, t.discountPercent]),
  [
    [1, 4, 0],
    [5, 9, 5],
    [10, 19, 10],
    [20, 49, 15],
    [50, 99, 20],
    [100, null, 25],
  ],
);

check(
  "rates",
  installationRates.map((r) => [r.type, r.band, r.price]),
  [
    ["wall", "1.0–1.5 HP", 360],
    ["wall", "2.0–2.5 HP", 420],
    ["wall", "3.0–3.5 HP", 460],
    ["cassette", "1.0–1.5 HP", 390],
    ["cassette", "2.0–2.5 HP", 450],
    ["cassette", "3.0–3.5 HP", 520],
    ["cassette", "4.0–4.5 HP", 580],
    ["cassette", "5.0–6.0 HP", 650],
  ],
);

/* ── 2. Tier boundaries, exactly as the brief lists them ──────────────────── */

for (const [units, percent] of [
  [0, 0],
  [1, 0],
  [4, 0],
  [5, 5],
  [9, 5],
  [10, 10],
  [19, 10],
  [20, 15],
  [49, 15],
  [50, 20],
  [99, 20],
  [100, 25],
  [250, 25],
]) {
  check(`tier at ${units} units`, installationTierFor(units).discountPercent, percent);
}

/* ── 3. The brief's worked example ───────────────────────────────────────── */

const example = quoteInstallation({
  lines: [{ rateId: "wall-1-0-1-5", quantity: 10 }],
  additionalCharge: 500,
});
check("example units", example.units, 10);
check("example installation charge", example.eligibleSubtotal, 3600);
check("example discount", example.discountAmount, 360);
check("example discounted installation", example.discountedSubtotal, 3240);
check("example total", example.total, 3740);
check("example is not 10% of the bill", example.total === 3740 && example.total !== 3690, true);

/* ── 4. Mixed wall + cassette counts as one project ──────────────────────── */

const mixed = quoteInstallation({
  lines: [
    { rateId: "wall-1-0-1-5", quantity: 3 },
    { rateId: "cassette-2-0-2-5", quantity: 7 },
  ],
});
check("mixed units", mixed.units, 10);
check("mixed installation charge", mixed.eligibleSubtotal, 4230);
check("mixed discount", mixed.discountAmount, 423);
check("mixed discounted installation", mixed.discountedSubtotal, 3807);

/* ── 5. Materials are never discounted, and never in the tier count ──────── */

const withExtras = quoteInstallation({
  lines: [{ rateId: "cassette-5-0-6-0", quantity: 5 }],
  additionalCharge: 1500,
});
check("extras units", withExtras.units, 5);
check("extras discount is 5% of installation only", withExtras.discountAmount, 162.5);
check("extras total adds materials after the discount", withExtras.total, 4587.5);

/* ── 6. Edge cases ───────────────────────────────────────────────────────── */

check("empty project", quoteInstallation({ lines: [] }).total, 0);
check("unknown rate is ignored", quoteInstallation({ lines: [{ rateId: "nope", quantity: 4 }] }).units, 0);
verseQuantity();
function verseQuantity() {
  const q = quoteInstallation({
    lines: [
      { rateId: "wall-3-0-3-5", quantity: 100 },
      { rateId: "cassette-4-0-4-5", quantity: 101 },
    ],
    additionalCharge: 1250.555,
  });
  check("100+ project units", q.units, 201);
  check("100+ discount percent", q.discountPercent, 25);
  check("100+ money rounded to 2dp", q.total, Math.round(q.total * 100) / 100);
  check("negative quantity is dropped", quoteInstallation({ lines: [{ rateId: "wall-1-0-1-5", quantity: -3 }] }).units, 0);
}

/* ── Report ──────────────────────────────────────────────────────────────── */

if (failures.length) {
  console.log(`INSTALLATION PRICING: ${failures.length} FAILURE(S) of ${checks} checks`);
  for (const f of failures) console.log("  " + f);
  process.exit(1);
}
console.log(`INSTALLATION PRICING: PASS — ${checks} checks, 6 tiers, 8 rates, mixed fleet and materials`);
