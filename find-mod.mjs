import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/DataTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/modules/i.test(l) && !/^\s*(import|\/\/)/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 110)));
  }
});