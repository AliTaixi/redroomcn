import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak4", c, "utf8");

// 1. 情感值映射：给 cfg 加 label，渲染改用 label
const cfgFrom = `  const cfg: Record<string, { color: string; icon: any }> = {
    negative: { color: "#ef4444", icon: TrendingDown },
    positive: { color: "#22c55e", icon: TrendingUp },
    neutral: { color: "#9ca3af", icon: Minus },
    mixed: { color: "#f59e0b", icon: Minus },`;
const cfgTo = `  const cfg: Record<string, { color: string; icon: any; label: string }> = {
    negative: { color: "#ef4444", icon: TrendingDown, label: "负面" },
    positive: { color: "#22c55e", icon: TrendingUp, label: "正面" },
    neutral: { color: "#9ca3af", icon: Minus, label: "中性" },
    mixed: { color: "#f59e0b", icon: Minus, label: "混合" },`;

const map = [
  [cfgFrom, cfgTo],
  ["<Icon size={9} /> {value?.toUpperCase()}", "<Icon size={9} /> {c.label ?? value?.toUpperCase()}"],
  ["{ct.toUpperCase()}", '{ct === "bar" ? "柱状" : ct === "area" ? "面积" : "雷达"}'],
  ["{ag?.name ?? `Source ${id}`}", "{ag?.name ?? `信源 ${id}`}"],
  ["title={`Drill down to ${country} in Live Map`}", "title={`在实时地图中查看 ${country}`}"],
  ['label="// TOPIC VOLUME ANALYSIS"', 'label="// 主题量分析"'],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 55));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));