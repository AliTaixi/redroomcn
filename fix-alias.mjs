import mysql from "mysql2/promise";

const rows = [
  ["US", "organizations", "United States", "美国", "location", 0],
  ["US", "locations", "United States", "美国", "location", 0],
  ["تهران", "locations", "Tehran", "德黑兰", "location", 0],
  ["تهران", "organizations", "Tehran", "德黑兰", "location", 0],
  ["ايرنا", "organizations", "IRNA", "伊朗通讯社", "organization", 0],
  ["ايرنا", "locations", "IRNA", "伊朗通讯社", "organization", 0],
  ["بريطانيا", "locations", "United Kingdom", "英国", "location", 0],
];

const c = await mysql.createConnection(process.env.DATABASE_URL);
for (const [raw, type, en, zh, cat, noise] of rows) {
  await c.execute(
    `INSERT INTO entity_aliases (raw, entityType, canonicalEn, canonicalZh, category, isNoise, freq)
     VALUES (?, ?, ?, ?, ?, ?, 0)
     ON DUPLICATE KEY UPDATE canonicalEn=VALUES(canonicalEn), canonicalZh=VALUES(canonicalZh),
       category=VALUES(category), isNoise=VALUES(isNoise)`,
    [raw, type, en, zh, cat, noise]
  );
  console.log(`✓ ${raw} [${type}] → ${zh}`);
}
await c.end();
process.exit(0);