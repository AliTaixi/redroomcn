import fs from "node:fs";
const L = fs.readFileSync("client/src/pages/tabs/ExploreTab.tsx", "utf8").split("\n");
for (const n of [1896, 2000, 2596]) {
  console.log(`--- 第 ${n} 行前后 ---`);
  for (let i = n - 3; i < n + 3; i++) console.log(i + 1, (L[i] ?? "").trim().slice(0, 100));
}