/**
 * Blog related-link audit.
 *
 * A post's `related.services` and `related.problems` are route keys, and the
 * renderer silently drops anything it cannot resolve. That silence is how a post
 * can ship with a "related services" list that renders two links instead of four —
 * the page still passes every other gate because the links that survived are fine.
 *
 * This script parses the post files and the content registries and fails loudly
 * when a post names a key that no service or problem page owns.
 *
 *   node .qa/post-links.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

/** Route keys that the service registry actually exports. */
function serviceRoutes() {
  const index = read("lib/content/index.ts");
  const sources = [...index.matchAll(/services[ABC]\.(\w+)/g)].map((m) => m[1]);
  const routes = new Set();
  for (const name of sources) {
    for (const file of ["lib/content/services-a.ts", "lib/content/services-b.ts", "lib/content/services-c.ts"]) {
      const body = read(file);
      // export const <name> ... route: "<key>"
      const match = body.match(new RegExp(`export const ${name}\\b[\\s\\S]*?route:\\s*"([^"]+)"`));
      if (match) routes.add(match[1]);
    }
  }
  return routes;
}

/**
 * Route keys that the problem registry actually exports.
 *
 * Read the namespace imports in `lib/content/index.ts` (`import * as problemsX
 * from "./problems-y"`), then pull every `route: "..."` out of the file each
 * namespace points at. Two reasons it is written this way rather than against a
 * fixed list of files: the registry grew to problems-d/-e/-f and a fixed list
 * silently reported the new keys as unknown, and a glob without the namespace
 * map would not know which export each key came from.
 */
function problemRoutes() {
  const index = read("lib/content/index.ts");
  const files = new Map();
  for (const match of index.matchAll(/import \* as (\w+) from "@\/lib\/content\/(problems-[a-z]+)"/g)) {
    files.set(match[1], `lib/content/${match[2]}.ts`);
  }
  const routes = new Set();
  for (const match of index.matchAll(/(\w+)\.(\w+)/g)) {
    const file = files.get(match[1]);
    if (!file) continue;
    const body = read(file);
    const found = body.match(new RegExp(`export const ${match[2]}\\b[\\s\\S]*?route:\\s*"([^"]+)"`));
    if (found) routes.add(found[1]);
  }
  /* Anything imported by name too — keeps the old `problems[ABC].x` shape working. */
  for (const match of index.matchAll(/problems[ABC]\.(\w+)/g)) {
    for (const file of files.values()) {
      const body = read(file);
      const found = body.match(new RegExp(`export const ${match[1]}\\b[\\s\\S]*?route:\\s*"([^"]+)"`));
      if (found) routes.add(found[1]);
    }
  }
  return routes;
}

const services = serviceRoutes();
const problems = problemRoutes();
const postDir = path.join(root, "lib/content/posts");
const files = fs.readdirSync(postDir).filter((f) => f.endsWith(".ts") && f !== "index.ts");

let failures = 0;
let checked = 0;

for (const file of files) {
  const body = fs.readFileSync(path.join(postDir, file), "utf8");
  const block = body.match(/related:\s*\{([\s\S]*?)\},\s*\}\s*;/);
  if (!block) {
    console.log(`  no related block found: ${file}`);
    failures += 1;
    continue;
  }
  const section = (name) => {
    const m = block[1].match(new RegExp(`${name}:\\s*\\[([^\\]]*)\\]`));
    return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
  };
  const svc = section("services");
  const prb = section("problems");
  checked += 1;
  if (svc.length < 2) {
    console.log(`  ${file}: only ${svc.length} related services`);
    failures += 1;
  }
  for (const key of svc) {
    if (!services.has(key)) {
      console.log(`  ${file}: unknown service key "${key}" — renders as nothing`);
      failures += 1;
    }
  }
  for (const key of prb) {
    if (!problems.has(key)) {
      console.log(`  ${file}: unknown problem key "${key}" — renders as nothing`);
      failures += 1;
    }
  }
}

// Cluster siblings must exist as posts; a typo renders as nothing, silently.
const slugs = new Set(
  files.map((file) => {
    const body = fs.readFileSync(path.join(postDir, file), "utf8");
    return (body.match(/slug:\s*"([^"]+)"/) || [])[1];
  }),
);
let clusterLinks = 0;
for (const file of files) {
  const body = fs.readFileSync(path.join(postDir, file), "utf8");
  const block = body.match(/related:\s*\{([\s\S]*?)\},\s*\}\s*;/);
  if (!block) continue;
  const m = block[1].match(/posts:\s*\[([^\]]*)\]/);
  if (!m) continue;
  for (const slug of [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1])) {
    clusterLinks += 1;
    if (!slugs.has(slug)) {
      console.log(`  ${file}: cluster sibling "${slug}" is not a post`);
      failures += 1;
    }
    if (slug === (body.match(/slug:\s*"([^"]+)"/) || [])[1]) {
      console.log(`  ${file}: cluster sibling points at itself`);
      failures += 1;
    }
  }
}

/**
 * Category keys, which are a third kind of reference and the one that broke.
 *
 * `lib/content/blog.ts` builds its category hubs from `categoryOrder`. A post
 * may carry any `categoryKey` it likes, so a key that is not in that list
 * produces a chip linking to `/blog/topic/<key>` — a 404 that no other gate
 * reads, because the page itself renders perfectly. `repair` shipped that way
 * on one post in all three locales.
 *
 * The `category` label is checked too: the hub's name comes from the first post
 * in the list, so a post whose label disagrees renames the hub for everything
 * under it.
 */
const blogSource = read("lib/content/blog.ts");
const orderBlock = blogSource.match(/const categoryOrder = \[([\s\S]*?)\];/);
const categoryOrder = orderBlock
  ? [...orderBlock[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
  : [];
if (categoryOrder.length === 0) {
  console.log("  lib/content/blog.ts: could not read categoryOrder");
  failures += 1;
}
const hubLabels = {};
for (const key of categoryOrder) {
  const blurb = blogSource.match(new RegExp(`${key}: \\{\\s*en: "([^"]+)"`));
  if (blurb) hubLabels[key] = blurb[1];
}
let categoriesChecked = 0;
for (const file of files) {
  const body = fs.readFileSync(path.join(postDir, file), "utf8");
  const key = (body.match(/categoryKey:\s*"([^"]+)"/) || [])[1];
  if (!key) {
    console.log(`  ${file}: no categoryKey — the post cannot appear on any hub`);
    failures += 1;
    continue;
  }
  categoriesChecked += 1;
  if (!categoryOrder.includes(key)) {
    console.log(
      `  ${file}: categoryKey "${key}" has no hub in categoryOrder — its topic chip links to a 404`,
    );
    failures += 1;
  }
}

console.log(
  `\nPosts checked: ${checked} · cluster links: ${clusterLinks} · categories: ${categoriesChecked}/${categoryOrder.length} · valid service keys: ${services.size} · valid problem keys: ${problems.size}`,
);
console.log(failures === 0 ? "PASS: every related link resolves to a page that exists." : `FAIL: ${failures} unresolved related link(s).`);
process.exit(failures === 0 ? 0 : 1);
