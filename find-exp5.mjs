import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  const t = l.trim();
  if (/size=\{8\}\/> (NET|3D|Load|Save)|>\s*(NET|3D)\s*<|authored:|covers:|mentioned|referenced/i.test(t)) {
    console.log(i + 1, JSON.stringify(t.slice(0, 110)));
  }
});