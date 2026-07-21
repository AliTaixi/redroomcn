import fs from "node:fs";

const path = "server/crawler.ts";
let c = fs.readFileSync(path, "utf8");

const lines = c.split("\n");
const idx = lines.findIndex(l => l.includes("await matchFacilitiesInArticle(articleId"));

if (idx < 0) {
  console.log("未找到调用行");
} else if (lines.some(l => l.includes("translateArticleAsync(articleId"))) {
  console.log("已存在调用，跳过");
} else {
  console.log("参照行:", JSON.stringify(lines[idx]));
  const indent = lines[idx].match(/^\s*/)[0];
  const eol = lines[idx].endsWith("\r") ? "\r" : "";
  lines.splice(idx + 1, 0, `${indent}await translateArticleAsync(articleId, title, content);${eol}`);
  fs.writeFileSync(path, lines.join("\n"), "utf8");
  console.log("已插入翻译调用");
}