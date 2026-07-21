import { getDb } from "./server/db.ts";
import { invokeLLM } from "./server/_core/llm.ts";
import { sql } from "drizzle-orm";

const LIMIT = Number(process.env.TR_LIMIT ?? 60);
const BATCH = 12;

const db = await getDb();
if (!db) { console.log("no db"); process.exit(1); }

const rows = (await db.execute(sql`
  SELECT id, title, summary FROM articles
  WHERE titleZh IS NULL OR titleZh = ''
  ORDER BY importance DESC, publishedAt DESC
  LIMIT ${LIMIT}`))[0];

console.log(`待翻译 ${rows.length} 篇\n`);

let ok = 0, fail = 0;

for (let i = 0; i < rows.length; i += BATCH) {
  const chunk = rows.slice(i, i + BATCH);
  const listing = chunk
    .map(r => `[${r.id}] TITLE: ${r.title}\nSUMMARY: ${(r.summary ?? "").slice(0, 300)}`)
    .join("\n---\n");

  const prompt = `Translate the following news items into Simplified Chinese.

Rules:
- Source languages vary: English, Arabic, Persian, Pashto, Turkish.
- Use standard Chinese names for people, places, organizations (Trump -> 特朗普, Tehran -> 德黑兰, IRGC -> 伊朗革命卫队).
- Keep it concise and factual, in news-headline register. Do not add commentary.
- If summary is empty, return an empty string for summary_zh.

Return {"items":[{"id":123,"title_zh":"...","summary_zh":"..."}]}

Items:
${listing}`;

  try {
    const res = await invokeLLM({
      messages: [
        { role: "system", content: "You are a professional news translator for a geopolitical intelligence platform. Return JSON only." },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    });

    const items = JSON.parse(res.choices[0].message.content).items ?? [];

    for (const it of items) {
      if (!it.id || !it.title_zh) continue;
      await db.execute(sql`
        UPDATE articles
        SET titleZh = ${String(it.title_zh).slice(0, 690)},
            summaryZh = ${it.summary_zh ? String(it.summary_zh) : null}
        WHERE id = ${Number(it.id)}`);
      ok++;
    }
    console.log(`  批次 ${Math.floor(i / BATCH) + 1}: ${items.length} 条`);
  } catch (err) {
    fail += chunk.length;
    console.log(`  批次 ${Math.floor(i / BATCH) + 1} 失败: ${String(err?.message).slice(0, 90)}`);
  }
  await new Promise(r => setTimeout(r, 400));
}

console.log(`\nDone. ok=${ok} fail=${fail}`);
process.exit(0);