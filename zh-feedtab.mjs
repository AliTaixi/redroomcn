import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const helpers = `function tierLabel(tier: string): string {
  return THREAT_TIERS.find(x => x.id === tier)?.label ?? tier;
}

function sentimentZh(s) {
  return s === "negative" ? "负面" : s === "positive" ? "正面" : "中性";
}

function getThreatTier(article: any): string {`;

const map = [
  ["function getThreatTier(article: any): string {", helpers],
  ['label: "War & Conflict",', 'label: "战争冲突",'],
  ['label: "Economy",', 'label: "经济",'],
  ['label: "Politics",', 'label: "政治",'],
  ['label: "Technology",', 'label: "科技",'],
  ['label: "Energy",', 'label: "能源",'],
  ['label: "Diplomacy",', 'label: "外交",'],
  ['label: "Security",', 'label: "安全",'],
  ['label: "Humanitarian",', 'label: "人道",'],
  ['label: "ALL TRAFFIC",', 'label: "全部",'],
  ['label: "FLASH",', 'label: "特急",'],
  ['label: "CRITIC",', 'label: "紧急",'],
  ['label: "PRIORITY",', 'label: "优先",'],
  ['label: "ROUTINE",', 'label: "常规",'],
  ['label: "STATE",', 'label: "官媒",'],
  ['label: "INTL",', 'label: "国际",'],
  ['label: "INDEP",', 'label: "独立",'],
  ['label: "WIRE",', 'label: "通讯社",'],
  ['label: "DIGITAL",', 'label: "数字",'],
  ['label: "BCAST",', 'label: "广播",'],
  ['label: "General" }', 'label: "综合" }'],
  ['return "JUST NOW";', 'return "刚刚";'],
  ["`${Math.floor(diff / 60)}M AGO`", "`${Math.floor(diff / 60)} 分钟前`"],
  ["`${Math.floor(diff / 3600)}H AGO`", "`${Math.floor(diff / 3600)} 小时前`"],
  ['d.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase()', 'd.toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" })'],
  ['tracking-wider">IMPACT</span>', 'tracking-wider">影响</span>'],
  ["INTELLIGENCE BRIEF</span>", "情报简报</span>"],
  ['"⚠ FLASH TRAFFIC — IMMEDIATE DISSEMINATION REQUIRED"', '"⚠ 特急情报 — 需立即分发"'],
  ['"◆ CRITIC — HIGHEST PRIORITY INTELLIGENCE"', '"◆ 紧急 — 最高优先级情报"'],
  ['"▲ PRIORITY INTELLIGENCE REPORT"', '"▲ 优先级情报报告"'],
  ['"● ROUTINE INTELLIGENCE SUMMARY"', '"● 常规情报摘要"'],
  ['mb-1">SUBJECT LINE</div>', 'mb-1">标题</div>'],
  ['{ label: "SOURCE", value: agency?.name ?? `Agency #${article.agencyId}` },', '{ label: "来源", value: agency?.name ?? `信源 #${article.agencyId}` },'],
  ['{ label: "COUNTRY", value: article.country ?? "UNKNOWN" },', '{ label: "国家", value: article.country ?? "未知" },'],
  ['{ label: "TIMESTAMP", value: article.publishedAt ? formatTimestamp(article.publishedAt) : "UNKNOWN" },', '{ label: "时间", value: article.publishedAt ? formatTimestamp(article.publishedAt) : "未知" },'],
  ['{ label: "CLASSIFICATION", value: tier.toUpperCase() },', '{ label: "等级", value: tierLabel(tier) },'],
  ['{ label: "SENTIMENT", value: (article.sentiment ?? "neutral").toUpperCase() },', '{ label: "情感", value: sentimentZh(article.sentiment) },'],
  ['{ label: "IMPACT SCORE", value: `${article.importance ?? 5}/10` },', '{ label: "影响评分", value: `${article.importance ?? 5}/10` },'],
  ['mb-2">TOPIC CLASSIFICATION</div>', 'mb-2">主题分类</div>'],
  ['mb-2">NAMED ENTITIES DETECTED</div>', 'mb-2">识别实体</div>'],
  ['mb-2">EXECUTIVE SUMMARY</div>', 'mb-2">内容摘要</div>'],
  ['mb-2">KEYWORDS</div>', 'mb-2">关键词</div>'],
  ["size={11} /> READ SOURCE", "size={11} /> 阅读原文"],
  ["size={11} /> EXPLORE GRAPH", "size={11} /> 关系图谱"],
  ["size={11} /> VERIFY INTEL", "size={11} /> 情报核查"],
  ["REF: ART-", "编号 ART-"],
  ["INTEL FILTERS</span>", "情报筛选</span>"],
  ["size={8} /> CLR (", "size={8} /> 清除 ("],
  ["size={9} /> TIME WINDOW", "size={9} /> 时间范围"],
  ["size={9} /> THREAT TIER", "size={9} /> 威胁等级"],
  ["size={9} /> SENTIMENT ANALYSIS", "size={9} /> 情感分析"],
  ['{ id: "all",      label: "ALL",      color: "#6b7280" },', '{ id: "all",      label: "全部",   color: "#6b7280" },'],
  ['{ id: "negative", label: "NEG",      color: "#ef4444" },', '{ id: "negative", label: "负面",   color: "#ef4444" },'],
  ['{ id: "neutral",  label: "NEU",      color: "#f59e0b" },', '{ id: "neutral",  label: "中性",   color: "#f59e0b" },'],
  ['{ id: "positive", label: "POS",      color: "#10b981" },', '{ id: "positive", label: "正面",   color: "#10b981" },'],
  ["size={9} /> TOPIC CLASSIFICATION", "size={9} /> 主题分类"],
  ["size={9} /> GEO FILTER", "size={9} /> 地域筛选"],
  ['">ALL REGIONS</option>', '">全部国家</option>'],
  ["size={9} /> SOURCE MATRIX", "size={9} /> 信源矩阵"],
  ["INTELLIGENCE FEED</span>", "情报流</span>"],
  ['tracking-wider">LIVE</span>', 'tracking-wider">实时</span>'],
  ["{filtered.length} INTERCEPTS", "{filtered.length} 条情报"],
  ["                REFRESH", "                刷新"],
  ['placeholder="SEARCH INTERCEPTS..."', 'placeholder="搜索情报..."'],
  ["FLASH TRAFFIC — IMMEDIATE DISSEMINATION</span>", "特急情报 — 需立即分发</span>"],
  ["{breaking?.length} INTERCEPTS</span>", "{breaking?.length} 条</span>"],
  ["size={9} /> SOURCE", "size={9} /> 原文"],
  ["size={9} /> GRAPH", "size={9} /> 图谱"],
  ['mb-1">NO INTERCEPTS FOUND</div>', 'mb-1">未找到情报</div>'],
  ['mb-4">ADJUST FILTER PARAMETERS OR CLEAR ACTIVE FILTERS</div>', 'mb-4">请调整筛选条件或清除已选筛选</div>'],
  ["                      CLEAR ALL FILTERS", "                      清除全部筛选"],
  ["size={7} /> TRENDING", "size={7} /> 热点"],
  ["size={8} /> SOURCE", "size={8} /> 原文"],
  ["size={8} /> GRAPH", "size={8} /> 图谱"],
  ["size={8} /> VERIFY", "size={8} /> 核查"],
  ["size={8} /> BRIEF", "size={8} /> 简报"],
  ['{(article.sentiment ?? "neutral").toUpperCase()}', "{sentimentZh(article.sentiment)}"],
  ["LOAD MORE INTERCEPTS ({filtered.length - paged.length} REMAINING)", "加载更多（剩余 {filtered.length - paged.length} 条）"],
  ["SIGINT PANEL</span>", "SIGINT 面板</span>"],
  ["size={9} /> ENTITY RADAR", "size={9} /> 实体雷达"],
  ["size={9} /> GEO DISTRIBUTION", "size={9} /> 地域分布"],
  ["size={9} /> THREAT MATRIX", "size={9} /> 威胁矩阵"],
  ["size={9} /> SIGNAL INTERCEPTS", "size={9} /> 信号截获"],
  ['mb-2">SYSTEM STATUS</div>', 'mb-2">系统状态</div>'],
  ['{ label: "FEED STATUS", value: "ACTIVE", color: "#10b981" },', '{ label: "数据流", value: "正常", color: "#10b981" },'],
  ['{ label: "TOTAL INTERCEPTS", value: String(articles?.length ?? 0), color: "#06b6d4" },', '{ label: "情报总数", value: String(articles?.length ?? 0), color: "#06b6d4" },'],
  ['{ label: "FLASH TRAFFIC", value: String(tierCounts.flash ?? 0), color: "#ef4444" },', '{ label: "特急情报", value: String(tierCounts.flash ?? 0), color: "#ef4444" },'],
  ['{ label: "SOURCES ONLINE", value: String(Object.keys(agencyMap).length), color: "#f59e0b" },', '{ label: "在线信源", value: String(Object.keys(agencyMap).length), color: "#f59e0b" },'],
  [': "UNKNOWN"}', ': "未知"}'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  if (c.includes(from)) { c = c.split(from).join(to); hit++; }
  else miss.push(from);
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换成功 ${hit} 条`);
if (miss.length) {
  console.log(`\n未匹配 ${miss.length} 条：`);
  miss.forEach(m => console.log("  " + m));
}