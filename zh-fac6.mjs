import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  ['label: "ADD / EDIT"', 'label: "新增 / 编辑"'],
  ["{total} total", "{total} 条"],
];

let hit = 0;
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else console.log("未匹配:", from);
}

fs.writeFileSync(path, c, "utf8");
console.log("替换", hit, "处");