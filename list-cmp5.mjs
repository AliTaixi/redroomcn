import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
const out = [];
c.split("\n").forEach((l, i) => {
  if (/^\s*(import|\/\/\s|\*)/.test(l)) return;
  if (/[A-Z]{3,}|[A-Z][a-z]{3,}/.test(l) &&
      !/className=|style=|useState|useMemo|useQuery|const \[|function |=>|\.map\(|\.filter\(/.test(l.replace(/["'`][^"'`]*["'`]/g, ""))) {
    const t = l.trim();
    if (t.length < 130) out.push((i + 1) + ": " + t);
  }
});
const n = Number(process.argv[2] ?? 0);
console.log(`共 ${out.length} 行，第 ${n * 25 + 1}-${Math.min((n + 1) * 25, out.length)}：\n`);
console.log(out.slice(n * 25, (n + 1) * 25).join("\n"));