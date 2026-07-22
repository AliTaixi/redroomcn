import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/FacilitiesTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/\{fac\.country|\{f\.country|\{selectedFac\.country|\.country\}/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 110)));
  }
});