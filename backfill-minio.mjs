import { Client } from "minio";
import mysql from "mysql2/promise";

// ── 主题键 → 目录映射 ──
const TOPIC_DIR = {
  "WAR/CONFLICT": "war-conflict",
  "ECONOMY": "economy",
  "POLITICS": "politics",
  "TECHNOLOGY": "technology",
  "ENERGY": "energy",
  "DIPLOMACY": "diplomacy",
  "SECURITY": "security",
  "HUMANITARIAN": "humanitarian",
};
const BUCKET = "redroom-raw";

// ── MinIO 客户端（容器内用服务名 minio:9000）──
const minio = new Client({
  endPoint: "minio",
  port: 9000,
  useSSL: false,
  accessKey: "redroom",
  secretKey: "redroom123",
});

// ── 数据库连接（容器内用服务名 db）──
const db = await mysql.createConnection({
  host: "db", port: 3306,
  user: "redroom", password: "redroom", database: "redroom",
});

const [rows] = await db.execute(
  "SELECT id, title, content, url, publishedAt, agencyId, language, country, author, topics FROM articles"
);
console.log(`读取 ${rows.length} 篇文章`);

const counter = {};   // 各目录计数
let written = 0, uncategorized = 0, fail = 0;

for (const a of rows) {
  // 组装原始数据 JSON
  const payload = JSON.stringify({
    id: a.id,
    title: a.title,
    content: a.content,
    url: a.url,
    publishedAt: a.publishedAt,
    agencyId: a.agencyId,
    language: a.language,
    country: a.country,
    author: a.author,
  }, null, 2);

  // 解析 topics（JSON 数组）
  let topics = [];
  try {
    topics = typeof a.topics === "string" ? JSON.parse(a.topics) : (a.topics || []);
  } catch { topics = []; }

  // 映射到目录，无主题归 uncategorized
  let dirs = topics.map(t => TOPIC_DIR[t]).filter(Boolean);
  if (dirs.length === 0) { dirs = ["uncategorized"]; uncategorized++; }

  // 每个目录各写一份
  try {
    for (const dir of dirs) {
      const key = `${dir}/${a.id}.json`;
      await minio.putObject(BUCKET, key, payload, Buffer.byteLength(payload),
        { "Content-Type": "application/json" });
      counter[dir] = (counter[dir] || 0) + 1;
    }
    // 主路径写回 storageKey（用第一个目录）
    await db.execute("UPDATE articles SET storageKey = ? WHERE id = ?",
      [`${dirs[0]}/${a.id}.json`, a.id]);
    written++;
    if (written % 200 === 0) console.log(`  已处理 ${written} 篇...`);
  } catch (e) {
    fail++;
    console.error(`  文章 ${a.id} 失败: ${e.message}`);
  }
}

console.log("\n=== 回填完成 ===");
console.log(`处理成功: ${written} 篇，失败: ${fail} 篇，无主题: ${uncategorized} 篇`);
console.log("各主题文件数:");
for (const [dir, n] of Object.entries(counter).sort((a,b) => b[1]-a[1])) {
  console.log(`  ${dir}: ${n}`);
}

await db.end();
process.exit(0);