import fs from "node:fs";

const path = "server/routers.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak2", c, "utf8");

const from = `          id: articles.id,
          title: articles.title,
          country: articles.country,`;

const to = `          id: articles.id,
          title: sql<string>\`COALESCE(NULLIF(\${articles.titleZh}, ''), \${articles.title})\`,
          country: articles.country,`;

const n = c.split(from).length - 1;
if (!n) {
  console.log("未匹配，实际含 title: articles.title 的行：");
  c.split("\n").forEach((l, i) => {
    if (l.includes("title: articles.title")) console.log(`  ${i + 1}: ${JSON.stringify(l)}`);
  });
} else {
  c = c.split(from).join(to);
  fs.writeFileSync(path, c, "utf8");
  console.log(`替换 ${n} 处`);
}