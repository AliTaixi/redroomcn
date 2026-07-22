import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
c.split("\n").forEach((l, i) => {
  if (/COMPARISON MATRIX|THREAT SCORE|VOLUME COMPARISON|SENTIMENT DISTRIBUTION|ACTIVITY TIMELINE|LIVE MAP|BAR|AREA|RADAR|ADD|TOT:|BRK:|NEG:/.test(l) && !/^\s*(import|\/\/\s)/.test(l)) {
    console.log(i + 1, JSON.stringify(l.trim().slice(0, 110)));
  }
});