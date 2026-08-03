import fs from "node:fs";

const p = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(p, "utf8");
fs.writeFileSync(p + ".bak", c, "utf8");
const eol = c.includes("\r\n") ? "\r\n" : "\n";

// ── 1. 确认 countryZh 的导出名 ──
const cz = fs.readFileSync("client/src/lib/countryZh.ts", "utf8");
const exportMatch = cz.match(/export\s+(?:const|function)\s+(\w+)/);
const czName = exportMatch ? exportMatch[1] : null;
console.log("countryZh 导出名:", czName);

// ── 2. 在 import 区后插入映射表 + 国家导入 ──
const mapBlock = [
  ``,
  `// 信源属性中文映射（显示层，不改数据）`,
  `const TYPE_ZH: Record<string,string> = { broadcast:"广播", wire:"通讯社", independent:"独立", digital:"数字" };`,
  `const BIAS_ZH: Record<string,string> = { "center-right":"中右", "state":"官方", "center":"中间", "center-left":"中左", "right":"右倾", "left":"左倾" };`,
  `const LANG_ZH: Record<string,string> = { Arabic:"阿拉伯语", English:"英语", Persian:"波斯语", Turkish:"土耳其语", Hebrew:"希伯来语", Kurdish:"库尔德语", French:"法语", Somali:"索马里语", Dari:"达里语", Pashto:"普什图语", Urdu:"乌尔都语", en:"英语" };`,
  `const zhType = (v?: string) => v ? (TYPE_ZH[v.toLowerCase()] ?? v.toUpperCase()) : "";`,
  `const zhBias = (v?: string) => v ? (BIAS_ZH[v.toLowerCase()] ?? v) : "中间";`,
  `const zhLang = (v?: string) => v ? (LANG_ZH[v] ?? v.toUpperCase()) : "";`,
  ``,
].join(eol);

// 插在最后一个顶部 import 后
const importRegex = /^import .*?;$/gm;
let lastImportEnd = 0;
let m;
while ((m = importRegex.exec(c)) !== null) lastImportEnd = m.index + m[0].length;
c = c.slice(0, lastImportEnd) + eol + mapBlock + c.slice(lastImportEnd);
console.log("✓ 映射表已插入");

// ── 3. 改四行渲染 ──
const repl = [
  // language: {ag.language?.toUpperCase()...} → {zhLang(ag.language)}
  [/\{ag\.language\?\.toUpperCase\(\)[^}]*\}/, "{zhLang(ag.language)}"],
  // type: {ag.type?.toUpperCase()...} → {zhType(ag.type)}
  [/\{ag\.type\?\.toUpperCase\(\)[^}]*\}/, "{zhType(ag.type)}"],
  // bias: {ag.bias ?? "CENTER"...} → {zhBias(ag.bias)}
  [/\{ag\.bias \?\? "CENTER"[^}]*\}/, "{zhBias(ag.bias)}"],
];
let cnt = 0;
for (const [re, to] of repl) {
  if (re.test(c)) { c = c.replace(re, to); cnt++; }
  else console.log("✗ 未匹配:", re.source.slice(0, 40));
}

// country: {ag.country} → {czName ? `{国家映射(ag.country)}` : 原样}
if (czName) {
  // 先加 import
  if (!c.includes(`from "@/lib/countryZh"`) && !c.includes(`from '../../lib/countryZh'`)) {
    c = c.replace(mapBlock, `import { ${czName} } from "@/lib/countryZh";${eol}${mapBlock}`);
  }
  // 改 country 渲染
  if (c.includes("{ag.country}")) {
    c = c.replace("{ag.country}", `{${czName}[ag.country] ?? ag.country}`);
    cnt++;
    console.log("✓ country 映射已加");
  }
} else {
  console.log("⚠ countryZh 导出名没识别，country 保持英文");
}

fs.writeFileSync(p, c, "utf8");
console.log(`\n共改 ${cnt} 处渲染`);