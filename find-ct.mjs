import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/SourcesTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/^\s*(CARDS|TABLE)\s*$/.test(l)) console.log(i + 1, JSON.stringify(l));
});