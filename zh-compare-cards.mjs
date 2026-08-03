import fs from "node:fs";
const p = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(p, "utf8");
fs.writeFileSync(p + ".bak3", c, "utf8");

let cnt = 0;

// ── 1. 加主题中文映射（在已有的 zhLang 函数后面加 zhTopic）──
const anchor = `const zhLang = (v?: string) => v ? (LANG_ZH[v] ?? v.toUpperCase()) : "";`;
if (!c.includes("TOPIC_ZH")) {
  const topicMap = `const zhLang = (v?: string) => v ? (LANG_ZH[v] ?? v.toUpperCase()) : "";
const TOPIC_ZH: Record<string,string> = { "WAR/CONFLICT":"战争冲突", "ECONOMY":"经济", "POLITICS":"政治", "TECHNOLOGY":"科技", "ENERGY":"能源", "DIPLOMACY":"外交", "SECURITY":"安全", "HUMANITARIAN":"人道" };
const zhTopic = (v?: string) => { if (!v) return ""; const u = v.toUpperCase(); return TOPIC_ZH[u] ?? v; };`;
  c = c.replace(anchor, topicMap);
  cnt++;
  console.log("✓ 主题映射已加");
}

// ── 2. 卡片标题国家名（476行）：{c} → {COUNTRY_ZH[c] ?? c} ──
const titleOld = `<div style={{ fontSize: 13, fontWeight: 600, color: "#e5e7eb" }}>{c}</div>`;
const titleNew = `<div style={{ fontSize: 13, fontWeight: 600, color: "#e5e7eb" }}>{COUNTRY_ZH[c] ?? c}</div>`;
if (c.includes(titleOld)) { c = c.replace(titleOld, titleNew); cnt++; console.log("✓ 卡片国家名标题已改"); }
else console.log("✗ 卡片标题未匹配");

// ── 3. 主题标签（501行）：{t.substring(0, 8)} → {zhTopic(t)} ──
const topicOld = `{t.substring(0, 8)} <span style={{ color }}>{cnt}</span>`;
const topicNew = `{zhTopic(t)} <span style={{ color }}>{cnt}</span>`;
if (c.includes(topicOld)) { c = c.replace(topicOld, topicNew); cnt++; console.log("✓ 主题标签已改"); }
else console.log("✗ 主题标签未匹配");

fs.writeFileSync(p, c, "utf8");
console.log(`\n共改 ${cnt} 处`);
