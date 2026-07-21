import fs from "node:fs";

const path = "client/src/pages/tabs/LiveTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["<Newspaper size={10}/> Intel", "<Newspaper size={10}/> 情报"],
  ["<Layers size={10}/> Layers", "<Layers size={10}/> 图层"],
  ["{country} — {countryFacilities.length} Facilities</div>", "{country} — {countryFacilities.length} 个设施</div>"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 45));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处` + (miss.length ? `，未匹配: ${miss.join(" | ")}` : ""));