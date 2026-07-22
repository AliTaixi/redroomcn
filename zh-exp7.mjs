import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ['<span className="text-[10px] text-muted-foreground capitalize font-mono">{type}</span>', '<span className="text-[10px] text-muted-foreground font-mono">{linkZh(type)}</span>'],
  ['<span className="text-[9px] text-muted-foreground/70 capitalize font-mono">{label}</span>', '<span className="text-[9px] text-muted-foreground/70 font-mono">{linkZh(label)}</span>'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 60));
}

// 第三处：2605 行那个跨行的，单独处理
const lines = c.split("\n");
const idx = lines.findIndex(l => l.includes('text-[8.5px] font-mono capitalize flex-1 text-muted-foreground/80'));
if (idx >= 0) {
  console.log("第三处在第", idx + 1, "行:", JSON.stringify(lines[idx].trim().slice(0, 120)));
  console.log("下一行:", JSON.stringify((lines[idx + 1] ?? "").trim().slice(0, 80)));
} else {
  console.log("第三处未找到");
}

fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log(`\n替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));