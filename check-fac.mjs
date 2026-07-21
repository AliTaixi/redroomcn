import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/FacilitiesTab.tsx", "utf8");
console.log("新增/编辑:", c.includes("新增 / 编辑"));
console.log("{total} 条:", c.includes("{total} 条"));