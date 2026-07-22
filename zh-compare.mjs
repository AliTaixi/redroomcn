import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  ['label: "COUNTRIES"', 'label: "国家"'],
  ['label: "SOURCES"', 'label: "信源"'],
  ['label: "REGIONS"', 'label: "区域"'],
  ['label: "TOPICS"', 'label: "主题"'],
  [">TARGETS:<", ">对比对象：<"],
  [">INTELLIGENCE PROFILE<", ">情报画像<"],
  ['title="View on Live Map"', 'title="在实时地图中查看"'],
  [">INTELLIGENCE BRIEF<", ">情报简报<"],
  [">CLASSIFICATION: UNCLASSIFIED // OSINT<", ">密级：非密 // 开源情报<"],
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