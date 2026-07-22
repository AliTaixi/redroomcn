import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
const set = new Set();
c.split("\n").forEach(l => {
  (l.match(/>[A-Za-z][A-Za-z0-9 ,.'&:!?/-]{2,}</g) ?? []).forEach(m => set.add(m));
  (l.match(/label:\s*["'][^"']+["']/g) ?? []).forEach(m => set.add(m));
  (l.match(/placeholder="[^"]+"/g) ?? []).forEach(m => set.add(m));
  (l.match(/title="[^"]+"/g) ?? []).forEach(m => set.add(m));
});
const arr = [...set];
console.log(`共 ${arr.length} 条\n`);
console.log(arr.join("\n"));