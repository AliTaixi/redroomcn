import { getDb } from "./server/db";
import { articles } from "./drizzle/schema";
import { sql } from "drizzle-orm";

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const aliasRows = (await db.execute(
  sql`SELECT raw, entityType, canonicalZh, canonicalEn, category, isNoise FROM entity_aliases`
))[0] as any[];

const alias = new Map<string, any>();
for (const a of aliasRows) alias.set(`${a.entityType}||${a.raw}`, a);

const rows = await db
  .select({ ej: articles.entitiesJson })
  .from(articles)
  .where(sql`entitiesJson IS NOT NULL
    AND CHAR_LENGTH(entitiesJson) >= 80
    AND (importance >= 7 OR JSON_CONTAINS(topics, '"WAR/CONFLICT"'))`);

const TYPES = ["persons", "organizations", "locations", "facilities", "events"];
const counts = new Map<string, { label: string; cat: string; n: number }>();
let mapped = 0, unmapped = 0, noise = 0;

for (const r of rows) {
  let e: any;
  try { e = JSON.parse(r.ej as string); } catch { continue; }
  for (const t of TYPES) {
    for (const name of (e[t] ?? [])) {
      const a = alias.get(`${t}||${String(name).trim()}`);
      if (!a) { unmapped++; continue; }
      if (a.isNoise) { noise++; continue; }
      mapped++;
      const label = a.canonicalZh || a.canonicalEn || a.raw;
      const key = `${a.category}||${label}`;
      const cur = counts.get(key);
      if (cur) cur.n++;
      else counts.set(key, { label, cat: a.category, n: 1 });
    }
  }
}

const CAT_ZH: Record<string, string> = {
  person: "人物", organization: "组织", location: "地点",
  facility: "设施", event: "事件",
};

console.log(`情报样本：${rows.length} 篇（高重要度 / 涉冲突）`);

for (const cat of ["person", "organization", "location", "facility", "event"]) {
  const top = [...counts.values()]
    .filter(v => v.cat === cat)
    .sort((a, b) => b.n - a.n)
    .slice(0, 12);
  if (!top.length) continue;
  console.log(`\n━━━ ${CAT_ZH[cat]} ━━━`);
  for (const v of top) console.log(`  ${String(v.n).padStart(4)}  ${v.label}`);
}

const total = mapped + unmapped + noise;
console.log(`\n覆盖率 ${((mapped + noise) / total * 100).toFixed(1)}%  (已归一 ${mapped} / 噪音 ${noise} / 未覆盖 ${unmapped})`);
process.exit(0);