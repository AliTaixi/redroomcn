import fs from "node:fs";

const path = "server/db.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  [
    "    title: (row.title as string) ?? '',\n    titleAr: (row.titleAr as string | null) ?? null,",
    "    title: ((row.titleZh as string | null) || (row.title as string)) ?? '',\n    titleOriginal: (row.title as string) ?? '',\n    titleZh: (row.titleZh as string | null) ?? null,\n    titleAr: (row.titleAr as string | null) ?? null,",
  ],
  [
    "    summary: (row.summary as string | null) ?? null,",
    "    summary: ((row.summaryZh as string | null) || (row.summary as string | null)) ?? null,\n    summaryOriginal: (row.summary as string | null) ?? null,",
  ],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  if (c.includes(from)) { c = c.split(from).join(to); hit++; }
  else miss.push(from.slice(0, 60));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换成功 ${hit} 条`);
if (miss.length) { console.log("\n未匹配："); miss.forEach(m => console.log("  " + m)); }