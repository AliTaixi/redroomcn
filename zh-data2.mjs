import fs from "node:fs";

const path = "client/src/pages/tabs/DataTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak2", c, "utf8");

const map = [
  ["Intelligence pipeline — from raw sources to actionable insights.", "情报流水线 — 从原始信源到可用洞察"],
  ["101 MENA news agencies, UN agencies, OSINT feeds, satellite data", "101 家中东新闻机构、联合国机构、开源情报源、卫星数据"],
  ["RSS crawlers, API connectors, web scrapers, Google News RSS", "RSS 爬虫、API 连接器、网页抓取、谷歌新闻 RSS"],
  ["NLP entity extraction, sentiment analysis, topic classification, deduplication", "NLP 实体抽取、情感分析、主题分类、去重"],
  ["MySQL database, S3 object storage, graph relationships", "MySQL 数据库、S3 对象存储、图关系"],
  ["Real-time statistics, trend detection, threat scoring, network analysis", "实时统计、趋势检测、威胁评分、网络分析"],
  ["Live map, network graph, data explorer, comparison tools, news feed", "实时地图、关系图谱、数据浏览器、对比工具、情报流"],
  ["SHOW SYSTEM MODULES", "查看系统模块"],
  ["// SYSTEM STATS", "// 系统统计"],
  ['badge: "NEW"', 'badge: "新"'],
  ['badge: "HOT"', 'badge: "热"'],
  ["{layer.modules} modules", "{layer.modules} 个模块"],
  ["} modules</span>", "} 个模块</span>"],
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