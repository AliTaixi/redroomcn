import { getDb } from "./server/db";
import { articles } from "./drizzle/schema";
import { invokeLLM } from "./server/_core/llm";
import { sql } from "drizzle-orm";

const TOP_N = Number(process.env.TOP_N ?? 200);
const BATCH = 25;

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const rows = await db
  .select({ ej: articles.entitiesJson })
  .from(articles)
  .where(sql`entitiesJson IS NOT NULL AND CHAR_LENGTH(entitiesJson) >= 80`);

const TYPES = ["persons", "organizations", "locations", "facilities", "events"];
const freq = new Map<string, { raw: string; type: string; n: number }>();

for (const r of rows) {
  let e: any;
  try { e = JSON.parse(r.ej as string); } catch { continue; }
  for (const t of TYPES) {
    for (const name of (e[t] ?? [])) {
      const raw = String(name).trim();
      if (!raw || raw.length > 200) continue;
      const key = `${t}||${raw}`;
      const cur = freq.get(key);
      if (cur) cur.n++;
      else freq.set(key, { raw, type: t, n: 1 });
    }
  }
}

const existing = await db.execute(sql`SELECT raw, entityType FROM entity_aliases`);
const done = new Set(
  (existing[0] as any[]).map(r => `${r.entityType}||${r.raw}`)
);

const targets = [...freq.entries()]
  .filter(([k]) => !done.has(k))
  .map(([, v]) => v)
  .sort((a, b) => b.n - a.n)
  .slice(0, TOP_N);

console.log(`原始实体总数 ${freq.size}，本次处理 ${targets.length} 个\n`);

const SYS = "You normalize named entities extracted from multilingual news (English, Arabic, Persian, Pashto, Turkish). Return JSON only.";

let ok = 0, fail = 0;

for (let i = 0; i < targets.length; i += BATCH) {
  const chunk = targets.slice(i, i + BATCH);
  const listing = chunk
    .map((c, j) => `${j + 1}. [${c.type}] ${c.raw}`)
    .join("\n");

  const prompt = `Normalize each entity below.

Rules:
- canonical_en: standard English name. "دونالد ترامب" -> "Donald Trump". "تهران" and "TEHRAN" -> "Tehran". "Islamic Revolutionary Guard Corps" and "سپاه پاسداران انقلاب اسلامی" -> "Islamic Revolutionary Guard Corps".
- canonical_zh: standard Chinese name. "Donald Trump" -> "特朗普". "Tehran" -> "德黑兰". "Islamic Revolutionary Guard Corps" -> "伊朗革命卫队".
- category: one of person, organization, location, facility, event. Fix wrong input types: a country is location, not organization.
- is_noise: true for sports/entertainment entities, news wires cited only as sources (Reuters, AP, AFP), and vague generics ("US bases", "explosions", "earthquakes").

Return {"items":[{"raw":"...","canonical_en":"...","canonical_zh":"...","category":"...","is_noise":false}]}
The raw field must match the input exactly.

Entities:
${listing}`;

  try {
    const res = await invokeLLM({
      messages: [
        { role: "system", content: SYS },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    });

    const parsed = JSON.parse(res.choices[0].message.content);
    const items = parsed.items ?? [];

    for (const it of items) {
      const src = chunk.find(c => c.raw === it.raw);
      if (!src) continue;
      await db.execute(sql`
        INSERT INTO entity_aliases (raw, entityType, canonicalEn, canonicalZh, category, isNoise, freq)
        VALUES (${src.raw}, ${src.type}, ${it.canonical_en ?? null}, ${it.canonical_zh ?? null},
                ${it.category ?? null}, ${it.is_noise ? 1 : 0}, ${src.n})
        ON DUPLICATE KEY UPDATE
          canonicalEn = VALUES(canonicalEn), canonicalZh = VALUES(canonicalZh),
          category = VALUES(category), isNoise = VALUES(isNoise), freq = VALUES(freq)`);
      ok++;
    }
    console.log(`  批次 ${Math.floor(i / BATCH) + 1}: ${items.length} 条`);
  } catch (err: any) {
    fail += chunk.length;
    console.log(`  批次 ${Math.floor(i / BATCH) + 1} 失败: ${String(err?.message).slice(0, 90)}`);
  }
  await new Promise(r => setTimeout(r, 400));
}

console.log(`\nDone. ok=${ok} fail=${fail}`);
process.exit(0);