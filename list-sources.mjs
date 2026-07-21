import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
const out = [];
c.split("\n").forEach((l, i) => {
  if (/label:\s*["']/.test(l)) out.push((i + 1) + ": " + l.trim().slice(0, 130));
  const m = l.match(/>[A-Za-z][A-Za-z0-9 ,.'&:!?/-]{2,}</g);
  if (m) out.push((i + 1) + ": " + m.join(" | "));
  if (/placeholder=|title="/.test(l)) out.push((i + 1) + ": " + l.trim().slice(0, 130));
});
console.log("共", out.length, "行\n");
console.log(out.join("\n"));