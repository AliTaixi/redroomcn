import fs from "node:fs";

const path = "client/src/pages/tabs/ExploreTab.tsx";
const L = fs.readFileSync(path, "utf8").split("\n");

const i = 2313;
console.log("原:", JSON.stringify(L[i]));
if (L[i].includes("{linkZh(type)}")) {
  L[i] = L[i].replace("{linkZh(type)}", "{nodeZh(type)}");
  fs.writeFileSync(path, L.join("\n"), "utf8");
  console.log("新:", JSON.stringify(L[i]));
  console.log("已修正为 nodeZh");
} else {
  console.log("未匹配，请确认行号");
}