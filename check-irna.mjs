import mysql from "mysql2/promise";
const c = await mysql.createConnection(process.env.DATABASE_URL);
const [r] = await c.query(
  "SELECT raw, entityType, canonicalZh FROM entity_aliases WHERE raw LIKE ?",
  ["%ايرنا%"]
);
console.log("表内记录:", r);

const [a] = await c.query(
  "SELECT entitiesJson FROM articles WHERE entitiesJson LIKE ? LIMIT 3",
  ["%ايرنا%"]
);
a.forEach(x => {
  const e = JSON.parse(x.entitiesJson);
  for (const k of Object.keys(e)) {
    if ((e[k] ?? []).some(v => String(v).includes("ايرنا"))) console.log("出现在:", k, "→", e[k]);
  }
});
await c.end();
process.exit(0);