import fs from "node:fs";

const jobs = [
  {
    path: "client/src/pages/tabs/LiveTab.tsx",
    map: [
      [
        "{m === 'osm' ? 'OSM' : m === 'dark' ? '🌑 Dark' : m === 'light' ? '💡 Light' : m === 'satellite' ? 'SAT' : 'Topo'}",
        "{m === 'osm' ? '街道' : m === 'dark' ? '🌑 深色' : m === 'light' ? '💡 浅色' : m === 'satellite' ? '卫星' : '地形'}",
      ],
      [">Intel</span>", ">情报</span>"],
      [">Layers</span>", ">图层</span>"],
      ['title="Hover to pause · Click item to open article"', 'title="悬停暂停 · 点击打开原文"'],
    ],
  },
  {
    path: "client/src/components/LiveTicker.tsx",
    map: [
      ['title="Hover to pause · Click item to open article"', 'title="悬停暂停 · 点击打开原文"'],
      ['title="Ticker settings"', 'title="滚动条设置"'],
    ],
  },
];

for (const { path, map } of jobs) {
  if (!fs.existsSync(path)) { console.log("跳过", path); continue; }
  let c = fs.readFileSync(path, "utf8");
  let hit = 0;
  const miss = [];
  for (const [from, to] of map) {
    const n = c.split(from).length - 1;
    if (n) { c = c.split(from).join(to); hit += n; }
    else miss.push(from.slice(0, 45));
  }
  fs.writeFileSync(path, c, "utf8");
  console.log(`${path.split("/").pop()} → ${hit} 处` + (miss.length ? ` (未匹配: ${miss.join(" | ")})` : ""));
}