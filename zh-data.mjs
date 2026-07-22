import fs from "node:fs";

const path = "client/src/pages/tabs/DataTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  // 架构层
  ['label: "DATA SOURCES",', 'label: "数据源",'],
  ['label: "INGESTION LAYER",', 'label: "采集层",'],
  ['label: "PROCESSING ENGINE",', 'label: "处理引擎",'],
  ['label: "INTELLIGENCE STORE",', 'label: "情报存储",'],
  ['label: "ANALYTICS LAYER",', 'label: "分析层",'],
  ['label: "PRESENTATION LAYER",', 'label: "展示层",'],

  // 区域
  ["label: 'Middle East' }", "label: '中东' }"],
  ["label: 'Europe' }", "label: '欧洲' }"],
  ["label: 'East Asia' }", "label: '东亚' }"],
  ["label: 'Asia Pacific' }", "label: '亚太' }"],
  ["label: 'South Asia' }", "label: '南亚' }"],
  ["label: 'Central Asia' }", "label: '中亚' }"],
  ["label: 'Sub-Saharan Africa' }", "label: '撒哈拉以南非洲' }"],
  ["label: 'North Africa' }", "label: '北非' }"],
  ["label: 'Americas' }", "label: '美洲' }"],
  ["label: 'Latin America' }", "label: '拉丁美洲' }"],

  // 主题快捷查询
  ['{ label: "War & Conflict", query:', '{ label: "战争冲突", query:'],
  ['{ label: "Economy", query:', '{ label: "经济", query:'],
  ['{ label: "Politics", query:', '{ label: "政治", query:'],
  ['{ label: "Energy", query:', '{ label: "能源", query:'],
  ['{ label: "Diplomacy", query:', '{ label: "外交", query:'],
  ['{ label: "Humanitarian", query:', '{ label: "人道", query:'],
  ['{ label: "Security", query:', '{ label: "安全", query:'],
  ['{ label: "Nuclear", query:', '{ label: "核问题", query:'],

  // 网络视图
  [">ALL<", ">全部<"],
  [">NEWS FLOW NETWORK<", ">新闻流网络<"],
  [">COUNTRY CO-MENTION NETWORK<", ">国家共现网络<"],
  ['title="Expand"', 'title="展开"'],
  [">Click any row to inspect the connection in detail<", ">点击任意行查看连接详情<"],
  [">FROM<", ">来源<"],
  [">CO-MENTIONS<", ">共现次数<"],
  [">TOPICS<", ">主题<"],
  [">COUNTRY VOLUME RANK<", ">国家报道量排名<"],

  // 分析
  [">INTELLIGENCE ANALYTICS<", ">情报分析<"],
  ['{ label: "TOTAL ARTICLES", value:', '{ label: "文章总数", value:'],
  ['{ label: "BREAKING NEWS", value:', '{ label: "突发新闻", value:'],
  ['{ label: "TOPICS TRACKED", value:', '{ label: "追踪主题", value:'],
  ['{ label: "AVG SENTIMENT", value:', '{ label: "平均情感", value:'],
  [">TOPIC DISTRIBUTION RADAR<", ">主题分布雷达<"],
  [">COUNTRY INTELLIGENCE HEATMAP<", ">国家情报热力图<"],

  // 主标签页
  [">DATA EXPLORER<", ">数据浏览器<"],
  ['label: "Architecture", icon:', 'label: "架构", icon:'],
  ['label: "Population", icon:', 'label: "人口", icon:'],
  ['label: "UN Sources", icon:', 'label: "联合国数据源", icon:'],
  ['label: "News Agencies", icon:', 'label: "新闻机构", icon:'],
  ['label: "Facilities", icon:', 'label: "设施", icon:'],
  ['label: "Google News", icon:', 'label: "谷歌新闻", icon:'],
  ['label: "News Flow", icon:', 'label: "新闻流", icon:'],
  ['label: "Analytics", icon:', 'label: "分析", icon:'],
  ['{ label: "Articles", value: articleStats?.total', '{ label: "文章", value: articleStats?.total'],
  ['{ label: "Breaking", value: articleStats?.breaking', '{ label: "突发", value: articleStats?.breaking'],
  ['{ label: "Facilities", value: facilityStats?.total', '{ label: "设施", value: facilityStats?.total'],

  // 架构页
  [">DATA ARCHITECTURE<", ">数据架构<"],
  [">active<", ">运行中<"],
  ['{ label: "TOTAL MODULES", value:', '{ label: "模块总数", value:'],
  ['{ label: "ARCHITECTURE LAYERS", value:', '{ label: "架构层数", value:'],
  ['{ label: "TECHNOLOGIES", value:', '{ label: "技术栈", value:'],
  [">MODULE INVENTORY BY LAYER<", ">分层模块清单<"],

  // 人口页
  [">POPULATION INTELLIGENCE<", ">人口情报<"],
  ['{ label: "Total Population", value: fmtM(popTotalM), sub: `${region} Region`', '{ label: "总人口", value: fmtM(popTotalM), sub: `${region} 区域`'],
  ['{ label: "Displaced Persons", value: fmtM(popDisplacedM), sub: "Internal IDPs"', '{ label: "流离失所者", value: fmtM(popDisplacedM), sub: "境内流离失所"'],
  ['{ label: "Refugees", value: fmtM(popRefugeesM), sub: "Cross-border"', '{ label: "难民", value: fmtM(popRefugeesM), sub: "跨境"'],
  ['{ label: "At Risk", value: fmtM(popAtRiskM), sub: "Conflict zones"', '{ label: "高危人口", value: fmtM(popAtRiskM), sub: "冲突地区"'],
  [">Critical<", ">危急<"],
  [">countries<", ">个国家<"],
  [">COUNTRY BREAKDOWN<", ">分国明细<"],
  [">COUNTRY<", ">国家<"],
  [">SOURCES<", ">数据来源<"],

  // 联合国数据源
  [">VERIFIED DATA SOURCES<", ">已核实数据源<"],
  ['{ label: "UN Agencies", count:', '{ label: "联合国机构", count:'],
  ['{ label: "Int\'l Orgs", count:', '{ label: "国际组织", count:'],
  ['{ label: "Research", count:', '{ label: "研究机构", count:'],
  ['{ label: "API Available", count:', '{ label: "提供 API", count:'],
  ['placeholder="Search sources by name or category..."', 'placeholder="按名称或类别搜索数据源..."'],

  // 新闻机构
  [">NEWS AGENCIES DATABASE<", ">新闻机构库<"],
  ['{ label: "TOTAL AGENCIES", value:', '{ label: "机构总数", value:'],
  ['{ label: "RSS ACTIVE", value:', '{ label: "RSS 可用", value:'],
  ['{ label: "COUNTRIES", value: new Set(agencies', '{ label: "国家数", value: new Set(agencies'],
  ['{ label: "LANGUAGES", value:', '{ label: "语言数", value:'],
  ['placeholder="Search by name, country, or language..."', 'placeholder="按名称、国家或语言搜索..."'],
  [">BIAS DISTRIBUTION<", ">立场分布<"],
  [">AGENCY<", ">机构<"],
  [">TYPE<", ">类型<"],
  [">LANGUAGE<", ">语言<"],
  [">BIAS<", ">立场<"],
  [">RSS FEEDS<", ">RSS 源<"],
  [">LINK<", ">链接<"],

  // 设施
  [">FACILITIES DATABASE<", ">设施库<"],
  ['{ label: "TOTAL FACILITIES", value:', '{ label: "设施总数", value:'],
  ['{ label: "CRITICAL THREAT", value:', '{ label: "危急威胁", value:'],
  ['{ label: "HIGH THREAT", value:', '{ label: "高威胁", value:'],
  ['{ label: "COUNTRIES", value: Object.keys(facilityStats', '{ label: "国家数", value: Object.keys(facilityStats'],
  [">BY FACILITY TYPE<", ">按设施类型<"],
  [">THREAT HEATMAP BY COUNTRY<", ">按国家威胁热力图<"],
  [">FACILITY DISTRIBUTION BY COUNTRY<", ">按国家设施分布<"],

  // 谷歌新闻
  [">GOOGLE NEWS INTELLIGENCE<", ">谷歌新闻情报<"],
  ["placeholder={`Search Google News for ${region}... (Enter to open)`}", "placeholder={`在谷歌新闻搜索 ${region}...（回车打开）`}"],
  [">CRAWLED<", ">已抓取<"],
  [">articles in DB<", ">篇入库<"],
  [">Open<", ">打开<"],
  [">Sorted by recency<", ">按时间排序<"],
  [">No crawled articles yet<", ">暂无抓取文章<"],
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