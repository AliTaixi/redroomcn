import mysql from "mysql2/promise";

const c = await mysql.createConnection(process.env.DATABASE_URL);
const [r] = await c.query(
  "SELECT raw, entityType, canonicalZh, canonicalEn, isNoise FROM entity_aliases WHERE raw IN (?, ?, ?)",
  ["US", "تهران", "ايرنا"]
);
console.log(r.length ? r : "三条都不在表里");

const [n] = await c.query("SELECT COUNT(*) AS n FROM entity_aliases");
console.log("表内总条数:", n[0].n);

await c.end();
process.exit(0);