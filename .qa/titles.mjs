const BASE = "http://127.0.0.1:3310";
for (const p of ["/", "/ms", "/services/installation", "/service-areas/klang", "/zh/services/chemical-wash", "/ms/servis/penyelenggaraan", "/problems/not-cooling"]) {
  const html = await (await fetch(BASE + p)).text();
  const t = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  const d = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  console.log(`\n${p}`);
  console.log(`  TITLE (${t.length}): ${t}`);
  console.log(`  DESC  (${d.length}): ${d}`);
}
