import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/种连线 types|\{type\}<\/span>|\{t\}<\/span>|NODE_TYPES|nodeTypeCounts|graphFilter\.includes/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 115)));
  }
});