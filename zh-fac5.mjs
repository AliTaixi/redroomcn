import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak5", c, "utf8");

// ── 1. 注入映射函数（挂在第一个 const 之前）
const helper = `const THREAT_ZH: Record<string, string> = {
  critical: "危急", high: "高", medium: "中", low: "低", minimal: "极低",
};
const VERIFY_ZH: Record<string, string> = {
  verified: "已核实", pending: "待核实", pending_review: "待核实",
  unverified: "未核实", rejected: "已驳回",
};
const STATUS_ZH: Record<string, string> = {
  active: "运行中", operational: "运行中", inactive: "停用",
  under_construction: "建设中", damaged: "受损", unknown: "未知",
};
function threatZh(v?: string | null): string {
  return THREAT_ZH[String(v ?? "low").toLowerCase()] ?? String(v ?? "").toUpperCase();
}
function verifyZh(v?: string | null): string {
  return VERIFY_ZH[String(v ?? "unverified").toLowerCase()] ?? String(v ?? "").toUpperCase();
}
function statusZh(v?: string | null): string {
  return STATUS_ZH[String(v ?? "active").toLowerCase()] ?? String(v ?? "").toUpperCase();
}

`;

const map = [
  // 标签页
  ['label: "REGISTRY", icon: <Database size={10} />, desc: "Approved facility database"', 'label: "登记库", icon: <Database size={10} />, desc: "已批准的设施数据库"'],
  ['label: "SEARCH & DISCOVER", icon: <Search size={10} />, desc: "Find new facilities online"', 'label: "检索发现", icon: <Search size={10} />, desc: "在线查找新设施"'],
  ['label: "PENDING APPROVAL", icon: <Clock size={10} />, desc: "Review candidate queue"', 'label: "待审批", icon: <Clock size={10} />, desc: "审核候选队列"'],

  // 按钮与提示
  ['{bulkRematchMutation.isPending ? "MATCHING..." : "REMATCH ALL"}', '{bulkRematchMutation.isPending ? "匹配中..." : "重新匹配"}'],
  ["<Plus size={10} />ADD FACILITY", "<Plus size={10} />新增设施"],
  ['placeholder="Search by name, country, operator, tags..."', 'placeholder="按名称、国家、运营方、标签搜索..."'],
  ["{total} records</span>", "{total} 条记录</span>"],
  ['<RefreshCw size={12} className="animate-spin" />LOADING REGISTRY...', '<RefreshCw size={12} className="animate-spin" />正在加载登记库...'],
  ["← PREV", "← 上一页"],
  ["NEXT →", "下一页 →"],
  ["APPROVED — ADDED TO REGISTRY</span>", "已批准 — 已加入登记库</span>"],
  ["<Check size={9} />APPROVE &amp; ADD TO REGISTRY", "<Check size={9} />批准并加入登记库"],
  ['{approveMutation.isPending ? "APPROVING..." : "APPROVE & ADD TO REGISTRY"}', '{approveMutation.isPending ? "批准中..." : "批准并加入登记库"}'],
  ["⚠ UNVERIFIED", "⚠ 未核实"],

  // 威胁等级 / 核实状态 / 运营状态
  ["<span className={THREAT_TEXT[level]}>{level.toUpperCase()}</span>", "<span className={THREAT_TEXT[level]}>{threatZh(level)}</span>"],
  ['<span className={VERIFY_COLORS[v]}>{v === "pending_review" ? "PENDING" : v.toUpperCase()}</span>', "<span className={VERIFY_COLORS[v]}>{verifyZh(v)}</span>"],
  ['{(fac.threatLevel ?? "low").toUpperCase()}', "{threatZh(fac.threatLevel)}"],
  ['{fac.verificationStatus === "pending_review" ? "PENDING" : (fac.verificationStatus ?? "UNVERIFIED").toUpperCase()}', "{verifyZh(fac.verificationStatus)}"],
  ['{ label: "威胁等级", value: selectedFac.threatLevel?.toUpperCase() ?? "LOW"', '{ label: "威胁等级", value: threatZh(selectedFac.threatLevel)'],
  ['{ label: "状态", value: selectedFac.status?.toUpperCase() ?? "ACTIVE"', '{ label: "状态", value: statusZh(selectedFac.status)'],
  ['{ label: "核实状态", value: selectedFac.verificationStatus === "pending_review" ? "PENDING" : (selectedFac.verificationStatus ?? "UNVERIFIED").toUpperCase()', '{ label: "核实状态", value: verifyZh(selectedFac.verificationStatus)'],
  ["{tl.toUpperCase()}</span>", "{threatZh(tl)}</span>"],
  ["{['low','medium','high','critical'].map(l => <option key={l} value={l}>{l.toUpperCase()}</option>)}", "{['low','medium','high','critical'].map(l => <option key={l} value={l}>{threatZh(l)}</option>)}"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 55));
}

// 注入 helper：放在第一个 import 之后
const lines = c.split("\n");
let last = -1;
for (let i = 0; i < lines.length; i++) if (lines[i].startsWith("import ")) last = i;
if (last >= 0 && !c.includes("function threatZh")) {
  lines.splice(last + 1, 0, "", ...helper.trimEnd().split("\n"));
  c = lines.join("\n");
  hit++;
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处`);
if (miss.length) { console.log(`未匹配 ${miss.length} 条：`); miss.forEach(m => console.log("  " + m)); }