import fs from "node:fs";

const path = "client/src/pages/tabs/VerifyTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak3", c, "utf8");

// 1. 在类型定义后插入映射函数
const anchor = 'type VerifySubPage = "verify" | "narratives" | "fimi";';
const helper = anchor + `
const SUBPAGE_ZH: Record<string, string> = {
  verify: "核查", narratives: "叙事", fimi: "FIMI",
};
const subPageZh = (p: string) => SUBPAGE_ZH[p] ?? p.toUpperCase();`;

let hit = 0;
const miss = [];

if (c.includes(anchor) && !c.includes("subPageZh")) {
  c = c.replace(anchor, helper);
  hit++;
  console.log("subPageZh 已插入");
} else if (c.includes("subPageZh")) {
  console.log("已存在，跳过");
} else {
  miss.push("类型定义锚点");
}

// 2. 替换三处渲染
const map = [
  ['{p === "fimi" ? <>{p.toUpperCase()} <Lock size={8} className="text-red-400/70"/></> : p.toUpperCase()}',
   '{p === "fimi" ? <>{subPageZh(p)} <Lock size={8} className="text-red-400/70"/></> : subPageZh(p)}'],
];

for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; console.log(`标签渲染替换 ${n} 处`); }
  else miss.push(from.slice(0, 50));
}

fs.writeFileSync(path, c, "utf8");
console.log(`\n共替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));