import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");
const lines = c.split("\n");

// 找到 helper 块的起止
const s = lines.findIndex(l => l.includes("const THREAT_ZH: Record"));
if (s < 0) { console.log("未找到 helper"); process.exit(1); }

let e = -1;
for (let i = s; i < s + 30; i++) {
  if (lines[i].includes("function statusZh")) {
    for (let j = i; j < i + 6; j++) {
      if (lines[j].trim() === "}") { e = j; break; }
    }
    break;
  }
}
if (e < 0) { console.log("未找到 helper 结尾"); process.exit(1); }

const block = lines.splice(s, e - s + 1);
console.log(`取出 helper ${block.length} 行（原第 ${s + 1}-${e + 1} 行）`);

// 找到最后一条 import 语句的结束行
let lastImportEnd = -1;
for (let i = 0; i < Math.min(lines.length, 120); i++) {
  const t = lines[i].trim();
  if (t.startsWith("import ")) {
    if (t.includes(" from ") || t.endsWith(";")) lastImportEnd = i;
    else {
      for (let j = i + 1; j < i + 40; j++) {
        if (lines[j].includes(" from ")) { lastImportEnd = j; i = j; break; }
      }
    }
  }
}
if (lastImportEnd < 0) { console.log("未找到 import 结尾"); process.exit(1); }

console.log("最后一条 import 在第", lastImportEnd + 1, "行:", JSON.stringify(lines[lastImportEnd].trim().slice(0, 60)));

lines.splice(lastImportEnd + 1, 0, "", ...block);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log("helper 已移到 import 之后");