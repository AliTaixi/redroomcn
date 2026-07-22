import fs from "node:fs";

const path = "client/src/pages/tabs/VerifyTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["国家识别on, breaking flag.", "国家识别、突发标记。"],
  ["国家识别on, breaking flag.\"", "国家识别、突发标记。\""],
  ["与事件 the article.", "与事件。"],
  ["创建时间tamp.", "创建时间戳。"],
  ["外链核验状态view/share metrics.", "外链核验状态、浏览与分享指标。"],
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

// 打印实际内容供确认
console.log("\n--- 当前六层描述 ---");
c.split("\n").forEach((l, i) => {
  if (l.includes("description:")) console.log(i + 1, l.trim().slice(0, 110));
});