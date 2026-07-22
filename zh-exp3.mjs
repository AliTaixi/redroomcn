import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["              RUN\r", "              执行\r"],
  ["                  {loadedArticleNodes}/{totalArticles} articles loaded. More articles = more memory.\r", "                  已加载 {loadedArticleNodes}/{totalArticles} 篇文章。加载越多占用内存越大。\r"],
  ["                {clusterNodeCount} CLUSTERS\r", "                {clusterNodeCount} 个聚合\r"],
  ["                CLUSTER\r", "                聚合\r"],
  ["                ARTICLES\r", "                文章\r"],
  ["                Single-click to highlight network. Double-click cluster to expand articles.\r", "                单击高亮网络，双击聚合节点展开文章。\r"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(JSON.stringify(from.slice(0, 50)));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));