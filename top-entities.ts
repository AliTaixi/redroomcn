import { getDb } from "./server/db";
import { articles } from "./drizzle/schema";
import { sql } from "drizzle-orm";

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const rows = await db
  .select({ id: articles.id, ej: articles.entitiesJson, region: articles.region })
  .from(articles)
  .where(sql`entitiesJson IS NOT NULL AND CHAR_LENGTH(entitiesJson) >= 80`);

const buckets: Record<string, Map<string, number>> = {
  persons: new Map(), organizations: new Map(),
  locations: new Map(), facilities: new Map(), events: new Map(),
};

for (const r of rows) {
  let e: any;
  try { e = JSON.parse(r.ej as string); } catch { continue; }
  for (const k of Object.keys(buckets)) {
    for (const name of (e[k] ?? [])) {
      const key = String(name).trim();
      if (!key) continue;
      buckets[k].set(key, (buckets[k].get(key) ?? 0) + 1);
    }
  }
}

const zh: Record<string, string> = {
  persons: "人物", organizations: "组织", locations: "地点",
  facilities: "设施", events: "事件",
};

for (const [k, m] of Object.entries(buckets)) {
  const top = [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
  console.log(`\n━━━ ${zh[k]} (共 ${m.size} 个) ━━━`);
  for (const [name, n] of top) console.log(`  ${String(n).padStart(4)}  ${name}`);
}

console.log(`\n分析了 ${rows.length} 篇文章`);
process.exit(0);