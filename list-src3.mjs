import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
const pat = /EXPORT|IMPORT|CARDS|TABLE|REGISTER SOURCE|SOURCE TIERS|BIAS BALANCE|SIGNAL HEALTH|GEO DISTRIBUTION|HOVER FOR|SOURCES|ACTIVE|RSS-ENABLED|COUNTRIES|ARTICLES/;
const out = [];
c.split("\n").forEach((l, i) => {
  if (pat.test(l) && !/^\s*(import|\/\/)/.test(l)) out.push((i + 1) + ": " + l.trim().slice(0, 110));
});
const n = Number(process.argv[2] ?? 0);
console.log(`共 ${out.length} 行，第 ${n * 20 + 1}-${Math.min((n + 1) * 20, out.length)}：\n`);
console.log(out.slice(n * 20, (n + 1) * 20).join("\n"));