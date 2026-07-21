import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak3", c, "utf8");

const map = [
  // 立场标签
  ["left: 'LEFT', 'center-left': 'CTR-L', center: 'CENTER',", "left: '左翼', 'center-left': '中左', center: '中立',"],
  ["'center-right': 'CTR-R', right: 'RIGHT', state: 'STATE'", "'center-right': '中右', right: '右翼', state: '官方'"],

  // 信源类型
  ["state: 'STATE', independent: 'INDEP', international: 'INTL',", "state: '官媒', independent: '独立', international: '国际',"],
  ["digital: 'DIGITAL', broadcast: 'BCAST', wire: 'WIRE',", "digital: '数字', broadcast: '广播', wire: '通讯社',"],
  ["tv: 'TV', radio: 'RADIO', newspaper: 'PRESS', online: 'ONLINE',", "tv: '电视', radio: '电台', newspaper: '报纸', online: '网媒',"],
  ["agency: 'AGENCY', blog: 'BLOG', government: 'GOV'", "agency: '机构', blog: '博客', government: '政府'"],

  // 顶栏按钮
  ["{showIntelPanel ? 'HIDE INTEL' : 'SHOW INTEL'}", "{showIntelPanel ? '隐藏面板' : '显示面板'}"],
  ["{stats.biasScore < -30 ? 'LEFT-LEAN' : stats.biasScore > 30 ? 'RIGHT-LEAN' : 'BALANCED'}", "{stats.biasScore < -30 ? '偏左' : stats.biasScore > 30 ? '偏右' : '均衡'}"],

  // 筛选下拉
  ["['all','ALL STATUS'],['active','ACTIVE'],['inactive'", "['all','全部状态'],['active','启用'],['inactive'"],
  ["['all','ALL TYPES']", "['all','全部类型']"],
  ["['all','ALL BIAS']", "['all','全部立场']"],
  ["['all','ALL HEALTH'],['hot','LIVE'],['warm','WARM'],", "['all','全部健康度'],['hot','实时'],['warm','温'],"],
  ["['all','ALL TIERS'],['TIER-1','TIER-1'],['TIER-2','TIER-", "['all','全部等级'],['TIER-1','TIER-1'],['TIER-2','TIER-"],

  // 表单
  ["{editingId ? 'MODIFY SOURCE RECORD' : 'REGISTER NEW SOURCE'}", "{editingId ? '修改信源记录' : '登记新信源'}"],
  ["{editingId ? 'COMMIT CHANGES' : 'REGISTER SOURCE'}", "{editingId ? '提交更改' : '登记信源'}"],
  ["{createManyMutation.isPending ? 'IMPORTING...' :", "{createManyMutation.isPending ? '导入中...' :"],
  ["{crawling ? 'ACQUIRING SIGNAL...' : 'ACQUIRE SIGNAL NOW'}", "{crawling ? '采集中...' : '立即采集'}"],
  ["{showInactive ? 'INCL. INACTIVE' : 'ACTIVE ONLY'}", "{showInactive ? '含停用' : '仅启用'}"],
  ["{ label: 'ALL', days: 0 }", "{ label: '全部', days: 0 }"],

  // 任务状态
  ["if (ms <= 0) return 'DUE NOW';", "if (ms <= 0) return '待执行';"],
  ["mission.isActive ? 'SCHEDULING...' : 'PAUSE", "mission.isActive ? '调度中...' : '已暂停"],
  ["{checkFeedsMutation.isPending ? 'CHECKING...' : 'CHECK FEEDS'}", "{checkFeedsMutation.isPending ? '检查中...' : '检查源'}"],
  ["? (updateMission.isPending ? 'UPDATING...' : 'UPDATE MISSION')", "? (updateMission.isPending ? '更新中...' : '更新任务')"],
  [": (createMission.isPending ? 'DEPLOYING...' : 'DEPLOY MISSION')}", ": (createMission.isPending ? '部署中...' : '部署任务')}"],
  ["{mission.isActive ? 'ACTIVE' : 'PAUSED'}", "{mission.isActive ? '启用' : '已暂停'}"],
  ["{enabled ? 'ACTIVE' : 'PAUSED'}", "{enabled ? '启用' : '已暂停'}"],
  ["{bulkMode ? 'EXIT BULK' : 'BULK SELECT'}", "{bulkMode ? '退出批量' : '批量选择'}"],
  ["{selectedIds.size === missions?.length ? 'DESELECT ALL' : 'SELECT ALL'}", "{selectedIds.size === missions?.length ? '取消全选' : '全选'}"],
  ["'TIMEOUT'", "'超时'"],

  // 标签页
  ["{ id: 'monitor', label: 'LIVE MONITOR',", "{ id: 'monitor', label: '实时监控',"],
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