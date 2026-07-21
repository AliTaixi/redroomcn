import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const from = '{ id: "add", label: editId ? "EDIT" : "ADD / EDIT", icon: <Plus size={10} />, desc: editId ? "Edit facility" : "Add new facility" },';
const to = '{ id: "add", label: editId ? "编辑" : "新增 / 编辑", icon: <Plus size={10} />, desc: editId ? "编辑设施" : "新增设施" },';

if (c.includes(from)) {
  c = c.replace(from, to);
  fs.writeFileSync(path, c, "utf8");
  console.log("替换成功");
} else {
  console.log("未匹配，实际内容：");
  c.split("\n").forEach((l, i) => {
    if (l.includes('id: "add"')) console.log(i + 1, JSON.stringify(l));
  });
}