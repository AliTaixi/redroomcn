import fs from "node:fs";

const path = "client/src/pages/tabs/LiveTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak3", c, "utf8");

const map = [
  [
    "{[['Critical','#ef4444'],['High','#f97316'],['Medium','#f59e0b'],['Low','#22c55e'],['Minimal','#64748b']].map(([l,c]) => (",
    "{[['危急','#ef4444'],['高','#f97316'],['中','#f59e0b'],['低','#22c55e'],['极低','#64748b']].map(([l,c]) => (",
  ],
  [
    "{[['critical','#ef4444'],['high','#f97316'],['medium','#f59e0b']].map(([l,c]) => (",
    "{[['危急','#ef4444'],['高','#f97316'],['中','#f59e0b']].map(([l,c]) => (",
  ],
  [
    "{topics[0] ?? 'General'}</span>",
    "{TOPIC_MAP[topics[0]]?.label ?? topics[0] ?? '综合'}</span>",
  ],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  if (c.includes(from)) {
    const n = c.split(from).length - 1;
    c = c.split(from).join(to);
    hit += n;
  } else miss.push(from);
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换成功 ${hit} 处`);
if (miss.length) {
  console.log(`\n未匹配 ${miss.length} 条：`);
  miss.forEach(m => console.log("  " + m.slice(0, 70)));
}