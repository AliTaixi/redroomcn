import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/VerifyTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/STEP|Select an article|SELECT AN/i.test(l)) console.log(i + 1, JSON.stringify(l.trim().slice(0, 110)));
});