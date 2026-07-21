import { getDb } from "./server/db";
import { articles } from "./drizzle/schema";
import { invokeLLM } from "./server/_core/llm";
import { eq, sql } from "drizzle-orm";

const LIMIT = Number(process.env.BACKFILL_LIMIT ?? 50);
const DELAY_MS = 300;

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const rows = await db
  .select({
    id: articles.id,
    title: articles.title,
    content: articles.content,
    summary: articles.summary,
  })
  .from(articles)
  .where(sql`entitiesJson IS NULL OR entitiesJson = '' OR CHAR_LENGTH(entitiesJson) < 80`)
  .limit(LIMIT);

console.log(`Backfilling ${rows.length} articles...\n`);

let ok = 0, fail = 0;

for (const a of rows) {
  const body = (a.content || a.summary || "").substring(0, 500);
  try {
    const res = await invokeLLM({
      messages: [
        { role: "system", content: "You are a geopolitical news entity extractor. Extract named entities from news articles. Return JSON only." },
        { role: "user", content: `Extract entities from this news article. Return JSON with keys: persons, organizations, locations, facilities, events (each is an array of strings).\nTitle: ${a.title}\nContent: ${body}` },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "entities",
          strict: true,
          schema: {
            type: "object",
            properties: {
              persons: { type: "array", items: { type: "string" } },
              organizations: { type: "array", items: { type: "string" } },
              locations: { type: "array", items: { type: "string" } },
              facilities: { type: "array", items: { type: "string" } },
              events: { type: "array", items: { type: "string" } },
            },
            required: ["persons", "organizations", "locations", "facilities", "events"],
            additionalProperties: false,
          },
        },
      },
    });

    const raw = res.choices?.[0]?.message?.content;
    const entities = JSON.parse(raw);

    await db.update(articles)
      .set({ entitiesJson: JSON.stringify(entities) })
      .where(eq(articles.id, a.id));

    ok++;
    const n = entities.organizations.length + entities.locations.length + entities.events.length;
    console.log(`  OK   [${a.id}] ${String(a.title).slice(0, 46)} → ${n} 实体`);
  } catch (err: any) {
    fail++;
    console.log(`  FAIL [${a.id}] ${String(err?.message).slice(0, 80)}`);
  }
  await new Promise(r => setTimeout(r, DELAY_MS));
}

console.log(`\nDone. ok=${ok} fail=${fail}`);
process.exit(0);