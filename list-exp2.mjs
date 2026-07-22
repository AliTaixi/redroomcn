import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
const pat = /Article|Agency|Author|Country|Person|Organization|Facility|Keyword|Authored|Covers|Mentioned|Referenced|CLUSTER|ORGANIZE|LOAD MORE|articles loaded|Single-click|types|RUN|SAVE|Load|Save|NET|TREE/;
const out = [];
c.split("\n").forEach((l, i) => {
  if (pat.test(l) && !/^\s*(import|\/\/|\*)/.test(l)) {
    const t = l.trim();
    if (/['"`>][A-Za-z]/.test(t)) out.push((i + 1) + ": " + t.slice(0, 105));
  }
});
const n = Number(process.argv[2] ?? 0);
console.log(`共 ${out.length} 行，第 ${n * 20 + 1}-${Math.min((n + 1) * 20, out.length)}：\n`);
console.log(out.slice(n * 20, (n + 1) * 20).join("\n"));