import fs from "node:fs";

const path = "server/routers.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const lines = c.split("\n");
const idx = lines.findIndex(l => l.includes("getArticles(input)") && !l.includes("serializeArticle"));

if (idx < 0) {
  console.log("未找到目标行。含 getArticles( 的行：");
  lines.forEach((l, i) => {
    if (l.includes("getArticles(")) console.log(`  ${i + 1}: ${JSON.stringify(l.trim())}`);
  });
} else {
  console.log("原行:", JSON.stringify(lines[idx].trim()));
  lines[idx] = lines[idx].replace(
    "getArticles(input)",
    "getArticles(input).then(rows => rows.map(serializeArticle))"
  );
  console.log("新行:", JSON.stringify(lines[idx].trim()));
  fs.writeFileSync(path, lines.join("\n"), "utf8");
}