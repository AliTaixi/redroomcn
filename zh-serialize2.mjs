import fs from "node:fs";

const path = "server/db.ts";
let c = fs.readFileSync(path, "utf8");

const from = "    title: (row.title as string) ?? '',";
const to =
  "    title: ((row.titleZh as string | null) || (row.title as string)) ?? '',\n" +
  "    titleOriginal: (row.title as string) ?? '',\n" +
  "    titleZh: (row.titleZh as string | null) ?? null,";

if (!c.includes(from)) {
  console.log("未找到目标行，实际内容：");
  c.split("\n").forEach((l, i) => {
    if (l.includes("row.title as string")) console.log(`  ${i + 1}: ${JSON.stringify(l)}`);
  });
} else {
  const n = c.split(from).length - 1;
  c = c.split(from).join(to);
  fs.writeFileSync(path, c, "utf8");
  console.log(`替换成功 ${n} 处`);
}