import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak2", c, "utf8");

const map = [
  // 按钮
  ["> GENERATING...<", "> 生成中...<"],
  ["> GENERATE REPORT<", "> 生成报告<"],

  // 表格与卡片标签
  ['"ARTICLES"', '"文章数"'],
  ['"BREAKING"', '"突发"'],
  ['"AVG IMP."', '"平均影响"'],
  ['"RELIABILITY"', '"可信度"'],
  ['"COUNTRY"', '"国家"'],
  ['"LANG"', '"语言"'],
  ['"TYPE"', '"类型"'],
  ['"BIAS"', '"立场"'],
  ['"ACTION"', '"操作"'],
  ['"REMOVE"', '"移除"'],
  ['"COMPARE"', '"对比"'],
  ['"TOPIC"', '"主题"'],
  ['"TOTAL"', '"总计"'],
  ['"TOP COUNTRY"', '"主要国家"'],
  ['"COVERAGE"', '"覆盖度"'],
  ['"Total"', '"总计"'],
  ['"Breaking"', '"突发"'],
  ['"Articles"', '"文章"'],
  ['"Coverage"', '"覆盖"'],

  // 情感
  ['"NEGATIVE"', '"负面"'],
  ['"NEUTRAL"', '"中性"'],
  ['"POSITIVE"', '"正面"'],
  ['"MIXED"', '"混合"'],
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