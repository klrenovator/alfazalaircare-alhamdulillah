/**
 * Word / character counts for the calculator pages, used to fill the
 * inventory spreadsheet and to confirm the three locales carry real depth
 * rather than a translated shell.
 */
const BASE = "http://127.0.0.1:3310";
const slugs = [
  "aircon-btu-calculator",
  "aircon-hp-calculator",
  "aircon-electricity-cost-calculator",
  "inverter-savings-calculator",
  "aircon-installation-cost-estimator",
  "aircon-servicing-cost-estimator",
  "aircon-repair-vs-replacement",
  "aircon-troubleshooting-assistant",
];

const body = (html) => {
  const m = html.match(/<main[\s\S]*?<\/main>/i);
  let s = m ? m[0] : html;
  s = s
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return s.replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
};
const latin = (t) => (t.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
const cjk = (t) => (t.match(/[\u4e00-\u9fff]/g) || []).length;

async function text(path) {
  const res = await fetch(BASE + path);
  return body(await res.text());
}

const rows = [];
for (const slug of slugs) {
  rows.push({
    slug,
    en: latin(await text(`/tools/${slug}`)),
    ms: latin(await text(`/ms/tools/${slug}`)),
    zh: cjk(await text(`/zh/tools/${slug}`)),
  });
}
console.log(JSON.stringify(rows, null, 1));

for (const prefix of ["", "ms/", "zh/"]) {
  const t = await text(`/${prefix}aircon-calculators`);
  console.log("hub", prefix || "en", "latin", latin(t), "cjk", cjk(t));
}
