import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak4", c, "utf8");

const map = [
  ["{stats?.total ?? '—'} SOURCES · {stats?.active ?? '—'} ACTIVE · {stats?.withRss ?? '—'} RSS-ENABLED", "{stats?.total ?? '—'} 个信源 · {stats?.active ?? '—'} 启用 · {stats?.withRss ?? '—'} 含 RSS"],
  ["<Download size={10}/> EXPORT", "<Download size={10}/> 导出"],
  ["<Upload size={10}/> IMPORT", "<Upload size={10}/> 导入"],
  ["<Plus size={11}/> REGISTER SOURCE", "<Plus size={11}/> 登记信源"],
  ["<Shield size={9}/> SOURCE TIERS", "<Shield size={9}/> 信源等级"],
  ["<BarChart3 size={9}/> BIAS BALANCE", "<BarChart3 size={9}/> 立场平衡"],
  ["<Activity size={9}/> SIGNAL HEALTH", "<Activity size={9}/> 信号健康"],
  ["<Globe size={9}/> GEO DISTRIBUTION", "<Globe size={9}/> 地理分布"],
  [">HOVER FOR %</span>", ">悬停查看占比</span>"],
  ["{stats.topCountries.length} COUNTRIES</span>", "{stats.topCountries.length} 个国家</span>"],
  ["['inactive','INACTIVE'", "['inactive','停用'"],
  ["{filtered.length} / {agencies?.length ?? 0} SOURCES", "{filtered.length} / {agencies?.length ?? 0} 个信源"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 55));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));