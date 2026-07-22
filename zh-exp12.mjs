import fs from "node:fs";
const path = "client/src/pages/tabs/ExploreTab.tsx";
const c = fs.readFileSync(path, "utf8");
c.split("\n").forEach((l, i) => {
  if (/size=\{8\}\/>\s*(Load|Save)|>\s*SAVE\s*</.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 100)));
  }
});