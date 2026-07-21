import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  [">LIVE DATABASE CONNECTIONS<", ">实时数据库连接<"],
  [">SEARCH PIPELINE<", ">检索流水线<"],
  [">COMPLETE<", ">完成<"],
  [">FACILITY DISCOVERY ENGINE<", ">设施发现引擎<"],
  [">RECENT QUERIES<", ">最近检索<"],
  [">CLEAR<", ">清除<"],
  [">No query history<", ">暂无检索记录<"],
  [">Country:<", ">国家：<"],
  [">Type:<", ">类型：<"],
  [">Limit:<", ">数量：<"],
  [">SCANNING INTELLIGENCE SOURCES<", ">正在扫描情报源<"],
  [">Facility Discovery Engine<", ">设施发现引擎<"],
  [">Try a different query, country, or facility type<", ">试试其他关键词、国家或设施类型<"],
  [">APPROVING ALL...<", ">正在全部批准...<"],
  [">REJECTED<", ">已驳回<"],
  [">OPERATOR <", ">运营方 <"],
  [">OWNER <", ">所有方 <"],
  [">CAPACITY <", ">容量 <"],
  [">VALUE <", ">估值 <"],
  [">TRIAGE QUEUE<", ">待处理队列<"],
  [">NO CANDIDATES<", ">暂无候选<"],
  [">PENDING<", ">待审<"],
  [">IN REVIEW<", ">审核中<"],
  [">APPROVED<", ">已通过<"],
  [">CANDIDATE REVIEW<", ">候选审核<"],
  [">Location<", ">位置<"],
  [">Intelligence<", ">情报<"],
  [">Region Override<", ">区域覆写<"],
  [">Source<", ">来源<"],
  [">Source URL<", ">来源链接<"],
  [">Analyst Notes<", ">分析员备注<"],
  [">Submitted by: <", ">提交人：<"],
  [">Submitted: <", ">提交时间：<"],
  [">Reviewed by: <", ">审核人：<"],
  [">SELECT A CANDIDATE<", ">请选择候选项<"],
  [">Click any item in the queue to open review<", ">点击队列中任意条目进行审核<"],
  [">Article Evidence<", ">报道佐证<"],
  [">Select a candidate to see matching articles<", ">选择候选项查看匹配报道<"],
  [">EVIDENCE SUMMARY<", ">佐证摘要<"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from);
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处`);
if (miss.length) { console.log(`未匹配 ${miss.length} 条：`); miss.forEach(m => console.log("  " + m)); }