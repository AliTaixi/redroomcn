import fs from "node:fs";

const path = "client/src/pages/tabs/SourcesTab.tsx";
let c = fs.readFileSync(path, "utf8");

const map = [
  // 视图切换（独立行，前后可能有空白）
  ["                    CARDS", "                    卡片"],
  ["                    TABLE", "                    表格"],

  // CSV 导入
  ["PREVIEW — {importPreview.length} SOURCE{importPreview.length !== 1 ? 'S' : ''} READY TO IMPORT", "预览 — {importPreview.length} 个信源待导入"],
  ["`IMPORT ${importPreview.length} SOURCE${importPreview.length !== 1", "`导入 ${importPreview.length} 个信源${importPreview.length !== 1"],

  // 抓取按钮
  ["<><Play size={10}/> CRAWL NOW · {activeCount} ACTIVE SOURCE{activeCount !== 1 ? 'S' : ''}</>", "<><Play size={10}/> 立即抓取 · {activeCount} 个启用信源</>"],

  // 告警与状态
  ["ALERT ACTIVE", "告警启用"],
  ["mission.isRunning ? 'RUNNING' : mission.isActive ? 'ACTIVE' : 'PAUSED'", "mission.isRunning ? '运行中' : mission.isActive ? '启用' : '已暂停'"],
  ["schedulerStatus?.config.generalEnabled ? 'ACTIVE' : 'PAUSED'", "schedulerStatus?.config.generalEnabled ? '启用' : '已暂停'"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(JSON.stringify(from.slice(0, 50)));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));