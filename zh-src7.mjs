import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak7", c, "utf8");

// 语言映射函数
const helper = `const LANG_ZH: Record<string, string> = {
  ar: "阿语", en: "英语", fa: "波斯语", tr: "土耳其语", he: "希伯来语",
  ur: "乌尔都语", ps: "普什图语", ku: "库尔德语", fr: "法语", ru: "俄语",
  zh: "中文", de: "德语", es: "西语",
};
function langZh(v?: string | null): string {
  const k = String(v ?? "en").toLowerCase();
  return LANG_ZH[k] ?? k.toUpperCase();
}
`;

const map = [
  ["{stats.totalArticles?.toLocaleString() ?? 0} ARTICLES", "{stats.totalArticles?.toLocaleString() ?? 0} 篇文章"],
  ["{agency.language && <span>{agency.language.toUpperCase()}</span>}", "{agency.language && <span>{langZh(agency.language)}</span>}"],
  ["<span>{feeds.length} RSS</span>", "<span>{feeds.length} 个 RSS</span>"],
  ["{articleCount.toLocaleString()} articles</span>", "{articleCount.toLocaleString()} 篇</span>"],
  ["{ label: '语言', value: (agency.language || 'en').toUpperCase() }", "{ label: '语言', value: langZh(agency.language) }"],
  ["title={`Last ${points.length} runs — peak ${maxVal} articles`}", "title={`最近 ${points.length} 次运行 — 峰值 ${maxVal} 篇`}"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 55));
}

// 插入 helper：定位最后一条 import 的结束行
if (!c.includes("function langZh")) {
  const lines = c.split("\n");
  let lastImportEnd = -1;
  for (let i = 0; i < Math.min(lines.length, 120); i++) {
    const t = lines[i].trim();
    if (t.startsWith("import ")) {
      if (t.includes(" from ") || t.endsWith(";")) lastImportEnd = i;
      else {
        for (let j = i + 1; j < i + 40; j++) {
          if (lines[j].includes(" from ")) { lastImportEnd = j; i = j; break; }
        }
      }
    }
  }
  if (lastImportEnd >= 0) {
    lines.splice(lastImportEnd + 1, 0, "", ...helper.trimEnd().split("\n"));
    c = lines.join("\n");
    console.log("helper 已插入第", lastImportEnd + 2, "行");
    hit++;
  } else console.log("未找到 import 结尾，helper 未插入");
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));