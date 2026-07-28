import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/Home.tsx", "utf8");
const set = new Set();
c.split("\n").forEach(l => {
  if (/^\s*(import|\/\/\s|\*)/.test(l)) return;
  (l.match(/>[A-Za-z][A-Za-z0-9 ,.'&:!?/()%-]{2,}</g) ?? []).forEach(m => set.add(m.trim()));
  (l.match(/(label|title|placeholder|name|desc|subtitle):\s*["'][^"']+["']/g) ?? []).forEach(m => set.add(m));
  (l.match(/placeholder="[^"]+"/g) ?? []).forEach(m => set.add(m));
});
const arr = [...set];
const n = Number(process.argv[2] ?? 0);
console.log(`共 ${arr.length} 条，第 ${n * 40 + 1}-${Math.min((n + 1) * 40, arr.length)}：\n`);
console.log(arr.slice(n * 40, (n + 1) * 40).join("\n"));