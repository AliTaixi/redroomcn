import fs from "node:fs";

const path = "client/src/pages/tabs/VerifyTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak2", c, "utf8");

const map = [
  // 六层描述
  ['description: "The originating news agency — who published this article, where, and with what editorial stance.",', 'description: "发布该文章的新闻机构 — 谁发布、在哪里发布、持何种编辑立场。",'],
  ['description: "How the article entered the platform — RSS parsing, crawl timestamp, deduplication check.",', 'description: "文章如何进入平台 — RSS 解析、抓取时间戳、去重校验。",'],
  ['description: "Automated analysis applied to the raw text — topic classification, sentiment scoring, country detecti', 'description: "对原文的自动分析 — 主题分类、情感评分、国家识别'],
  ['description: "LLM-powered entity extraction — people, organizations, locations, facilities, and events mentioned in', 'description: "基于 LLM 的实体抽取 — 文中提及的人物、组织、地点、设施与事件'],
  ['description: "How the article is persisted — database record ID, facility link records, storage key, creation times', 'description: "文章如何持久化 — 数据库记录 ID、设施关联记录、存储键、创建时间'],
  ['description: "Where this article surfaces in the platform — which tabs display it, external link verification, and ', 'description: "文章在平台中的呈现位置 — 哪些标签页展示它、外链核验状态'],

  // 按钮
  ["<ListChecks size={10}/> Wizard", "<ListChecks size={10}/> 向导"],
  ["<History size={10}/> History", "<History size={10}/> 历史"],

  // 空状态提示
  ["Type at least 2 characters to search articles by title or keyword", "输入至少 2 个字符，按标题或关键词搜索文章"],
  ["Then select an article to trace its full data journey through all 6 pipeline layers", "然后选择一篇文章，追踪其在六层流水线中的完整数据路径"],

  // 标签
  ['{ tab: "VERIFY Trail", icon: <CheckCircle2 size={10}/>, active: true, reason: "This provenance view" }', '{ tab: "核查轨迹", icon: <CheckCircle2 size={10}/>, active: true, reason: "当前溯源视图" }'],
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