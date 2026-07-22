import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/linkTypeCounts|capitalize|LINK_STYLES|Object\.entries\(.*[Ll]ink/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 120)));
  }
});