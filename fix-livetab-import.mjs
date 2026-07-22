import fs from "node:fs";

const path = "client/src/pages/tabs/LiveTab.tsx";
const c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bakimp", c, "utf8");
const lines = c.split("\n");

// 找到那行错位的 import
const idx = lines.findIndex(l => l.includes('import { countryZh }'));
if (idx < 0) { console.log("未找到 countryZh import"); process.exit(1); }
console.log(`错位行在第 ${idx + 1} 行，前一行是: ${JSON.stringify(lines[idx - 1].trim())}`);

// 取出这行
const [moved] = lines.splice(idx, 1);

// 找到所有 import 真正结束的位置
let lastEnd = -1;
for (let i = 0; i < Math.min(lines.length, 120); i++) {
  const t = lines[i].trim();
  if (t.startsWith("import ")) {
    if (t.includes(" from ")) lastEnd = i;
    else {
      for (let j = i + 1; j < i + 50; j++) {
        if (lines[j].includes(" from ")) { lastEnd = j; i = j; break; }
      }
    }
  }
}
if (lastEnd < 0) { console.log("未找到 import 区结尾"); process.exit(1); }
console.log(`import 区结束于第 ${lastEnd + 1} 行: ${JSON.stringify(lines[lastEnd].trim().slice(0, 60))}`);

lines.splice(lastEnd + 1, 0, moved);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log("已移到 import 区之后");