import fs from "node:fs";

const path = "drizzle/schema.ts";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const lines = c.split("\n");
const idx = lines.findIndex(l => l.includes("titleAr"));

if (idx < 0) {
  console.log("未找到 titleAr 行");
} else {
  console.log("参照行:", JSON.stringify(lines[idx]));
  const indent = lines[idx].match(/^\s*/)[0];
  lines.splice(idx + 1, 0,
    `${indent}titleZh: varchar("titleZh", { length: 700 }),`,
    `${indent}summaryZh: text("summaryZh"),`
  );
  fs.writeFileSync(path, lines.join("\n"), "utf8");
  console.log("已插入 titleZh / summaryZh");
}