import { readFileSync, writeFileSync } from "node:fs";

const files = [
  "kl-core",
  "kl-suburbs",
  "kl-tiers",
  "selangor-core",
  "selangor-towns",
  "selangor-tiers",
  "selangor-local",
  "tiers-fill",
].map((f) => `lib/content/areas/${f}.ts`);

const rows = [];
for (const file of files) {
  const source = readFileSync(file, "utf8");
  const re = /slug: "([^"]+)",\n  kind: "([^"]+)",\n  name: \{ en: "([^"]+)"/g;
  let m;
  while ((m = re.exec(source))) {
    rows.push({ slug: m[1], kind: m[2], name: m[3] });
  }
}

const order = [
  "metro",
  "city",
  "subcity",
  "town",
  "subtown",
  "commercial",
  "kampung",
  "district",
  "landmark",
];
const label = {
  metro: "Main city",
  city: "City",
  subcity: "Sub-city",
  town: "Town",
  subtown: "Neighbourhood",
  commercial: "Commercial area",
  kampung: "Kampung",
  district: "District",
  landmark: "Landmark",
};

let out = "# Area coverage\n\n";
out += `Generated from \`lib/content/areas/*.ts\`. ${rows.length} published areas × 3 locales = ${
  rows.length * 3
} area pages.\n\n`;
out += "| Tier | Count | Areas |\n| --- | --- | --- |\n";
for (const kind of order) {
  const list = rows
    .filter((r) => r.kind === kind)
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!list.length) continue;
  out += `| ${label[kind]} (\`${kind}\`) | ${list.length} | ${list
    .map((r) => r.name)
    .join(", ")} |\n`;
}

out += `
## What every area page has to satisfy

1. **The swap test.** No paragraph may be pasted onto another area unchanged.
   The intro names that place's building stock, access and failure pattern.
2. **Local faults are local.** Each area's \`localIssues\` explains why the fault
   is more common *there* — slope runoff, restaurant grease, salt air, tanker
   dust, a 1980s electrical supply, a condenser facing a boundary wall.
3. **"We serve here" is the page, not a sentence.** Every page carries the
   services section, the postcode list where known, and its own booking CTA.
   A generic coverage sentence bolted onto thin copy was the thing this
   expansion was meant to replace.
4. **Access is stated**, because access changes the quote: parking, lifts,
   management rules, one-lane kampung roads, port permits.
5. **Unconfirmed areas do not ship.** \`confirmed: false\` keeps a page out of
   the build and out of the sitemap.

## Why the tiers matter

Settlement size predicts the job. A metro-area service is a lift booking and a
management office; a kampung service is a one-lane road and a shared wall; a
commercial-area service is a working-at-height plan or a night slot. Grouping by
tier instead of by an alphabetical list of place names is what lets the copy say
something true about each one.

Regenerate this file after adding an area:

\`\`\`bash
node scripts/report-areas.mjs
\`\`\`
`;

writeFileSync("docs/area-coverage.md", out);
console.log(`${rows.length} areas written`);
