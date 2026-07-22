import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  [">Graph rendering error<", ">图谱渲染错误<"],
  [">signals<", ">信号<"],
  [">hostile<", ">敌意<"],
  [">positive<", ">正面<"],
  [">peak: <", ">峰值：<"],
  [">peak <", ">峰值 <"],
  [">Search to build the entity network<", ">搜索以构建实体网络<"],
  [">Enter a topic, entity, country, or keyword above<", ">在上方输入主题、实体、国家或关键词<"],
  ['title="Focus in graph"', 'title="在图谱中聚焦"'],

  ["{ label: '3D', value: '3d', hours: 72, desc: 'Last 3 days' }", "{ label: '3D', value: '3d', hours: 72, desc: '最近 3 天' }"],
  ["{ label: '7D', value: '7d', hours: 168, desc: 'Last 7 days' }", "{ label: '7D', value: '7d', hours: 168, desc: '最近 7 天' }"],
  ["{ label: '14D', value: '14d', hours: 336, desc: 'Last 14 days' }", "{ label: '14D', value: '14d', hours: 336, desc: '最近 14 天' }"],
  ["{ label: '30D', value: '30d', hours: 720, desc: 'Last 30 days' }", "{ label: '30D', value: '30d', hours: 720, desc: '最近 30 天' }"],
  ["{ label: 'ALL', value: 'all', hours: null, desc: 'All data — may crash browser' }", "{ label: '全部', value: 'all', hours: null, desc: '全部数据 — 可能导致浏览器崩溃' }"],

  [">INTEL EXPLORER<", ">情报探查<"],
  ['placeholder="query entity, topic, country..."', 'placeholder="查询实体、主题、国家..."'],
  [">SCANNING:<", ">扫描中：<"],
  [">NODES<", ">节点<"],
  [">EDGES<", ">连线<"],
  [">ARTICLES<", ">文章<"],
  [">TIME WINDOW<", ">时间范围<"],
  [">ALL DATA<", ">全部数据<"],
  [">SCAN...<", ">扫描中...<"],
  ['title="View saved investigations"', 'title="查看已保存的调查"'],
  ['title="Reset to physics simulation layout"', 'title="重置为物理模拟布局"'],

  [">GRAPH MODE<", ">图谱模式<"],
  ['title="Agency Cluster Mode: articles grouped by agency. Double-click a cluster to expand its article', 'title="信源聚合模式：按信源分组文章。双击聚合节点展开其文章'],
  ['title="Article Mode: all individual article nodes visible. May be slow with many articles."', 'title="文章模式：显示全部独立文章节点。数量多时可能卡顿。"'],
  [">NODE FILTER<", ">节点筛选<"],
  [">Show Connections Only<", ">仅显示有连接的节点<"],
  [">LINK TYPES<", ">连线类型<"],
  [">LAYOUT COLUMNS<", ">布局列数<"],
  [">center<", ">居中<"],

  [">NETWORK VIEW<", ">网络视图<"],
  [">Force-directed entity graph<", ">力导向实体图谱<"],
  [">BEST FOR<", ">适用场景<"],
  [">Understanding who connects to whom and how information flows between entities<", ">理解实体间的关联关系与信息流向<"],
  [">TREE VIEW<", ">树状视图<"],
  [">Entities grouped by type<", ">按类型分组的实体<"],
  [">Radial bubble hierarchy<", ">放射状气泡层级<"],
  [">ADVANCED<", ">高级<"],
  [">Full 3D force-directed scene<", ">完整 3D 力导向场景<"],
  [">Build INTEL STORYBOARD paths<", ">构建情报脉络路径<"],
  [">Export scene as PNG<", ">导出场景为 PNG<"],

  [">DOSSIER<", ">档案<"],
  [">Country:<", ">国家：<"],
  [">Sentiment:<", ">情感：<"],
  [">NODE REGISTRY<", ">节点清单<"],
  [">OPERATOR GUIDE<", ">操作指南<"],
  [">ORGANIZE to radially arrange around entity<", ">整理：围绕实体放射状排布<"],
  [">KEYBOARD<", ">快捷键<"],
  [">Run search<", ">执行搜索<"],
  [">Clear selection<", ">清除选择<"],
  [">Zoom network<", ">缩放网络<"],
  [">SIGNAL WAVEFORM<", ">信号波形<"],

  [">EXPAND<", ">展开<"],
  [">COLLAPSE<", ">收起<"],
  [">LEFT<", ">左<"],
  [">RIGHT<", ">右<"],
  ['title="Export bipartite graph as PNG"', 'title="导出二分图为 PNG"'],
  [">nodes<", ">节点<"],
  [">edges<", ">连线<"],
  [">LAYOUT<", ">布局<"],

  [">CRITICAL WARNING<", ">严重警告<"],
  [">SYSTEM ALERT<", ">系统提示<"],
  [">Loading thousands of nodes and edges simultaneously consumes significant browser memory and GPU resources.<", ">同时加载数千个节点和连线会占用大量浏览器内存与 GPU 资源。<"],
  [">The browser tab may become unresponsive or crash entirely. Unsaved work will be lost.<", ">浏览器标签页可能无响应或崩溃，未保存的内容将丢失。<"],
  ['title="Show panel"', 'title="显示面板"'],
  ['title="Hide panel"', 'title="隐藏面板"'],
  [">PANEL<", ">面板<"],

  ["{ key:'entities', label:'ENTITIES',", "{ key:'entities', label:'实体',"],
  ["{ key:'geo',      label:'GEO',", "{ key:'geo',      label:'地域',"],
  ["{ key:'topics',   label:'TOPICS',", "{ key:'topics',   label:'主题',"],
  ['title="People"', 'title="人物"'],
  ['title="Organizations"', 'title="组织"'],
  ['title="Publishers"', 'title="发布方"'],
  ['title="Authors"', 'title="作者"'],
  [">Keywords<", ">关键词<"],
  [">Run a query to extract entities<", ">执行查询以提取实体<"],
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