import fs from "node:fs";

const files = [
  "client/src/pages/tabs/LiveTab.tsx",
  "client/src/components/CountryIntelPanel.tsx",
  "client/src/components/LiveTicker.tsx",
  "client/src/pages/tabs/FeedTab.tsx",
];

const map = [
  ["● BREAKING</div>", "● 突发</div>"],
  ["● BREAKING</span>", "● 突发</span>"],
  [">BREAKING</span>", ">突发</span>"],
  ["{breaking?.length} BREAKING</span>", "{breaking?.length} 条突发</span>"],
];

for (const path of files) {
  if (!fs.existsSync(path)) { console.log("跳过", path); continue; }
  let c = fs.readFileSync(path, "utf8");
  let hit = 0;
  for (const [from, to] of map) {
    const n = c.split(from).length - 1;
    if (n) { c = c.split(from).join(to); hit += n; }
  }
  fs.writeFileSync(path, c, "utf8");
  console.log(`${path.split("/").pop()} → ${hit} 处`);
}