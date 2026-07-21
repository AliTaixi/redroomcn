import mysql from "mysql2/promise";

// 用 Unicode 码点构造，避免复制粘贴时的字符变体问题
const cp = (...codes) => String.fromCodePoint(...codes);

const rows = [
  [cp(0x627,0x6cc,0x631,0x646,0x627), "organizations", "IRNA", "伊朗通讯社", "organization"],
  [cp(0x625,0x64a,0x631,0x627,0x646), "locations", "Iran", "伊朗", "location"],
  [cp(0x627,0x6cc,0x631,0x627,0x646), "locations", "Iran", "伊朗", "location"],
  [cp(0x62a,0x647,0x631,0x627,0x646), "locations", "Tehran", "德黑兰", "location"],
  [cp(0x625,0x633,0x628,0x627,0x646,0x64a,0x627), "locations", "Spain", "西班牙", "location"],
  [cp(0x631,0x648,0x633,0x64a,0x627), "locations", "Russia", "俄罗斯", "location"],
  [cp(0x648,0x627,0x634,0x646,0x637,0x646), "locations", "Washington", "华盛顿", "location"],
  [cp(0x625,0x633,0x631,0x627,0x626,0x64a,0x644), "locations", "Israel", "以色列", "location"],
  [cp(0x628,0x631,0x64a,0x637,0x627,0x646,0x64a,0x627), "locations", "United Kingdom", "英国", "location"],
  [cp(0x627,0x644,0x643,0x648,0x64a,0x62a), "locations", "Kuwait", "科威特", "location"],
  [cp(0x62d,0x645,0x627,0x633), "organizations", "Hamas", "哈马斯", "organization"],
  [cp(0x644,0x646,0x62f,0x646), "locations", "London", "伦敦", "location"],
];

const c = await mysql.createConnection(process.env.DATABASE_URL);
for (const [raw, type, en, zh, cat] of rows) {
  await c.execute(
    `INSERT INTO entity_aliases (raw, entityType, canonicalEn, canonicalZh, category, isNoise, freq)
     VALUES (?, ?, ?, ?, ?, 0, 0)
     ON DUPLICATE KEY UPDATE canonicalEn=VALUES(canonicalEn), canonicalZh=VALUES(canonicalZh), category=VALUES(category)`,
    [raw, type, en, zh, cat]
  );
  console.log(`✓ ${raw} [${type}] → ${zh}`);
}
await c.end();
process.exit(0);