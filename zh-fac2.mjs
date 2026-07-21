import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  // 修正上一轮误伤
  ['{ id: "operational", label: "运行中", icon:', '{ id: "operational", label: "运营信息", icon:'],

  // 设施类型
  ['label: "Nuclear",', 'label: "核设施",'],
  ['label: "Military",', 'label: "军事",'],
  ['label: "Government",', 'label: "政府机构",'],
  ['label: "Satellite",', 'label: "卫星设施",'],
  ['label: "Telecom",', 'label: "通信",'],
  ['label: "Financial",', 'label: "金融",'],
  ['label: "Refinery",', 'label: "炼油厂",'],
  ['label: "Pipeline",', 'label: "管道",'],
  ['label: "Dam",', 'label: "水坝",'],
  ['label: "Hospital",', 'label: "医院",'],
  ['label: "Company",', 'label: "企业",'],
  ['label: "Other",', 'label: "其他",'],

  // 来源类型
  ['label: "Government Filing"', 'label: "政府文件"'],
  ['label: "IAEA Report"', 'label: "原子能机构报告"'],
  ['label: "UN Document"', 'label: "联合国文件"'],
  ['label: "Satellite Imagery"', 'label: "卫星影像"'],
  ['label: "Official Website"', 'label: "官方网站"'],
  ['label: "Regulatory Body"', 'label: "监管机构"'],
  ['label: "Academic Paper"', 'label: "学术论文"'],
  ['label: "News Report"', 'label: "新闻报道"'],
  ['label: "NGO Report"', 'label: "非政府组织报告"'],
  ['label: "Court Document"', 'label: "法庭文件"'],
  ['label: "Manual Entry"', 'label: "人工录入"'],
  ['label: "Other" }', 'label: "其他" }'],

  // 详情面板
  ['{ label: "THREAT LEVEL", value:', '{ label: "威胁等级", value:'],
  ['{ label: "IMPORTANCE", value:', '{ label: "重要度", value:'],
  ['{ label: "STATUS", value:', '{ label: "状态", value:'],
  ['{ label: "VERIFICATION", value:', '{ label: "核实状态", value:'],

  // 表单标签页
  ['label: "Basic Info", icon:', 'label: "基本信息", icon:'],
  ['label: "Location", icon:', 'label: "位置", icon:'],
  ['label: "Sourcing & Verification", icon:', 'label: "来源与核实", icon:'],
  ['label: "View Registry", onClick:', 'label: "查看登记库", onClick:'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 45));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处`);
if (miss.length) { console.log(`未匹配 ${miss.length} 条：`); miss.forEach(m => console.log("  " + m)); }