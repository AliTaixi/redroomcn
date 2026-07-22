import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ["<Network size={8}/> NET", "<Network size={8}/> 网络"],
  ["<Box size={8}/> 3D", "<Box size={8}/> 3D"],
  ["<MapPin size={10}/> Locations Mentioned", "<MapPin size={10}/> 提及地点"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  if (from === to) continue;
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 45));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));