import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak6", c, "utf8");

// 1. 插入映射函数
const helper = `const LINK_ZH: Record<string, string> = {
  authored: "撰写", covers: "报道", "mentioned in": "提及", "referenced in": "引用",
  "published by": "发布", located: "位于", related: "相关",
};
function linkZh(v?: string | null): string {
  const k = String(v ?? "").toLowerCase();
  return LINK_ZH[k] ?? String(v ?? "");
}
`;

if (!c.includes("function linkZh")) {
  const lines = c.split("\n");
  let lastEnd = -1;
  for (let i = 0; i < Math.min(lines.length, 120); i++) {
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
  lines.splice(lastEnd + 1, 0, "", ...helper.trimEnd().split("\n"));
  c = lines.join("\n");
  console.log("helper 已插入第", lastEnd + 2, "行");
}

// 2. 替换渲染处
const map = [
  ["{Object.values(linkTypeCounts).filter(Boolean).length} t", "{Object.values(linkTypeCounts).filter(Boolean).length} 种连线 t"],
];

let hit = 0;
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
}

fs.writeFileSync(path, c, "utf8");
console.log(`额外替换 ${hit} 处`);
console.log("\n注意：连线类型标签（Authored/Covers等）需要手工确认渲染处，见下一步");