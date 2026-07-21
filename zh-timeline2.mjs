import fs from "node:fs";

const path = "server/routers.ts";
let c = fs.readFileSync(path, "utf8");
if (!fs.existsSync(path + ".bak2")) fs.writeFileSync(path + ".bak2", c, "utf8");

const ZH = "title: sql<string>`COALESCE(NULLIF(${articles.titleZh}, ''), ${articles.title})`";

const lines = c.split("\n");
let hit = 0;

const out = lines.map(l => {
  if (!l.includes("title: articles.title")) return l;
  hit++;
  return l.split("title: articles.title").join(ZH);
});

fs.writeFileSync(path, out.join("\n"), "utf8");
console.log(`替换 ${hit} 行`);