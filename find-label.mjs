import fs from "node:fs";
const L = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8").split("\n");
L.forEach((l, i) => {
  if (/capitalize/.test(l) && /\{label\}|\{type\}/.test(l + (L[i + 1] ?? ""))) {
    console.log(`${i + 1}: ${l.trim().slice(0, 100)}`);
    console.log(`${i + 2}: ${(L[i + 1] ?? "").trim().slice(0, 100)}`);
    console.log("---");
  }
});