/**
 * Run every QA gate against one production build, in one command.
 *
 * Until now each gate was an npm script run by hand, which meant the only thing
 * standing between a broken link and production was somebody remembering. This
 * starts `next start` on :3310, waits for it, runs the gates in a fixed order
 * (cheap ones first, so a typesetting mistake fails in seconds rather than after
 * a 2 595-page crawl), prints a table, and exits non-zero if anything failed.
 *
 *   node scripts/qa-all.mjs              # all gates
 *   node scripts/qa-all.mjs --no-server  # reuse a server already on :3310
 *   node scripts/qa-all.mjs crawl seo    # just these
 *
 * The server survives a failing gate; it is killed on the way out either way.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const port = Number(process.env.QA_PORT ?? 3310);
const base = `http://127.0.0.1:${port}`;

/**
 * Cheap first, crawls last. The label is what the npm script calls the gate;
 * the file is not always the same word (`qa:posts` runs `post-links.mjs`), and
 * assuming they matched is how the first version of this runner reported four
 * gates as missing.
 */
const GATES = [
  ["qa:contrast", "contrast"],
  ["qa:posts", "post-links"],
  ["qa:installation", "installation-pricing"],
  ["qa:estimator", "estimator"],
  ["qa:mixed", "mixed-pricing"],
  ["qa:analytics", "analytics"],
  ["qa:privacy", "privacy"],
  ["qa:locales", "locales"],
  ["qa:guides", "guides"],
  ["qa:quality", "quality"],
  ["qa:aeo", "aeo"],
  ["qa:phases", "phases"],
  ["qa:links", "internal-links"],
  ["crawl", "crawl"],
  ["seo", "seo"],
  ["schema", "schema"],
  ["a11y", "a11y"],
  ["perf", "perf"],
  ["search", "search"],
  ["segment-audit", "segment-audit"],
  ["titles", "titles"],
  ["tool-words", "tool-words"],
  ["audit-full", "audit-full"],
];

const args = process.argv.slice(2);
const noServer = args.includes("--no-server");
const only = args.filter((a) => !a.startsWith("--"));
/** Accept either the npm label or the file name. */
const plan = only.length
  ? GATES.filter(([label, file]) => only.includes(label) || only.includes(file))
  : GATES;

if (!fs.existsSync(path.join(root, ".next", "BUILD_ID"))) {
  console.error("No build found. Run `npm run build` first — the gates read the real output.");
  process.exit(1);
}

let server = null;
function startServer() {
  return new Promise((resolve, reject) => {
    /*
     * Run the Next binary directly. `npx next start` puts a wrapper in front of
     * the server, and killing the wrapper leaves `next-server` holding :3310 —
     * which is how the next gate run failed with EADDRINUSE. The child here is
     * the server itself, so SIGTERM actually stops it.
     */
    const nextBin = path.join(root, "node_modules", "next", "dist", "bin", "next");
    server = spawn(process.execPath, [nextBin, "start", "-p", String(port), "-H", "0.0.0.0"], {
      cwd: root,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production" },
    });
    let log = "";
    const onData = (chunk) => {
      log += chunk.toString();
      if (/Ready in|started server/i.test(log)) resolve();
    };
    server.stdout.on("data", onData);
    server.stderr.on("data", onData);
    server.on("exit", (code) => reject(new Error(`next start exited (${code})\n${log}`)));
    setTimeout(() => reject(new Error(`next start did not report ready in 60s\n${log}`)), 60_000);
  });
}

async function waitForPages(count = 1) {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(`${base}/`);
      if (res.ok) {
        if (count > 1) {
          const second = await fetch(`${base}/sitemap.xml`);
          if (!second.ok) throw new Error("sitemap not ready");
        }
        return;
      }
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("the server never answered /");
}

function runGate(file, label) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn("node", [`.qa/${file}.mjs`], {
      cwd: root,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, QA_BASE: base, SEARCH_BASE: base, BASE: base },
    });
    let out = "";
    child.stdout.on("data", (c) => (out += c.toString()));
    child.stderr.on("data", (c) => (out += c.toString()));
    child.on("close", (code) => resolve({ name: label, code: code ?? 1, ms: Date.now() - started, out }));
  });
}

function cleanup() {
  if (server && !server.killed) {
    server.kill("SIGTERM");
    setTimeout(() => {
      if (server && !server.killed) server.kill("SIGKILL");
    }, 2_000);
  }
}
process.on("exit", cleanup);
process.on("SIGINT", () => {
  cleanup();
  process.exit(130);
});

const results = [];
try {
  if (!noServer) {
    process.stdout.write(`Starting next start on :${port} … `);
    await startServer();
    await waitForPages(2);
    console.log("ready\n");
  } else {
    await waitForPages();
    console.log(`Using the server already on :${port}\n`);
  }

  for (const [label, file] of plan) {
    process.stdout.write(`  ${label.padEnd(18)} `);
    let result;
    if (!fs.existsSync(path.join(root, ".qa", `${file}.mjs`))) {
      result = { name: label, code: 1, ms: 0, out: `.qa/${file}.mjs does not exist` };
    } else {
      result = await runGate(file, label);
    }
    results.push(result);
    const seconds = (result.ms / 1000).toFixed(1);
    console.log(`${result.code === 0 ? "pass" : "FAIL"}  ${seconds.padStart(6)}s`);
    if (result.code !== 0) {
      const tail = result.out.trim().split("\n").slice(-12).join("\n");
      if (tail) console.log(tail.replace(/^/gm, "      "));
    }
  }
} catch (error) {
  console.error(`\n${error instanceof Error ? error.message : String(error)}`);
  cleanup();
  process.exit(1);
}

const failed = results.filter((r) => r.code !== 0);
const total = (results.reduce((sum, r) => sum + r.ms, 0) / 1000).toFixed(0);
console.log(
  `\n${results.length - failed.length}/${results.length} gates pass · ${total}s · ${base}`,
);
if (failed.length) {
  console.log(`Failed: ${failed.map((r) => r.name).join(", ")}`);
  cleanup();
  process.exit(1);
}
cleanup();
process.exit(0);
