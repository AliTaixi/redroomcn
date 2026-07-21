import fs from "node:fs";

const path = "client/src/pages/IntelPlatform.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  ['label: "LIVE", icon: <Globe size={12} />, description: "Real-time Map Intelligence"', 'label: "实时", icon: <Globe size={12} />, description: "实时地图情报"'],
  ['label: "COMPARE", icon: <BarChart3 size={12} />, description: "Regional Analysis"', 'label: "对比", icon: <BarChart3 size={12} />, description: "区域对比分析"'],
  ['label: "DATA", icon: <Database size={12} />, description: "Data Explorer"', 'label: "数据", icon: <Database size={12} />, description: "数据浏览器"'],
  ['label: "FEED", icon: <Rss size={12} />, description: "News Feed"', 'label: "情报流", icon: <Rss size={12} />, description: "新闻情报流"'],
  ['label: "EXPLORE", icon: <Network size={12} />, description: "Network Graph"', 'label: "探查", icon: <Network size={12} />, description: "关系网络图"'],
  ['label: "SOURCES", icon: <Radio size={12} />, description: "Source Management"', 'label: "信源", icon: <Radio size={12} />, description: "信源管理"'],
  ['label: "VERIFY", icon: <CheckCircle2 size={12} />, description: "Data Provenance"', 'label: "核查", icon: <CheckCircle2 size={12} />, description: "数据溯源"'],
  ['label: "FACILITIES", icon: <Shield size={12} />, description: "Facility Intelligence Registry"', 'label: "设施", icon: <Shield size={12} />, description: "设施情报库"'],
  ["toast.success(`Global Intelligence Sweep`, {", "toast.success(`全球情报扫描`, {"],
  ["description: `${result.agenciesCrawled} agencies across all regions — watch the Fetching Monitor`,", "description: `已启动 ${result.agenciesCrawled} 个信源 — 请查看抓取监控`,"],
  ["toast.success(`Intelligence Update`, {", "toast.success(`情报更新`, {"],
  ["description: `Crawl jobs started for ${selectedRegion} — watch the Fetching Monitor`,", "description: `${selectedRegion} 抓取任务已启动 — 请查看抓取监控`,"],
  ['toast.error("Crawl failed", { description: "Check network connectivity" });', 'toast.error("抓取失败", { description: "请检查网络连接" });'],
  ['<span className="text-muted-foreground">ART: <span className="text-primary">{stats?.total ?? \'—\'}</span></span>', '<span className="text-muted-foreground">文章 <span className="text-primary">{stats?.total ?? \'—\'}</span></span>'],
  ['<span className="text-muted-foreground">BREAK: <span className="text-danger">{stats?.breaking ?? \'—\'}</span></span>', '<span className="text-muted-foreground">突发 <span className="text-danger">{stats?.breaking ?? \'—\'}</span></span>'],
  ['<span className="text-muted-foreground">TODAY: <span className="text-neon">{stats?.today ?? \'—\'}</span></span>', '<span className="text-muted-foreground">今日 <span className="text-neon">{stats?.today ?? \'—\'}</span></span>'],
  ['title={ov.labelOverride ?? "Open Region Intelligence Selector"}', 'title={ov.labelOverride ?? "打开区域情报选择器"}'],
  ["title={`Trigger intelligence crawl${activeMissionCount > 0 ? ` · ${activeMissionCount} active mission${activeMissionCount !== 1 ? 's' : ''}` : ''}`}", "title={`触发情报抓取${activeMissionCount > 0 ? ` · ${activeMissionCount} 个进行中任务` : ''}`}"],
  ["{ov.labelOverride ?? (crawling ? 'CRAWLING' : 'CRAWL')}", "{ov.labelOverride ?? (crawling ? '抓取中' : '抓取')}"],
  ["title={ov.labelOverride ?? (isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen')}", "title={ov.labelOverride ?? (isFullscreen ? '退出全屏' : '进入全屏')}"],
  ['title="Documentation"', 'title="文档"'],
  ["{ov.labelOverride ?? 'DOCS'}", "{ov.labelOverride ?? '文档'}"],
  ['title="Toggle theme"', 'title="切换主题"'],
  ["{ov.labelOverride ?? (theme === 'dark' ? 'LIGHT' : 'DARK')}", "{ov.labelOverride ?? (theme === 'dark' ? '浅色' : '深色')}"],
  ["NEWS &amp; GEO INTELLIGENCE</div>", "新闻与地理情报</div>"],
  ['title="Expand intelligence status bar"', 'title="展开情报状态栏"'],
  ['<span className="text-mono text-[9px] text-muted-foreground">OPEN INTELLIGENCE</span>', '<span className="text-mono text-[9px] text-muted-foreground">开源情报</span>'],
  ["<span style={{ color: 'oklch(from var(--foreground) l c h / 0.2)' }}>ACTIVE</span>", "<span style={{ color: 'oklch(from var(--foreground) l c h / 0.2)' }}>正常</span>"],
  ["}}>SRC:</span>", "}}>信源</span>"],
  ["}}>ART:</span>", "}}>文章</span>"],
  ["CLASSIFICATION: <span style={{ color: 'var(--intel-red)', fontWeight: 'bold' }}>UNCLASSIFIED // FOUO</span>", "密级 <span style={{ color: 'var(--intel-red)', fontWeight: 'bold' }}>非密 // 仅限内部</span>"],
  ['title="Collapse status bar"', 'title="收起状态栏"'],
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
  miss.forEach(m => console.log("  " + m.slice(0, 90)));
}