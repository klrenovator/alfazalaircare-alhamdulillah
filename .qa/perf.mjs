const BASE = "http://127.0.0.1:3310";

const pages = [
  ["/", "home"],
  ["/services/chemical-wash", "service detail"],
  ["/problems/not-cooling", "problem detail"],
  ["/service-areas/klang", "area detail"],
  ["/pricing", "pricing"],
  ["/zh", "home zh"],
];

const rows = [];

for (const [path, label] of pages) {
  const times = [];
  let html = "";
  let htmlSize = 0;
  let res;

  for (let i = 0; i < 4; i++) {
    const t0 = performance.now();
    res = await fetch(BASE + path);
    html = await res.text();
    times.push(performance.now() - t0);
    htmlSize = Buffer.byteLength(html, "utf8");
  }

  // warm runs only (drop first)
  const warm = times.slice(1).sort((a, b) => a - b);
  const median = warm[Math.floor(warm.length / 2)];

  const js = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  const css = [...html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
  const preloads = [...html.matchAll(/<link[^>]+rel="preload"[^>]*>/g)].length;
  const inlinedCss = (html.match(/<style[^>]*>/g) || []).length;

  rows.push({
    label,
    path,
    ms: median.toFixed(0),
    htmlKB: (htmlSize / 1024).toFixed(0),
    scripts: js.length,
    cssLinks: css.length,
    preloads,
    inlinedCss,
  });
}

console.log("Server render + payload\n");
console.log(
  ["page".padEnd(16), "path".padEnd(26), "ms".padStart(5), "html".padStart(7), "js".padStart(4), "css".padStart(4)].join(" "),
);
for (const r of rows) {
  console.log(
    [r.label.padEnd(16), r.path.padEnd(26), r.ms.padStart(5), `${r.htmlKB}KB`.padStart(7), String(r.scripts).padStart(4), String(r.cssLinks).padStart(4)].join(" "),
  );
}

// images: check optimiser output for the heaviest source
const heavy = "/images/problems/bad-smell.jpg";
console.log("\nImage optimisation (bad-smell.jpg source 207 KB):");
for (const w of [384, 640, 828, 1080, 1920]) {
  const url = `${BASE}/_next/image?url=${encodeURIComponent(heavy)}&w=${w}&q=75`;
  const r = await fetch(url);
  const buf = await r.arrayBuffer();
  console.log(`  w=${String(w).padEnd(5)} ${r.headers.get("content-type")}  ${(buf.byteLength / 1024).toFixed(1)} KB`);
}

// LCP candidates: is there a priority image on the home page?
const homeHtml = await (await fetch(BASE + "/")).text();
const priorityImgs = [...homeHtml.matchAll(/<img[^>]*fetchPriority="high"[^>]*>/g)].length;
console.log(`\nHome page images with fetchPriority=high: ${priorityImgs} (expected 1 — the hero)`);
