import { createMission, getMissions } from "./server/missionScheduler";

const { id } = await createMission({
  name: "每小时全局爬取",
  codename: "HOURLY-GLOBAL",
  description: "抓取所有配置了 RSS 的信源",
  cronExpression: "0 * * * *",
  isRecurring: true,
  priority: "normal",
  classification: "UNCLASSIFIED",
  createdBy: "superadmin",
});

console.log(`已创建任务 #${id}\n`);

const list = await getMissions();
for (const m of list) {
  console.log(`[${m.id}] ${m.name}  cron=${m.cronExpression}  active=${m.isActive}`);
}
process.exit(0);