import fs from "node:fs";
const L = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8").split("\n");
console.log(JSON.stringify(L[2604]));