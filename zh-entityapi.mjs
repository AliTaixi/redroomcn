import fs from "node:fs";

const path = "server/routers.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bake", c, "utf8");

const lines = c.split("\n");
const idx = lines.findIndex(l => l.includes("eventTimeline: publicProcedure"));

if (idx < 0) {
  console.log("未找到 eventTimeline 锚点");
  process.exit(1);
}

const eol = lines[idx].endsWith("\r") ? "\r" : "";
const block = [
  "    entityAliases: publicProcedure",
  "      .query(async () => {",
  "        const db = await getDb();",
  "        if (!db) return [];",
  "        const rows = await db.execute(sql`SELECT raw, entityType, canonicalZh, canonicalEn, category, isNoise FROM entity_aliases`);",
  "        return (rows[0] as any[]).map(r => ({",
  "          raw: String(r.raw),",
  "          entityType: String(r.entityType),",
  "          label: String(r.canonicalZh || r.canonicalEn || r.raw),",
  "          category: r.category ? String(r.category) : null,",
  "          isNoise: Boolean(r.isNoise),",
  "        }));",
  "      }),",
].map(l => l + eol);

lines.splice(idx, 0, ...block);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log(`已插入 entityAliases 接口（第 ${idx + 1} 行）`);