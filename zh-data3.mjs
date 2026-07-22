import fs from "node:fs";

const path = "client/src/pages/tabs/DataTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["{layer.count} modules", "{layer.count} 个模块"],
  ['"HIDE SYSTEM MODULES"', '"收起系统模块"'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from);
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));