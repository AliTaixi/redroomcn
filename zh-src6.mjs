import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["                CARDS\r", "                卡片\r"],
  ["                TABLE\r", "                表格\r"],
];

let hit = 0;
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else console.log("未匹配:", JSON.stringify(from));
}

fs.writeFileSync(path, c, "utf8");
console.log("替换", hit, "处");