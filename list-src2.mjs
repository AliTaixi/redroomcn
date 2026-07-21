import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
const out = [];
c.split("\n").forEach((l, i) => {
  if (/[A-Z]{3,}/.test(l) && !/^\s*(import|\/\/|\*)/.test(l) && !/className|style=|color:|#[0-9a-fA-F]{6}/.test(l.replace(/>[^<]*</g, ""))) {
    const t = l.trim();
    if (/['"`][A-Z][A-Z0-9 ./%·-]{2,}['"`]|>[A-Z][A-Z0-9 ./%·-]{2,}</.test(t)) out.push((i + 1) + ": " + t.slice(0, 110));
  }
});
const n = Number(process.argv[2] ?? 0);
console.log(`共 ${out.length} 行，第 ${n * 20 + 1}-${Math.min((n + 1) * 20, out.length)}：\n`);
console.log(out.slice(n * 20, (n + 1) * 20).join("\n"));