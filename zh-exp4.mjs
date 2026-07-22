import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["<>+ LOAD MORE ARTICLES (+{Math.min(GRAPH_PAGE_SIZE, totalArticles - graphOffset - GRAPH_PAGE_SIZE + GRAPH_PAGE", "<>+ 加载更多文章 (+{Math.min(GRAPH_PAGE_SIZE, totalArticles - graphOffset - GRAPH_PAGE_SIZE + GRAPH_PAGE"],
  ["<TreePine size={8}/> TREE", "<TreePine size={8}/> 树状"],
  ["<Orbit size={8}/> ORGANIZE", "<Orbit size={8}/> 整理"],
  ["<Shuffle size={8}/> DE-ORGANIZE", "<Shuffle size={8}/> 还原"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 45));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));