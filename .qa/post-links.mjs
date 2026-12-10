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

/** Route keys that the problem registry actually exports. */
function problemRoutes() {
  const index = read("lib/content/index.ts");
  const sources = [...index.matchAll(/problems[ABC]\.(\w+)/g)].map((m) => m[1]);
  const routes = new Set();
  for (const name of sources) {
    for (const file of ["lib/content/problems-a.ts", "lib/content/problems-b.ts", "lib/content/problems-c.ts"]) {
      const body = read(file);
      const match = body.match(new RegExp(`export const ${name}\\b[\\s\\S]*?route:\\s*"([^"]+)"`));
      if (match) routes.add(match[1]);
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

console.log(
  `\nPosts checked: ${checked} · cluster links: ${clusterLinks} · valid service keys: ${services.size} · valid problem keys: ${problems.size}`,
);
console.log(failures === 0 ? "PASS: every related link resolves to a page that exists." : `FAIL: ${failures} unresolved related link(s).`);
process.exit(failures === 0 ? 0 : 1);
