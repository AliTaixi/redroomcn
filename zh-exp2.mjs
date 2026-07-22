import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak2", c, "utf8");

const map = [
  // 节点类型映射表（左侧筛选、节点清单、图例三处共用）
  ["article: 'Articles', agency: 'Agencies', author: 'Authors',", "article: '文章', agency: '信源', author: '作者',"],
  ["country: 'Countries', person: 'Persons', organization: 'Organizations',", "country: '国家', person: '人物', organization: '组织',"],
  ["facility: 'Facilities', keyword: 'Keywords', unknown: 'Unknown',", "facility: '设施', keyword: '关键词', unknown: '未知',"],

  // 保存按钮提示
  ["title={nodeCount === 0 ? 'Search first to build a graph' : 'Save this investigation'}", "title={nodeCount === 0 ? '请先搜索以生成图谱' : '保存本次调查'}"],

  // 节点详情说明
  ["{selectedNode.type === 'person' && 'Person mentioned in articles'}", "{selectedNode.type === 'person' && '报道中提及的人物'}"],
  ["{selectedNode.type === 'author' && 'Article author'}", "{selectedNode.type === 'author' && '文章作者'}"],
  ["{selectedNode.type === 'organization' && 'Organization referenced in articles'}", "{selectedNode.type === 'organization' && '报道中引用的组织'}"],
  ["{selectedNode.type === 'country' && 'Country covered in articles'}", "{selectedNode.type === 'country' && '报道覆盖的国家'}"],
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