import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bakb", c, "utf8");

const block = `          <div className="mb-3">
            <button onClick={() => { setIntelOnly(v => !v); setPage(1); }}
              className={\`w-full flex items-center justify-between px-2 py-2 border text-[10px] font-mono font-bold transition-all \${
                intelOnly ? "border-red-500/60 bg-red-500/10 text-red-400" : "border-border/30 text-muted-foreground hover:border-border/60"
              }\`}>
              <span>{intelOnly ? "仅情报" : "全部内容"}</span>
              <span className="font-mono text-[9px]">{filtered.length}</span>
            </button>
          </div>
`;

if (!c.includes(block)) {
  console.log("未找到已插入的按钮块，可能缩进不同。含 setIntelOnly 的行：");
  c.split("\n").forEach((l, i) => {
    if (l.includes("setIntelOnly(v =>")) console.log(`  ${i + 1}: ${JSON.stringify(l)}`);
  });
  process.exit(1);
}

c = c.replace(block, "");

const anchor = `        <div className="flex-1 overflow-y-auto p-3 space-y-4">
`;

if (!c.includes(anchor)) {
  console.log("未找到容器锚点");
  process.exit(1);
}

c = c.replace(anchor, anchor + block);
fs.writeFileSync(path, c, "utf8");
console.log("按钮已移到筛选栏顶部");