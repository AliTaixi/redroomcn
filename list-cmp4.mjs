import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
const out = [];
c.split("\n").forEach((l, i) => {
  if (/^\s*(import|\/\/\s|\*)/.test(l)) return;
  // 任何含大写英文单词且不像是 CSS/变量的行
  if (/[A-Z]{3,}|[A-Z][a-z]{3,}/.test(l) &&
      !/className=|style=|useState|useMemo|useQuery|const \[|function |=>|\.map\(|\.filter\(/.test(l.replace(/["'`][^"'`]*["'`]/g, ""))) {
    const t = l.trim();
    if (t.length < 130) out.push((i + 1) + ": " + t);
  }
});
console.log(`共 ${out.length} 行\n`);
console.log(out.join("\n"));