import fs from "node:fs";

const path = "client/src/pages/tabs/CompareTab.tsx";
const lines = fs.readFileSync(path, "utf8").split("\n");

const patch = {
  'const cfg: Record<string, { color: string; icon: any }> = {':
    'const cfg: Record<string, { color: string; icon: any; label: string }> = {',
  'negative: { color: "#ef4444", icon: TrendingDown },':
    'negative: { color: "#ef4444", icon: TrendingDown, label: "负面" },',
  'positive: { color: "#22c55e", icon: TrendingUp },':
    'positive: { color: "#22c55e", icon: TrendingUp, label: "正面" },',
  'neutral: { color: "#9ca3af", icon: Minus },':
    'neutral: { color: "#9ca3af", icon: Minus, label: "中性" },',
  'mixed: { color: "#f59e0b", icon: Minus },':
    'mixed: { color: "#f59e0b", icon: Minus, label: "混合" },',
};

let hit = 0;
for (let i = 0; i < lines.length; i++) {
  const trimmed = lines[i].replace(/\r$/, "").trim();
  if (patch[trimmed]) {
    const eol = lines[i].endsWith("\r") ? "\r" : "";
    const indent = lines[i].match(/^\s*/)[0];
    lines[i] = indent + patch[trimmed] + eol;
    hit++;
  }
}

fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log(`替换 ${hit} 处`);