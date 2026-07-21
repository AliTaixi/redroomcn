import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
const c = fs.readFileSync(path, "utf8");
const lines = c.split("\n");

const start = lines.findIndex(l => l.includes('<div className="mb-3">') && lines[l ? 0 : 0]);
let s = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("setIntelOnly(v =>")) { s = i - 1; break; }
}
if (s < 0 || !lines[s].includes('className="mb-3"')) {
  console.log("定位失败，s =", s, JSON.stringify(lines[s]));
  process.exit(1);
}

let e = -1;
for (let i = s; i < s + 15; i++) {
  if (lines[i].includes("</button>")) { e = i + 1; break; }
}
if (e < 0 || !lines[e].includes("</div>")) {
  console.log("结束行定位失败, e =", e, JSON.stringify(lines[e]));
  process.exit(1);
}

const block = lines.splice(s, e - s + 1);
console.log(`取出 ${block.length} 行（原第 ${s + 1}-${e + 1} 行）`);

const anchor = lines.findIndex(l => l.includes("overflow-y-auto p-3"));
if (anchor < 0) { console.log("锚点未找到"); process.exit(1); }

lines.splice(anchor + 1, 0, ...block);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log(`已插入第 ${anchor + 2} 行（筛选栏顶部）`);