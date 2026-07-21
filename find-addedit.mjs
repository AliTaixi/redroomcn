import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/FacilitiesTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/ADD\s*\/\s*EDIT/i.test(l)) console.log(i + 1, JSON.stringify(l.trim()));
});