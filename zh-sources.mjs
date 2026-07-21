import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  // 信号状态
  ["label: 'LIVE',", "label: '实时',"],
  ["label: 'WARM',", "label: '温',"],
  ["label: 'COLD',", "label: '冷',"],
  ["label: 'STALE',", "label: '停滞',"],
  ["label: 'NO DATA',", "label: '无数据',"],

  // 主标题与按钮
  [">Source Intelligence Registry<", ">信源情报登记库<"],
  ['title="Export registry as CSV"', 'title="导出为 CSV"'],
  ['title="Bulk import sources from CSV"', 'title="从 CSV 批量导入"'],
  [">CLICK TO FILTER<", ">点击筛选<"],
  [">AVG RELIABILITY<", ">平均可信度<"],
  [">NETWORK BIAS INDEX<", ">立场分布指数<"],
  ['placeholder="Search sources..."', 'placeholder="搜索信源..."'],
  [">NO SOURCES MATCH FILTERS<", ">无匹配信源<"],

  // 新增表单
  ["{ label: 'SOURCE NAME *', key: 'name', placeholder: 'e.g. Al Jazeera English' }", "{ label: '信源名称 *', key: 'name', placeholder: '如 Al Jazeera English' }"],
  ["{ label: 'COUNTRY *', key: 'country', placeholder: 'e.g. Qatar' }", "{ label: '国家 *', key: 'country', placeholder: '如 Qatar' }"],
  ["{ label: 'WEBSITE', key: 'website', placeholder: 'https://...' }", "{ label: '网站', key: 'website', placeholder: 'https://...' }"],
  ["{ label: 'LOGO URL', key: 'logoUrl', placeholder: 'https://...' }", "{ label: 'Logo 链接', key: 'logoUrl', placeholder: 'https://...' }"],
  [">SOURCE TYPE<", ">信源类型<"],
  [">POLITICAL BIAS<", ">政治立场<"],
  [">LANGUAGE<", ">语言<"],
  [">REGION<", ">区域<"],
  [">SOURCE DESCRIPTION<", ">信源简介<"],
  ['placeholder="Brief intelligence profile of this source..."', 'placeholder="该信源的简要情报画像..."'],
  [">ABORT<", ">取消<"],
  [">BULK SOURCE IMPORT<", ">批量导入信源<"],

  // 表格
  [">RELIABILITY<", ">可信度<"],
  [">SENTIMENT<", ">情感<"],
  ['title="Acquire signal"', 'title="立即采集"'],
  ['title="Edit source"', 'title="编辑信源"'],
  ['title="Decommission"', 'title="停用"'],
  ["{ label: 'SOURCE', field: 'name' }", "{ label: '信源', field: 'name' }"],
  ["{ label: 'COUNTRY', field: 'country' }", "{ label: '国家', field: 'country' }"],
  ["{ label: 'TYPE/BIAS', field: null }", "{ label: '类型/立场', field: null }"],
  ["{ label: 'TIER', field: 'reliability' }", "{ label: '等级', field: 'reliability' }"],
  ["{ label: 'HEALTH', field: 'lastCrawled' }", "{ label: '健康度', field: 'lastCrawled' }"],
  ["{ label: 'ARTICLES', field: 'articleCount' }", "{ label: '文章数', field: 'articleCount' }"],
  ["{ label: 'SENTIMENT', field: null }", "{ label: '情感', field: null }"],
  ["{ label: 'ACTIONS', field: null }", "{ label: '操作', field: null }"],

  // 详情面板
  [">SOURCE PROFILE<", ">信源画像<"],
  ["{ label: 'COUNTRY', value: agency.country }", "{ label: '国家', value: agency.country }"],
  ["{ label: 'LANGUAGE', value:", "{ label: '语言', value:"],
  ["{ label: 'REGION', value: agency.region }", "{ label: '区域', value: agency.region }"],
  ["{ label: 'FOUNDED', value:", "{ label: '成立年份', value:"],
  ["{ label: 'RELIABILITY', value:", "{ label: '可信度', value:"],
  ["{ label: 'RSS FEEDS', value:", "{ label: 'RSS 源数', value:"],
  [">RELIABILITY SCORE<", ">可信度评分<"],
  [">TOTAL<", ">总计<"],
  [">HOSTILE<", ">敌意<"],
  [">POSITIVE<", ">正面<"],
  [">Last crawled<", ">上次抓取<"],
  [">Last article<", ">最新文章<"],
  [">Crawl freq<", ">抓取频率<"],

  // 筛选栏
  ['placeholder="Search source or country…"', 'placeholder="搜索信源或国家…"'],
  ['<SelectValue placeholder="TYPE"/>', '<SelectValue placeholder="类型"/>'],
  ['<SelectValue placeholder="BIAS"/>', '<SelectValue placeholder="立场"/>'],
  ['<SelectValue placeholder="TIER"/>', '<SelectValue placeholder="等级"/>'],
  [">ALL TYPES<", ">全部类型<"],
  [">ALL BIAS<", ">全部立场<"],
  [">ALL TIERS<", ">全部等级<"],
  [">WINDOW:<", ">时间窗：<"],
  [">STATUS<", ">状态<"],
  [">FREQ<", ">频率<"],
  [">DARK<", ">深色<"],
  [">OSM<", ">街道<"],
  [">Error Rate: <", ">错误率：<"],
  [">Last 24h crawl window<", ">最近 24 小时抓取窗口<"],
  [">ACTIVE<", ">启用<"],
  [">INACT.<", ">停用<"],
  [">REL.<", ">可信度<"],
  [">ARTS.<", ">文章<"],
  [">ARTICLE FREQUENCY<", ">文章频次<"],
  [">DOMINANT BIAS<", ">主导立场<"],
  [">Dismiss<", ">关闭<"],
  [">SIGNAL STATUS<", ">信号状态<"],
  ["{ color: '#22d3ee', label: 'All Active' }", "{ color: '#22d3ee', label: '全部启用' }"],
  ["{ color: 'var(--intel-yellow)', label: 'Mixed' }", "{ color: 'var(--intel-yellow)', label: '混合' }"],
  ["{ color: '#6b7280', label: 'All Inactive' }", "{ color: '#6b7280', label: '全部停用' }"],
  ["{ color: 'var(--intel-red)', label: 'Very High' }", "{ color: 'var(--intel-red)', label: '极高' }"],
  ["{ color: 'var(--intel-yellow)', label: 'High' }", "{ color: 'var(--intel-yellow)', label: '高' }"],
  ["{ color: '#10b981', label: 'Medium' }", "{ color: '#10b981', label: '中' }"],
  ["{ color: '#0ea5e9', label: 'Low' }", "{ color: '#0ea5e9', label: '低' }"],
  ["{ color: '#374151', label: 'None' }", "{ color: '#374151', label: '无' }"],

  // 任务优先级
  ["label: 'LOW' }", "label: '低' }"],
  ["label: 'NORMAL' }", "label: '常规' }"],
  ["label: 'HIGH' }", "label: '高' }"],
  ["label: 'CRITICAL' }", "label: '危急' }"],

  // 调度频率
  ["{ label: 'Every 15 min', cron:", "{ label: '每 15 分钟', cron:"],
  ["{ label: 'Every 30 min', cron:", "{ label: '每 30 分钟', cron:"],
  ["{ label: 'Every hour',   cron:", "{ label: '每小时', cron:"],
  ["{ label: 'Every 2h',     cron:", "{ label: '每 2 小时', cron:"],
  ["{ label: 'Every 4h',     cron:", "{ label: '每 4 小时', cron:"],
  ["{ label: 'Every 6h',     cron:", "{ label: '每 6 小时', cron:"],
  ["{ label: 'Every 12h',    cron:", "{ label: '每 12 小时', cron:"],
  ["{ label: 'Daily 06:00',  cron:", "{ label: '每日 06:00', cron:"],
  ["{ label: 'Daily 12:00',  cron:", "{ label: '每日 12:00', cron:"],
  ["{ label: 'Custom',       cron:", "{ label: '自定义', cron:"],

  // 任务卡片
  ['title="Execute Now"', 'title="立即执行"'],
  ['title="Edit Mission"', 'title="编辑任务"'],
  ['title="Delete"', 'title="删除"'],
  ['title="Force stop this run"', 'title="强制停止本次运行"'],
  [">RUNS<", ">运行次数<"],
  [">ARTICLES<", ">文章数<"],
  [">TARGETS<", ">目标<"],
  [">NEXT RUN<", ">下次运行<"],
  [">NO RUN DATA<", ">暂无运行数据<"],
  [">YIELD / RUN<", ">单次产出<"],

  // 任务编辑
  [">MISSION IDENTITY<", ">任务标识<"],
  ['placeholder="e.g. MENA Daily Sweep"', 'placeholder="如 中东每日巡检"'],
  [">DESCRIPTION<", ">描述<"],
  ['placeholder="Mission objective..."', 'placeholder="任务目标..."'],
  [">PRIORITY LEVEL<", ">优先级<"],
  [">CLASSIFICATION<", ">密级<"],
  [">ACQUISITION SCHEDULE<", ">采集计划<"],
  [">RECURRING<", ">周期执行<"],
  [">Format: min hour day month weekday<", ">格式：分 时 日 月 周<"],
  [">TARGET SELECTION<", ">目标选择<"],
  ["{ mode: 'all', label: 'ALL ACTIVE',", "{ mode: 'all', label: '全部启用',"],
  ["{ mode: 'region', label: 'BY REGION',", "{ mode: 'region', label: '按区域',"],
  ["{ mode: 'type', label: 'BY TYPE',", "{ mode: 'type', label: '按类型',"],
  ["{ mode: 'manual', label: 'MANUAL',", "{ mode: 'manual', label: '手动指定',"],
  [">YIELD THRESHOLD ALERT<", ">产出阈值告警<"],
  [">Fire owner alert if a run yields fewer than this many new articles. Set to 0 to disable.<", ">单次运行新增文章少于该值时告警，设为 0 关闭。<"],
  [">min articles / run<", ">篇/次<"],
  [">FEED HEALTH CHECK<", ">源健康检查<"],

  // 执行统计
  ["{ label: 'TOTAL RUNS', value:", "{ label: '总运行次数', value:"],
  ["{ label: 'ARTICLES', value: mission.totalArticlesCollected", "{ label: '文章数', value: mission.totalArticlesCollected"],
  ["{ label: 'STATUS', value: mission.isRunning", "{ label: '状态', value: mission.isRunning"],
  ["{ label: 'SCHEDULE', value: formatCronHuman", "{ label: '计划', value: formatCronHuman"],
  [">EXECUTION LOG<", ">执行日志<"],
  [">NO EXECUTION HISTORY<", ">暂无执行记录<"],

  // 采集中心
  [">SIGNAL ACQUISITION CENTER<", ">信号采集中心<"],
  ["{ label: 'ACTIVE MISSIONS', value:", "{ label: '启用任务', value:"],
  ["{ label: 'RUNNING NOW', value:", "{ label: '运行中', value:"],
  ["{ label: 'TOTAL MISSIONS', value:", "{ label: '任务总数', value:"],
  ["{ label: 'ARTICLES COLLECTED', value:", "{ label: '已采集文章', value:"],
  ["{ label: 'LEGACY SCHEDULE', value:", "{ label: '旧版调度', value:"],
  [">IMMEDIATE ACQUISITION<", ">立即采集<"],
  [">One-shot sweeps outside mission schedule<", ">不受任务计划约束的单次巡检<"],
  [">FULL SWEEP<", ">全量巡检<"],
  [">All active sources<", ">所有启用信源<"],
  [">BREAKING SWEEP<", ">突发巡检<"],
  [">Priority sources only<", ">仅优先信源<"],
  [">SCHEDULED MISSIONS<", ">计划任务<"],
  [">NO MISSIONS DEPLOYED<", ">尚未部署任务<"],
  [">Create your first acquisition mission to begin automated intelligence collection<", ">创建第一个采集任务以启动自动化情报收集<"],
  [">LEGACY SCHEDULER STATUS<", ">旧版调度器状态<"],
  ["{ label: 'GENERAL CRAWL', enabled:", "{ label: '常规抓取', enabled:"],
  ["{ label: 'BREAKING CRAWL', enabled:", "{ label: '突发抓取', enabled:"],
  [">INTERVAL<", ">间隔<"],
  [">LAST RUN<", ">上次运行<"],

  // 主标签页
  ["{ id: 'sources', label: 'SOURCE REGISTRY',", "{ id: 'sources', label: '信源登记',"],
  ["{ id: 'map', label: 'GEO MAP',", "{ id: 'map', label: '地理分布',"],
  ["{ id: 'fetching', label: 'ACQUISITION',", "{ id: 'fetching', label: '采集任务',"],
  ["label: 'Open Live Monitor →'", "label: '打开实时监控 →'"],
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