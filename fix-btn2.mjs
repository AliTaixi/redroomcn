import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
const c = fs.readFileSync(path, "utf8");
const lines = c.split("\n");

if (lines.some(l => l.includes("setIntelOnly(v =>"))) {
  console.log("按钮已存在，先手工删除再跑");
  process.exit(1);
}

const idx = 462;
if (!lines[idx].includes("overflow-y-auto p-3")) {
  console.log("行号不符，实际内容:", JSON.stringify(lines[idx]));
  process.exit(1);
}

const eol = lines[idx].endsWith("\r") ? "\r" : "";
const block = [
  '          <div className="mb-3">',
  '            <button onClick={() => { setIntelOnly(v => !v); setPage(1); }}',
  '              className={`w-full flex items-center justify-between px-2 py-2 border text-[10px] font-mono font-bold transition-all ${',
  '                intelOnly ? "border-red-500/60 bg-red-500/10 text-red-400" : "border-border/30 text-muted-foreground hover:border-border/60"',
  '              }`}>',
  '              <span>{intelOnly ? "仅情报" : "全部内容"}</span>',
  '              <span className="font-mono text-[9px]">{filtered.length}</span>',
  '            </button>',
  '          </div>',
].map(l => l + eol);

lines.splice(idx + 1, 0, ...block);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log("按钮已插入第 464 行（筛选栏顶部）");