import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ['"负面"', '"NEGATIVE"'],
  ['"中性"', '"NEUTRAL"'],
  ['"正面"', '"POSITIVE"'],
  ['"混合"', '"MIXED"'],
];

let hit = 0;
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
}

fs.writeFileSync(path, c, "utf8");
console.log(`还原 ${hit} 处情感键名`);