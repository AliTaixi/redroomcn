import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
const set = new Set();
c.split("\n").forEach(l => {
  if (/^\s*(import|\/\/\s|\*)/.test(l)) return;
  (l.match(/["'`][A-Z][A-Za-z0-9 ,.'&:!?/%()-]{2,}["'`]/g) ?? []).forEach(m => set.add(m));
  (l.match(/>\s*[A-Za-z][A-Za-z0-9 ,.'&:!?/%()-]{1,}\s*</g) ?? []).forEach(m => set.add(m.trim()));
});
const arr = [...set].filter(s => !/^["'`](#|http|var\(|text-|bg-|flex|w-|h-|px-|py-)/.test(s));
console.log(`共 ${arr.length} 条\n`);
console.log(arr.join("\n"));