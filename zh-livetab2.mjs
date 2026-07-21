import fs from "node:fs";

const files = [
  "client/src/pages/tabs/LiveTab.tsx",
  "client/src/pages/tabs/FeedTab.tsx",
];

const map = [
  [">Critical</span>", ">危急</span>"],
  [">High</span>", ">高</span>"],
  [">Medium</span>", ">中</span>"],
  [">Low</span>", ">低</span>"],
];

for (const path of files) {
  if (!fs.existsSync(path)) { console.log("跳过（不存在）", path); continue; }
  let c = fs.readFileSync(path, "utf8");
  let hit = 0;
  for (const [from, to] of map) {
    if (c.includes(from)) { c = c.split(from).join(to); hit++; }
  }
  fs.writeFileSync(path, c, "utf8");
  console.log(`${path} → ${hit} 条`);
}