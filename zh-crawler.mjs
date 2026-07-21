import fs from "node:fs";

const path = "server/crawler.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const from = `        await matchFacilitiesInArticle(articleId, entities);
      }`;

const to = `        await matchFacilitiesInArticle(articleId, entities);
        await translateArticleAsync(articleId, title, content);
      }`;

const helper = `/** Fire-and-forget: translate title and summary into Simplified Chinese */
async function translateArticleAsync(
  articleId: number,
  title: string,
  content: string,
): Promise<void> {
  try {
    const res = await invokeLLM({
      messages: [
        { role: 'system', content: 'You are a professional news translator for a geopolitical intelligence platform. Return JSON only.' },
        { role: 'user', content: \`Translate into Simplified Chinese. Use standard Chinese names for people, places and organizations (Trump -> 特朗普, Tehran -> 德黑兰, IRGC -> 伊朗革命卫队). Concise news-headline register, no commentary.

Return {"title_zh":"...","summary_zh":"..."}

TITLE: \${title}
SUMMARY: \${(content ?? '').substring(0, 300)}\` },
      ],
      response_format: { type: 'json_object' },
    });
    const raw = res.choices?.[0]?.message?.content;
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed.title_zh) return;
    const db = await getDb();
    if (!db) return;
    await db.update(articles).set({
      titleZh: String(parsed.title_zh).slice(0, 690),
      summaryZh: parsed.summary_zh ? String(parsed.summary_zh) : null,
    }).where(eq(articles.id, articleId));
  } catch {
    // silently ignore — article already saved without translation
  }
}

/** Fire-and-forget: enrich an already-saved article with LLM entity extraction */`;

const anchor = "/** Fire-and-forget: enrich an already-saved article with LLM entity extraction */";

let hit = 0;
const miss = [];

if (c.includes(from)) { c = c.replace(from, to); hit++; } else miss.push("调用点");
if (c.includes(anchor)) { c = c.replace(anchor, helper); hit++; } else miss.push("函数插入锚点");

fs.writeFileSync(path, c, "utf8");
console.log(`替换成功 ${hit} 处`);
if (miss.length) { console.log("未匹配: " + miss.join(", ")); }