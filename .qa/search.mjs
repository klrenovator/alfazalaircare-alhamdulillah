/**
 * Search + assistant regression suite.
 *
 * Runs against a built site (`next start -p 3310`). Every case asserts that the
 * ranking puts the page that actually answers the query inside the top three,
 * in all three languages, including cross-language queries. Failures exit 1 so
 * this can gate a release.
 *
 *   node .qa/search.mjs
 */
const BASE = process.env.SEARCH_BASE ?? "http://127.0.0.1:3310";

const cases = [
  // English
  { q: "aircon not cold", locale: "en", expect: "/problems/not-cooling" },
  { q: "water leaking from indoor unit", locale: "en", expect: "/problems/water-leaking" },
  { q: "aircon smells bad", locale: "en", expect: "/problems/bad-smell" },
  { q: "compressor not starting", locale: "en", expect: "/problems/compressor" },
  { q: "chemical wash price", locale: "en", expect: "/pricing" },
  { q: "gas top up price", locale: "en", expect: "/pricing" },
  { q: "1.5HP aircon BTU", locale: "en", expect: "/tools/aircon-btu-calculator" },
  { q: "inverter vs non inverter", locale: "en", expect: "/tools/inverter-savings-calculator" },
  { q: "daikin", locale: "en", expect: "/brands/daikin" },
  { q: "mitsubishi electric", locale: "en", expect: "/brands/mitsubishi" },
  { q: "chemical overlhaul", locale: "en", expect: "/services/chemical-overhaul" }, // typo
  { q: "how much is servicing", locale: "en", expect: "/faq" },
  { q: "installation cost", locale: "en", expect: "/pricing" },
  { q: "dismantle and relocate", locale: "en", expect: "/services" },

  // Bahasa Malaysia
  { q: "aircond tidak sejuk", locale: "ms", expect: "/ms/masalah/tidak-sejuk" },
  { q: "bocor air", locale: "ms", expect: "/ms/masalah/bocor-air" },
  { q: "bising waktu malam", locale: "ms", expect: "/ms/masalah/bising" },
  { q: "harga cuci kimia", locale: "ms", expect: "/ms/harga" },
  { q: "servis aircond berapa", locale: "ms", expect: "/ms/harga" },
  { q: "tambah gas", locale: "ms", expect: "/ms/servis/tambah-gas" },

  // 中文
  { q: "空调不冷", locale: "zh", expect: "/zh/problems/not-cooling" },
  { q: "室内机漏水", locale: "zh", expect: "/zh/problems/water-leaking" },
  { q: "空调有异味", locale: "zh", expect: "/zh/problems/bad-smell" },
  { q: "化学清洗价格", locale: "zh", expect: "/zh/pricing" },
  { q: "1.5匹 多少 BTU", locale: "zh", expect: "/zh/tools/aircon-btu-calculator" },

  // Cross-language: the query language does not have to match the site language
  { q: "aircon not cold", locale: "ms", expect: "/ms/masalah/tidak-sejuk" },
  { q: "not cold", locale: "zh", expect: "/zh/problems/not-cooling" },
  { q: "空调不冷", locale: "en", expect: "/problems/not-cooling" },
  { q: "harga cuci kimia", locale: "en", expect: "/pricing" },
];

const results = [];
const fail = (name, detail) => results.push({ name, ok: false, detail });

async function search(q, locale) {
  const url = `${BASE}/api/search?locale=${locale}&q=${encodeURIComponent(q)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} for ${url}`);
  return response.json();
}

for (const testCase of cases) {
  const name = `[${testCase.locale}] ${testCase.q}`;
  try {
    const data = await search(testCase.q, testCase.locale);
    const top = data.hits.slice(0, 3);
    const found = top.find((hit) => hit.href.startsWith(testCase.expect));
    if (!found) {
      fail(
        name,
        `expected ${testCase.expect} in top 3, got ${top.map((hit) => hit.href).join(", ") || "nothing"}`,
      );
    } else {
      results.push({ name, ok: true, detail: `#${top.indexOf(found) + 1} ${found.href}` });
    }
  } catch (error) {
    fail(name, String(error));
  }
}

// ── Structural checks ──────────────────────────────────────────────────────
try {
  const data = await search("aircon not cold", "en");
  const primary = data.hits[0];

  if (!primary?.answer) fail("answer payload", "primary hit has no answer block");
  else results.push({ name: "answer payload", ok: true, detail: `${primary.answer.causes?.length ?? 0} causes` });

  if (!data.hits.every((hit) => hit.href.startsWith("/"))) fail("hrefs", "a hit href is not a site path");
  else results.push({ name: "hrefs", ok: true, detail: `${data.hits.length} site paths` });

  if (!data.understood.includes("not-cooling")) fail("concept detection", `understood ${data.understood}`);
  else results.push({ name: "concept detection", ok: true, detail: "not-cooling" });

  const weak = data.hits.filter((hit) => hit.score < 7);
  if (weak.length) fail("relevance floor", `${weak.length} hits below the floor`);
  else results.push({ name: "relevance floor", ok: true, detail: "none below 7" });
} catch (error) {
  fail("structural checks", String(error));
}

try {
  const data = await search("my aircon smells like burning", "en");
  if (!data.safetyAlert) fail("safety alert", "hazard query produced no stop-use alert");
  else results.push({ name: "safety alert", ok: true, detail: data.safetyAlert.slice(0, 48) + "…" });
} catch (error) {
  fail("safety alert", String(error));
}

try {
  const data = await search("zzzqqq", "en");
  if (data.matched) fail("no results", `unexpected ${data.total} hits`);
  else results.push({ name: "no results", ok: true, detail: "matched: false" });
} catch (error) {
  fail("no results", String(error));
}

try {
  const response = await fetch(`${BASE}/api/search?mode=suggest&locale=en&q=chem`);
  const data = await response.json();
  if (!data.suggestions.length) fail("autocomplete", "no suggestions for `chem`");
  else results.push({ name: "autocomplete", ok: true, detail: `${data.suggestions.length} suggestions` });
} catch (error) {
  fail("autocomplete", String(error));
}

try {
  const response = await fetch(`${BASE}/api/assistant`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      question: "why is my indoor unit dripping water at night?",
      locale: "en",
      contextQuery: "aircon leaking water",
    }),
  });
  const data = await response.json();
  if (!data.reply || data.reply.length < 80) fail("assistant", `reply too short: ${data.reply}`);
  else if (!data.links?.length) fail("assistant", "no source links");
  else results.push({ name: "assistant", ok: true, detail: `${data.source}, ${data.links.length} links` });
} catch (error) {
  fail("assistant", String(error));
}

try {
  const response = await fetch(`${BASE}/api/assistant`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ question: "berapa harga cuci kimia untuk 2 unit?", locale: "ms" }),
  });
  const data = await response.json();
  if (!/RM\s?\d+/.test(data.reply)) fail("assistant prices", "Malay answer has no published price");
  else results.push({ name: "assistant prices", ok: true, detail: "published rates quoted" });
} catch (error) {
  fail("assistant prices", String(error));
}

// ── Report ─────────────────────────────────────────────────────────────────
const failures = results.filter((result) => !result.ok);
for (const result of results) {
  const mark = result.ok ? "PASS" : "FAIL";
  console.log(`${mark}  ${result.name.padEnd(46)} ${result.detail}`);
}
console.log(`\n${results.length - failures.length}/${results.length} passed`);

if (failures.length) {
  console.error(`\n${failures.length} failure(s)`);
  process.exit(1);
}
