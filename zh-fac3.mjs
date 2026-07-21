import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  [">TOTAL<", ">总计<"],
  [">THREAT DISTRIBUTION<", ">威胁分布<"],
  [">VERIFICATION<", ">核实状态<"],
  [">ARTICLE LINKS<", ">关联报道<"],
  [">PENDING APPROVAL<", ">待审批<"],
  [">ALL TYPES<", ">全部类型<"],
  [">NO FACILITIES FOUND<", ">未找到设施<"],
  [">FACILITY<", ">设施<"],
  [">TYPE<", ">类型<"],
  [">COUNTRY<", ">国家<"],
  [">THREAT<", ">威胁<"],
  [">VERIFY<", ">核实<"],
  [">IMP<", ">重要度<"],
  [">NEWS<", ">报道<"],
  [">STRATEGIC IMPORTANCE<", ">战略重要性<"],
  [">DESCRIPTION<", ">描述<"],
  [">No articles linked yet<", ">暂无关联报道<"],
  [">BREAKING<", ">突发<"],
  [">PRIMARY SOURCE<", ">主要来源<"],
  [">No primary source cited<", ">未标注主要来源<"],
  [">No sources attached<", ">暂无来源<"],
  [">No audit log entries<", ">暂无审计记录<"],
  [">DATA ACCURACY REQUIREMENT<", ">数据准确性要求<"],
  [">ARABIC NAME<", ">阿拉伯语名称<"],
  [">OPERATIONAL STATUS<", ">运营状态<"],
  [">THREAT LEVEL<", ">威胁等级<"],
  [">REGION<", ">区域<"],
  [">COORDINATE PREVIEW<", ">坐标预览<"],
  [">OPERATOR<", ">运营方<"],
  [">CAPACITY<", ">容量<"],
  [">OPERATIONAL SINCE<", ">投运时间<"],
  [">ESTIMATED VALUE<", ">估值<"],
  [">CRITICAL: SOURCE ACCURACY<", ">重要：来源准确性<"],
  [">PRIMARY SOURCE URL<", ">主要来源链接<"],
  [">SOURCE ORGANIZATION<", ">来源机构<"],
  [">SOURCE TYPE<", ">来源类型<"],
  [">VERIFICATION STATUS<", ">核实状态<"],
  [">VERIFICATION NOTES<", ">核实备注<"],
  [">Source References<", ">来源引用<"],
  [">NEW SOURCE REFERENCE<", ">新增来源引用<"],
  [">CONFIRMS FIELDS<", ">佐证字段<"],
  [">NOTES<", ">备注<"],
  [">INTEL SEARCH FLOW<", ">情报检索流程<"],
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