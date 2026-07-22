import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["INTELLIGENCE COMPARISON MATRIX", "情报对比矩阵"],
  ['<Plus size={9} /> ADD {mode === "sources" ? "SOURCE" : modeConfig[mode].label.slice(0, -1)}', '<Plus size={9} /> 添加{mode === "sources" ? "信源" : modeConfig[mode].label}'],
  ['label="// THREAT SCORE MATRIX"', 'label="// 威胁评分矩阵"'],
  ['label="// ARTICLE VOLUME COMPARISON"', 'label="// 文章量对比"'],
  ['label="// SENTIMENT DISTRIBUTION"', 'label="// 情感分布"'],
  ['label="// 14-DAY ACTIVITY TIMELINE"', 'label="// 14 天活动时间线"'],
  ['label="// TOPIC COVERAGE RADAR"', 'label="// 主题覆盖雷达"'],
  ["<Globe size={8} /> LIVE MAP", "<Globe size={8} /> 实时地图"],
  [">TOT:{total}<", ">总计:{total}<"],
  [">BRK:{breaking}<", ">突发:{breaking}<"],
  [">NEG:{negative}<", ">负面:{negative}<"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 50));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));