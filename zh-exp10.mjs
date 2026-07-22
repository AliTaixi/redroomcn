import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
let c = fs.readFileSync(path, "utf8");
const L = c.split("\n");

// 第一处：1912 行的 {type}
const i1 = 1911;
console.log("第一处:", JSON.stringify(L[i1]));
if (L[i1].trim() === "{type}") {
  L[i1] = L[i1].replace("{type}", "{nodeZh(type)}");
  console.log("  → 已改为 {nodeZh(type)}");
}

// 顺带去掉 capitalize（中文不需要）
if (L[1909] && L[1909].includes("capitalize")) {
  L[1909] = L[1909].replace(" capitalize", "");
  console.log("已移除 capitalize");
}

fs.writeFileSync(path, L.join("\n"), "utf8");

// 打印第二处循环的完整内容
console.log("\n--- 节点清单循环 2312-2335 行 ---");
for (let i = 2311; i < 2335; i++) {
  console.log(i + 1, (L[i] ?? "").trim().slice(0, 110));
}