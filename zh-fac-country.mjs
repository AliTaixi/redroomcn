import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bakc", c, "utf8");

const map = [
  ["{fac.country}</td>", "{countryZh(fac.country)}</td>"],
  ["{selectedFac.type} · {selectedFac.country}", "{selectedFac.type} · {countryZh(selectedFac.country)}"],
  ["<MapPin size={8} />{cand.country}{cand.city ? `, ${cand.city}` : ''}", "<MapPin size={8} />{countryZh(cand.country)}{cand.city ? `, ${cand.city}` : ''}"],
  ['<span className="text-[8px] font-mono text-muted-foreground/70">{cand.country}</span>', '<span className="text-[8px] font-mono text-muted-foreground/70">{countryZh(cand.country)}</span>'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 50));
}

// 插入 import（定位最后一条 import 的结束行）
if (!c.includes('from "@/lib/countryZh"')) {
  const lines = c.split("\n");
  let lastEnd = -1;
  for (let i = 0; i < Math.min(lines.length, 130); i++) {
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
  const eol = lines[lastEnd].endsWith("\r") ? "\r" : "";
  lines.splice(lastEnd + 1, 0, `import { countryZh } from "@/lib/countryZh";${eol}`);
  c = lines.join("\n");
  console.log("import 已插入第", lastEnd + 2, "行");
  hit++;
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));