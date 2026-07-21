import mysql from "mysql2/promise";
const c = await mysql.createConnection(process.env.DATABASE_URL);

const [rows] = await c.query(
  "SELECT entitiesJson FROM articles WHERE entitiesJson IS NOT NULL AND CHAR_LENGTH(entitiesJson) >= 80"
);

const cnt = new Map();
for (const r of rows) {
  let e;
  try { e = JSON.parse(r.entitiesJson); } catch { continue; }
  for (const k of Object.keys(e)) {
    for (const v of (e[k] ?? [])) {
      const s = String(v).trim();
      if (/^[\u0600-\u06FF\s]{3,8}$/.test(s)) {
        const key = `${k}||${s}`;
        cnt.set(key, (cnt.get(key) ?? 0) + 1);
      }
    }
  }
}

[...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).forEach(([k, n]) => {
  const [type, raw] = k.split("||");
  console.log(`${String(n).padStart(3)}  [${type}] ${raw}  codes=${[...raw].map(ch => ch.codePointAt(0).toString(16)).join(",")}`);
});

await c.end();
process.exit(0);