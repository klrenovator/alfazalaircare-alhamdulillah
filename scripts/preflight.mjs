/**
 * Launch preflight.
 *
 * The 23 `.qa/*.mjs` gates answer "is the site correct?". This script answers a
 * different question: "is this deployment ready to go live?" — the things that
 * are correct in code but wrong in a hosting dashboard, plus the two drifts that
 * no gate covers.
 *
 * It never touches the network and never writes a file. Exit code 1 means at
 * least one FAIL; WARN items are decisions for the owner, not defects.
 *
 *   node scripts/preflight.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const W = (s) => process.stdout.write(`${s}\n`);
const PASS = "PASS", WARN = "WARN", FAIL = "FAIL";
const tally = { PASS: 0, WARN: 0, FAIL: 0 };
const findings = [];

function record(level, area, message, fix) {
  tally[level] += 1;
  findings.push({ level, area, message, fix });
}

/** Every check states what breaks, not just that a variable is empty. */
function env(area, name, level, message, fix) {
  const value = (process.env[name] ?? "").trim();
  if (value) record(PASS, area, `${name} is set`);
  else record(level, area, `${name} is not set — ${message}`, fix);
}

// ── 1. Lead capture ───────────────────────────────────────────────────────────
const LEAD = "Lead capture";
env(LEAD, "RESEND_API_KEY", FAIL, "quote and enquiry submissions are accepted and then go nowhere", "Add the Resend API key in Vercel → Settings → Environment Variables (Production), then redeploy.");
env(LEAD, "QUOTE_NOTIFY_EMAIL", FAIL, "there is no address for the notification to land in", "Set it to the inbox that should receive each quote request.");
env(LEAD, "QUOTE_FROM_EMAIL", WARN, "the sender falls back to the Resend sandbox sender and lands in spam", "Verify the domain in Resend and set a from-address on it, e.g. quotes@alfazalaircare.com.");

// ── 2. Search engines ─────────────────────────────────────────────────────────
const SEARCH = "Search engines";
env(SEARCH, "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION", WARN, "Google Search Console cannot verify the domain by meta tag", "Add the Search Console HTML tag value, or verify by DNS instead and ignore this.");
env(SEARCH, "NEXT_PUBLIC_BING_SITE_VERIFICATION", WARN, "Bing Webmaster Tools cannot verify the domain by meta tag", "Add the Bing tag value, or verify by DNS instead.");
env(SEARCH, "INDEXNOW_SECRET", WARN, "`npm run indexnow` cannot submit a changed URL set to Bing", "Generate a key, publish it at /<key>.txt, and set INDEXNOW_SECRET to the same string.");

// ── 3. Measurement ────────────────────────────────────────────────────────────
const MEASURE = "Measurement";
env(MEASURE, "NEXT_PUBLIC_GA_ID", WARN, "there is no page-view data, so quote volume cannot be attributed", "Set the GA4 measurement ID (G-XXXXXXXXXX). The consent banner already gates it.");
env(MEASURE, "SEARCH_INSIGHTS_TOKEN", WARN, "the Search Console reporting script has no credentials", "Only needed for the Insights report; the site runs without it.");

// ── 4. Canonical URL ──────────────────────────────────────────────────────────
const CANON = "Canonical URL";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.alfazalaircare.com").trim();
if (!siteUrl.startsWith("https://")) {
  record(FAIL, CANON, `NEXT_PUBLIC_SITE_URL is "${siteUrl}" — canonicals, JSON-LD and the sitemap would publish over plain HTTP`, "Use the https:// form.");
} else if (siteUrl.endsWith("/")) {
  record(WARN, CANON, `NEXT_PUBLIC_SITE_URL ends with a slash; the code strips it, but the dashboard value should match the canonical`, "Remove the trailing slash.");
} else {
  record(PASS, CANON, `NEXT_PUBLIC_SITE_URL resolves to ${siteUrl}`);
}
if (/\.vercel\.app$/.test(new URL(siteUrl).hostname)) {
  record(FAIL, CANON, "the canonical host is a *.vercel.app preview domain, which sits behind Deployment Protection", "Point NEXT_PUBLIC_SITE_URL at the real domain.");
}

// ── 5. Assistant (optional feature, off by default) ───────────────────────────
const ASSISTANT = "Assistant";
const assistantProvider = (process.env.ASSISTANT_PROVIDER ?? "").trim();
if (!assistantProvider) {
  record(PASS, ASSISTANT, "no assistant provider configured — the widget stays off, which is the default");
} else {
  env(ASSISTANT, "ASSISTANT_API_KEY", WARN, `ASSISTANT_PROVIDER is "${assistantProvider}" but every call will fail`, "Set the provider key, or unset ASSISTANT_PROVIDER to turn the widget off.");
  env(ASSISTANT, "ASSISTANT_MODEL", WARN, "the provider default is used", "Pin the model so a provider-side rename cannot change behaviour under you.");
  env(ASSISTANT, "ASSISTANT_MONTHLY_CAP_USD", WARN, "spend is uncapped", "Set a monthly USD ceiling before enabling the widget in production.");
}

// ── 6. Price list freshness ───────────────────────────────────────────────────
const PRICES = "Price list";
const priceFile = JSON.parse(fs.readFileSync(path.join(root, "lib/pricing/price-list.json"), "utf8"));
const retrieved = priceFile.meta?.retrieved;
const rows = priceFile.rows?.length ?? 0;
const ageDays = retrieved ? Math.floor((Date.now() - Date.parse(`${retrieved}T00:00:00Z`)) / 86_400_000) : null;
if (!retrieved || Number.isNaN(ageDays)) {
  record(WARN, PRICES, "the price list has no readable `retrieved` date", "Set PRICE_LIST_DATE when importing.");
} else if (ageDays < 0) {
  record(WARN, PRICES, `${rows} rows are dated ${retrieved}, which is in the future — the date was typed, not confirmed`, "Re-import with the real confirmation date.");
} else if (ageDays > 180) {
  record(WARN, PRICES, `${rows} rows last confirmed ${ageDays} days ago (${retrieved}) — every page prints RM figures against that date`, "Re-import with `npm run import:prices` and a fresh PRICE_LIST_DATE.");
} else {
  record(PASS, PRICES, `${rows} rows, last confirmed ${retrieved}${ageDays !== null ? ` (${ageDays} days ago)` : ""}`);
}
if (priceFile.meta?.importedRows !== rows) {
  record(FAIL, PRICES, `meta.importedRows says ${priceFile.meta?.importedRows} but the file holds ${rows} rows`, "Re-run the import so the metadata matches the rows.");
}

// ── 7. Post index drift ───────────────────────────────────────────────────────
const POSTS = "Post index";
const postDir = path.join(root, "lib/content/posts");
const postFiles = fs.readdirSync(postDir).filter((f) => f.endsWith(".ts") && f !== "index.ts");
const indexSrc = fs.readFileSync(path.join(postDir, "index.ts"), "utf8");
const importCount = [...indexSrc.matchAll(/^import .* from "\.\//gm)].length;
if (importCount === postFiles.length) {
  record(PASS, POSTS, `${postFiles.length} post files, ${importCount} imports — index is in sync`);
} else {
  record(FAIL, POSTS, `${postFiles.length} post files on disk but ${importCount} imports in the index — a post exists that the site does not build`, "Run `npm run posts`, then typecheck.");
}

// ── 8. Hero images ────────────────────────────────────────────────────────────
const IMAGES = "Hero images";
let missing = 0;
let heavy = 0;
let counted = 0;
for (const file of postFiles) {
  const src = fs.readFileSync(path.join(postDir, file), "utf8");
  const hero = src.match(/src: "(\/blog\/[^"]+)"/)?.[1];
  if (!hero) {
    missing += 1;
    continue;
  }
  counted += 1;
  const onDisk = path.join(root, "public", hero.replace(/^\//, ""));
  if (!fs.existsSync(onDisk)) {
    missing += 1;
    record(FAIL, IMAGES, `${hero} is referenced by ${file} but not in public/`, "Generate the image, or drop the hero from the post.");
  } else if (fs.statSync(onDisk).size > 400 * 1024) {
    heavy += 1;
  }
}
if (counted && missing === 0) record(PASS, IMAGES, `${counted} hero images present`);
if (heavy) record(WARN, IMAGES, `${heavy} hero images are over 400 KB`, "Re-encode at quality 82 and 1200×630.");

// ── 9. Gate wiring ────────────────────────────────────────────────────────────
const GATES = "QA gates";
const gateFiles = fs.readdirSync(path.join(root, ".qa")).filter((f) => f.endsWith(".mjs"));
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const wired = new Set(
  Object.values(pkg.scripts ?? {})
    .flatMap((cmd) => [...String(cmd).matchAll(/\.qa\/([\w-]+\.mjs)/g)].map((m) => m[1])),
);
const unwired = gateFiles.filter((f) => !wired.has(f));
/*
 * `scripts/qa-all.mjs` runs every gate in one command and CI calls it, so a
 * gate without its own npm script is covered — it just cannot be run alone.
 * Before that runner existed this line listed ten gates nobody ran.
 */
const runner = fs.readFileSync(path.join(root, "scripts/qa-all.mjs"), "utf8");
const covered = new Set(
  [...runner.matchAll(/\["[^"]+",\s*"([\w-]+)"\]/g)].map((m) => `${m[1]}.mjs`),
);
const uncovered = gateFiles.filter((f) => !wired.has(f) && !covered.has(f));
if (uncovered.length === 0) {
  record(
    PASS,
    GATES,
    `${gateFiles.length} gates: ${wired.size} have their own npm script, ${gateFiles.length - wired.size} run through \`npm run qa:all\``,
  );
} else {
  record(
    FAIL,
    GATES,
    `no npm script and not in \`npm run qa:all\`: ${uncovered.map((f) => f.replace(/\.mjs$/, "")).join(", ")} — nobody runs these`,
    "Add them to scripts/qa-all.mjs or delete them.",
  );
}

// ── Report ────────────────────────────────────────────────────────────────────
W("");
W("Alfazal Air Care — launch preflight");
W(`canonical host: ${new URL(siteUrl).host}   ·   price list: ${rows} rows   ·   posts: ${postFiles.length}`);
W("");
let lastArea = null;
for (const f of findings) {
  if (f.area !== lastArea) {
    W(`  ${f.area}`);
    lastArea = f.area;
  }
  W(`    ${f.level.padEnd(4)}  ${f.message}`);
  if (f.fix && f.level !== PASS) W(`          → ${f.fix}`);
}
W("");
W(`  ${tally.PASS} pass · ${tally.WARN} warn · ${tally.FAIL} fail`);
if (tally.WARN || tally.FAIL) {
  W("");
  W("  WARN items are decisions, not defects. A FAIL means a working page that quietly does nothing.");
}
W("");
process.exit(tally.FAIL > 0 ? 1 : 0);
