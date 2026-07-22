import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak9", c, "utf8");

// 1. 在 NODE_TYPES 定义后加映射函数
const anchor = "const NODE_TYPES = ['article','agency','author','country','person','organization','facility','keyword'];";
const helper = anchor + `
const NODE_ZH: Record<string, string> = {
  article: '文章', agency: '信源', author: '作者', country: '国家',
  person: '人物', organization: '组织', facility: '设施', keyword: '关键词',
};
const nodeZh = (t: string) => NODE_ZH[String(t).toLowerCase()] ?? t;`;

let hit = 0;
const miss = [];

if (c.includes(anchor) && !c.includes("const nodeZh")) {
  c = c.replace(anchor, helper);
  hit++;
  console.log("nodeZh 函数已插入");
} else if (c.includes("const nodeZh")) {
  console.log("nodeZh 已存在，跳过");
} else {
  miss.push("NODE_TYPES 锚点");
}

// 2. 修掉多余的 types
const map = [
  ["种连线 types", "种连线"],
];

for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from);
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));

// 3. 打印两处循环内的渲染行，供下一步确认
const L = c.split("\n");
console.log("\n--- 节点筛选循环（约 1895 行） ---");
for (let i = 1893; i < 1935; i++) {
  if (/\{type\}|capitalize/.test(L[i] ?? "")) console.log(i + 1, (L[i] ?? "").trim().slice(0, 110));
}
console.log("\n--- 节点清单循环（约 2308 行） ---");
for (let i = 2306; i < 2340; i++) {
  if (/\{type\}|capitalize/.test(L[i] ?? "")) console.log(i + 1, (L[i] ?? "").trim().slice(0, 110));
}