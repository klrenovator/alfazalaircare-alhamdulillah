/**
 * Gate: the all-in estimator.
 *
 * One widget now answers every price question on the site — servicing, chemical
 * wash, chemical overhaul and installation, for wall-mounted splits and ceiling
 * cassettes, at every published capacity. That means one place can be wrong for
 * all of them, so the arithmetic is tested rather than trusted:
 *
 *   1. every base rate matches the owner's approved sheet
 *   2. the 5–25% ladder is identical across services and lands on the boundaries
 *   3. an overhaul is never discounted, at any quantity
 *   4. each cassette band maps to its own bulk band, overhaul row and install row
 *   5. the estimator's own arithmetic agrees with a calculator
 *   6. materials are listed and never discounted
 *
 * The TypeScript module is compiled to a temporary directory so this gate
 * exercises the code the site ships, not a copy of it. TypeScript does not
 * rewrite the `@/` path alias, so the emitted requires are repointed here.
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = "/tmp/qa-estimator";
const TSCONFIG = "/tmp/qa-estimator-tsconfig.json";
rmSync(OUT, { recursive: true, force: true });

// The module imports through the site's `@/` alias, which only a tsconfig
// understands. Compile with a throwaway config that maps it onto the repo.
writeFileSync(
  TSCONFIG,
  JSON.stringify(
    {
      compilerOptions: {
        outDir: OUT,
        module: "commonjs",
        target: "es2022",
        moduleResolution: "node",
        resolveJsonModule: true,
        esModuleInterop: true,
        skipLibCheck: true,
        baseUrl: ROOT,
        paths: { "@/*": ["./*"] },
      },
      files: [`${ROOT}/lib/pricing/estimator.ts`],
    },
    null,
    2,
  ),
);

execFileSync("npx", ["tsc", "-p", TSCONFIG], { stdio: "pipe" });

// TypeScript leaves the alias in the emitted requires; repoint them at the
// compiled siblings so Node can load the same code the site ships.
for (const file of readdirSync(OUT)) {
  if (!file.endsWith(".js")) continue;
  const path = `${OUT}/${file}`;
  const source = readFileSync(path, "utf8");
  const patched = source
    .replace(/require\("@\/lib\/pricing\/([^"]+)"\)/g, (_m, rest) => `require("./${rest}")`)
    .replace(/require\("@\/lib\/pricing"\)/g, 'require("./index")');
  if (patched !== source) writeFileSync(path, patched);
}

const require = createRequire(import.meta.url);

const { baseRate, discountFor, estimate, estimatorBands, installationAllowance, extraMaterials } =
  require(`${OUT}/estimator.js`);

const failures = [];
let checks = 0;

function check(label, actual, expected) {
  checks += 1;
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    failures.push(`${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

/* ── 1. The approved rates ───────────────────────────────────────────────── */

const WALL = ["w15", "w25", "w35"];
const CASSETTE = ["c15", "c25", "c35", "c40", "c50"];

const APPROVED = {
  servicing: { wall: [120, 140, 170], cassette: [160, 200, 230, 290, 340] },
  chemicalWash: { wall: [160, 210, 250], cassette: [190, 230, 270, 320, 370] },
  // Five bands on the sheet, five rows here: the heavier 5.0–6.0 band sits
  // RM 50 above 4.0–4.5 on the three visit prices (340 / 370 / 1,300 against
  // 290 / 320 / 1,250).
  chemicalOverhaul: { wall: [640, 780, 890], cassette: [780, 880, 1070, 1250, 1300] },
  installation: { wall: [360, 420, 460], cassette: [390, 450, 520, 580, 650] },
};

check("wall bands", estimatorBands.wall.map((b) => b.id), WALL);
check("cassette bands", estimatorBands.cassette.map((b) => b.id), CASSETTE);

for (const [service, bySystem] of Object.entries(APPROVED)) {
  check(
    `${service} wall rates`,
    WALL.map((band) => baseRate(service, "wall", band)),
    bySystem.wall,
  );
  check(
    `${service} cassette rates`,
    CASSETTE.map((band) => baseRate(service, "cassette", band)),
    bySystem.cassette,
  );
}

check("unknown band returns nothing", baseRate("installation", "wall", "nope"), null);

/* ── 2. The ladder, on every boundary ────────────────────────────────────── */

const BOUNDARIES = [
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
];

for (const [units, percent] of BOUNDARIES) {
  check(
    `installation ${units} units`,
    discountFor("installation", "wall", "w15", units).percent,
    percent,
  );
  check(
    `servicing wall ${units} units`,
    discountFor("servicing", "wall", "w15", units).percent,
    percent,
  );
  check(
    `servicing cassette ${units} units`,
    discountFor("servicing", "cassette", "c50", units).percent,
    percent,
  );
}

// Wall and cassette share one ladder, so a mixed project uses the same tier.
check("ladder is system-independent", discountFor("installation", "cassette", "c40", 20).percent, 15);

/* ── 3. An overhaul is never discounted ──────────────────────────────────── */

for (const units of [1, 5, 20, 100, 1000]) {
  check(`overhaul ${units} units not laddered`, discountFor("chemicalOverhaul", "wall", "w25", units), {
    percent: 0,
    laddered: false,
  });
  const row = estimate({ service: "chemicalOverhaul", system: "wall", bandId: "w25", units });
  check(`overhaul ${units} units per unit = published`, row.perUnit, 780);
  check(`overhaul ${units} units saved nothing`, row.saved, 0);
}

/* ── 4. The cassette 4.5 HP split ────────────────────────────────────────── */

// 4.0–4.5 and 5.0–6.0 are separate bands: the heavy one is RM 50 higher on the
// visit prices and RM 70 higher to install (RM 580 and RM 650).
check("cassette 4.0–4.5 servicing", baseRate("servicing", "cassette", "c40"), 290);
check("cassette 5.0–6.0 servicing", baseRate("servicing", "cassette", "c50"), 340);
check("cassette 4.0–4.5 wash", baseRate("chemicalWash", "cassette", "c40"), 320);
check("cassette 5.0–6.0 wash", baseRate("chemicalWash", "cassette", "c50"), 370);
check("cassette 5.0–6.0 overhaul", baseRate("chemicalOverhaul", "cassette", "c50"), 1300);
check("cassette 4.0–4.5 installation", baseRate("installation", "cassette", "c40"), 580);
check("cassette 5.0–6.0 installation", baseRate("installation", "cassette", "c50"), 650);
check("cassette 4.0–4.5 label", estimatorBands.cassette.find((b) => b.id === "c40").label, "4.0–4.5 HP");
check("cassette 5.0–6.0 label", estimatorBands.cassette.find((b) => b.id === "c50").label, "5.0–6.0 HP");

/* ── 5. The arithmetic, checked against a calculator ─────────────────────── */

const twenty = estimate({ service: "installation", system: "wall", bandId: "w15", units: 20 });
check("20 × wall install: base", twenty.basePerUnit, 360);
check("20 × wall install: percent", twenty.discountPercent, 15);
check("20 × wall install: per unit", twenty.perUnit, 306);
check("20 × wall install: total", twenty.total, 6120);
check("20 × wall install: saved", twenty.saved, 1080);

// The worked example the bulk installation pages print: 30 × 1.0–1.5 HP plus
// 12 × 2.0–2.5 HP, one project of 42 units, 15% on the installation charge.
// 30 × wall 1.0–1.5 HP (RM 360) plus 12 × cassette 2.0–2.5 HP (RM 450), which
// is the mix the bulk installation pages print, counting as one 42-unit project.
const example = 30 * 306 + 12 * Math.round(450 * 0.85 * 100) / 100;
check("42-unit worked example", example, 13770);
check(
  "42-unit example agrees with the estimator",
  Math.round((30 * estimate({ service: "installation", system: "wall", bandId: "w15", units: 42 }).perUnit +
    12 * estimate({ service: "installation", system: "cassette", bandId: "c25", units: 42 }).perUnit) * 100) / 100,
  13770,
);

// Rounding: a 5% tier on RM 170 must not drift into a third decimal place.
const rounding = estimate({ service: "servicing", system: "wall", bandId: "w35", units: 7 });
check("rounding per unit", rounding.perUnit, 161.5);
check("rounding total", rounding.total, 1130.5);

check("zero units still prices one", estimate({ service: "servicing", system: "wall", bandId: "w15", units: 0 }).units, 1);
check("negative units still prices one", estimate({ service: "servicing", system: "wall", bandId: "w15", units: -4 }).total, 120);

/* ── 6. Allowances and materials ─────────────────────────────────────────── */

check("installation allowance", installationAllowance, {
  copperFt: 7,
  wiringFt: 7,
  drainFt: 10,
  insulationFt: 10,
});

check("extra materials listed", extraMaterials.length >= 10, true);
const copper = extraMaterials.filter((row) => row.name.toLowerCase().includes("copper"));
check("copper rows present", copper.length > 0, true);
check(
  "copper priced per foot at a published rate",
  copper.every((row) => row.price > 0 && /ft/i.test(row.unit)),
  true,
);
check("materials carry no discount field", extraMaterials.every((row) => !("discountPercent" in row)), true);

/* ── Report ──────────────────────────────────────────────────────────────── */

rmSync(OUT, { recursive: true, force: true });

if (failures.length) {
  console.log(`ESTIMATOR: ${failures.length} FAILURE(S) of ${checks} checks`);
  for (const failure of failures) console.log("  " + failure);
  process.exit(1);
}
console.log(
  `ESTIMATOR: PASS — ${checks} checks across 4 services, 2 systems, 8 bands, the ladder and the materials table`,
);
