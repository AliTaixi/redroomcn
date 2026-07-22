import fs from "node:fs";

const path = "client/src/pages/tabs/NarrativesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  // 叙事类型
  ['label: "Propaganda",', 'label: "宣传",'],
  ['label: "Disinformation",', 'label: "虚假信息",'],
  ['label: "Strategic Messaging",', 'label: "战略传播",'],
  ['label: "Influence Operation",', 'label: "影响力行动",'],

  // 状态
  ['label: "ACTIVE",', 'label: "活跃",'],
  ['label: "DORMANT",', 'label: "沉寂",'],
  ['label: "DEBUNKED",', 'label: "已辟谣",'],

  // 证据关系
  ['label: "Supports" }', 'label: "支持" }'],
  ['label: "Contradicts" }', 'label: "反驳" }'],
  ['label: "Contextualises" }', 'label: "补充背景" }'],

  // 证据面板
  [">Sign in to scan for evidence<", ">登录后可扫描证据<"],
  [">No article evidence links yet.<", ">暂无文章证据关联。<"],
  [">Find Evidence<", ">查找证据<"],
  [">Analyst Access Required<", ">需要分析员权限<"],

  // 调查
  ['placeholder="Enter a scientific hypothesis about this narrative (e.g. \'Is this narrative coordinated', 'placeholder="输入关于该叙事的科学假设（例如：该叙事是否为协同行动'],
  [">Investigate Hypothesis<", ">调查假设<"],
  ['title="Toggle investigation history"', 'title="展开/收起调查历史"'],
  [">No investigations saved yet.<", ">暂无已保存的调查。<"],
  [">Results are auto-saved after each investigation.<", ">每次调查后结果会自动保存。<"],
  [">SIMULATION<", ">模拟<"],
  [">Hypothesis Verdict<", ">假设结论<"],
  [">Confidence<", ">置信度<"],

  // 标签页
  ['label: "Overview",', 'label: "概览",'],
  ['label: "Connections",', 'label: "关联",'],
  ['label: "Evidence",', 'label: "证据",'],
  ['label: "Investigate",', 'label: "调查",'],

  // 叙事卡片
  [">AI-GENERATED NARRATIVE<", ">AI 生成叙事<"],
  [">ANALYST-CURATED NARRATIVE<", ">分析员编撰叙事<"],
  [">Human intelligence<", ">人工情报<"],
  [">Discuss This Narrative<", ">讨论该叙事<"],
  [">COMING SOON<", ">即将推出<"],

  // 主界面
  [">Narrative Intelligence<", ">叙事情报<"],
  [">BETA<", ">测试版<"],
  [">Exit Mode<", ">退出模式<"],
  [">Narrative Mode<", ">叙事模式<"],
  ['placeholder="Search…"', 'placeholder="搜索…"'],
  [">No narratives found<", ">未找到叙事<"],
  [">Module under development.<", ">模块开发中。<"],
  [">Select a narrative to view<", ">选择一条叙事查看<"],
  [">connections, evidence, and investigation tools<", ">关联、证据与调查工具<"],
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