import fs from "node:fs";
const c = fs.readFileSync("client/src/pages/tabs/CompareTab.tsx", "utf8");
console.log("柱状:", c.includes("柱状"));
console.log("负面 label:", c.includes('label: "负面"'));
console.log("ct.toUpperCase 还在:", c.includes("{ct.toUpperCase()}"));