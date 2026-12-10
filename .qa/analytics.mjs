/**
 * Analytics gate — Phase 9.
 *
 * A tracking call is the easiest place to leak a customer's phone number, and
 * the easiest place to quietly stop measuring. This script checks the two
 * things a reviewer cannot see on the page:
 *
 *   1. every event name used anywhere in the codebase is declared in
 *      `lib/analytics.ts`, and no file calls the analytics SDK directly —
 *      so nothing can bypass the sanitiser;
 *   2. no payload built for `track()` carries an identifying field, and the
 *      sanitiser is present with its e-mail and phone patterns;
 *   3. GA4 is only loaded when `NEXT_PUBLIC_GA_ID` is set, and only after the
 *      visitor has consented;
 *   4. the quote forms record both the accepted and the failed path, because a
 *      funnel with no bottom is not a funnel.
 *
 *   node .qa/analytics.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const walk = (dir) =>
  fs
    .readdirSync(path.join(root, dir), { withFileTypes: true })
    .flatMap((entry) => {
      const rel = path.join(dir, entry.name);
      if (entry.isDirectory()) return walk(rel);
      return /\.(ts|tsx)$/.test(entry.name) ? [rel] : [];
    });

const files = [...walk("app"), ...walk("components"), ...walk("lib")];
const problems = [];

const analytics = read("lib/analytics.ts");
const declared = new Set(
  [...analytics.matchAll(/^\s{2}"([a-z0-9_]+)",$/gm)].map((match) => match[1]),
);
if (declared.size === 0) problems.push("no event names declared in lib/analytics.ts");

// 1. Direct SDK use outside the one module.
for (const file of files) {
  if (file === path.join("lib", "analytics.ts")) continue;
  const body = read(file);
  if (/from "@vercel\/analytics"/.test(body)) {
    problems.push(`${file} imports the analytics SDK directly — route it through @/lib/analytics`);
  }
}
if (!/from "@vercel\/analytics"/.test(analytics)) {
  problems.push("lib/analytics.ts no longer wraps the SDK");
}

// 2. Event names used anywhere must be declared.
const usedNames = new Map();
for (const file of files) {
  const body = read(file);
  for (const match of body.matchAll(/\btrack(?:Event)?\(\s*"([a-z0-9_]+)"/g)) {
    usedNames.set(match[1], file);
  }
}
for (const [name, file] of usedNames) {
  if (!declared.has(name)) problems.push(`${file} sends undeclared event "${name}"`);
}

// 3. No identifying field in a payload.
const IDENTIFYING = /\b(email|phone|telephone|name|nama|message|details|address|alamat)\s*:/;
for (const file of files) {
  const body = read(file);
  for (const match of body.matchAll(/\btrack(?:Event)?\(\s*"[a-z0-9_]+"\s*,\s*\{([\s\S]{0,300}?)\}\s*\)/g)) {
    if (IDENTIFYING.test(match[1])) {
      problems.push(`${file} passes an identifying field to an analytics event`);
    }
  }
}

// 4. The sanitiser must still sanitise.
if (!/EMAIL\s*=\s*\/\[/.test(analytics) || !/PHONE\s*=\s*\/\(/.test(analytics)) {
  problems.push("lib/analytics.ts lost its e-mail or phone pattern");
}
if (!/readStoredConsent\(\)\s*===\s*"denied"/.test(analytics)) {
  problems.push("lib/analytics.ts no longer checks consent before sending");
}

// 5. GA4 must be conditional and consent-gated.
const shell = read("components/analytics.tsx");
if (!/process\.env\.NEXT_PUBLIC_GA_ID/.test(shell)) {
  problems.push("components/analytics.tsx does not read NEXT_PUBLIC_GA_ID");
}
if (!/\{GA_ID \? \(/.test(shell)) {
  problems.push("GA4 script is not behind a GA_ID condition");
}
if (!/beforeSend=\{\(event\) => \(allowed\(\) \? event : null\)\}/.test(shell)) {
  problems.push("Vercel Analytics beforeSend no longer consults consent");
}

// 6. Both halves of the quote funnel.
const quote = read("components/quote-form.tsx");
if (!/track\("quote_submitted"/.test(quote)) problems.push("quote form does not record a submission");
if (!/track\("quote_failed"/.test(quote)) problems.push("quote form does not record a failure");

console.log(`Event names declared: ${declared.size} · used in code: ${usedNames.size} · files scanned: ${files.length}`);

if (problems.length) {
  console.log(`\nPROBLEMS: ${problems.length}`);
  for (const problem of problems) console.log(" -", problem);
  process.exit(1);
}
console.log("\nPASS: events are declared, sanitised, consent-gated, and the funnel has a bottom.");
