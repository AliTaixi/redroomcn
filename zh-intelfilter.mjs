import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bakf", c, "utf8");

const map = [
  // 1. 新增状态
  [
    "  const [timeWindowHours, setTimeWindowHours] = useState(24);",
    "  const [timeWindowHours, setTimeWindowHours] = useState(24);\n  const [intelOnly, setIntelOnly] = useState(false);",
  ],
  // 2. 过滤条件
  [
    '    if (tierFilter !== "all") list = list.filter(a => getThreatTier(a) === tierFilter);',
    '    if (tierFilter !== "all") list = list.filter(a => getThreatTier(a) === tierFilter);\n' +
    "    if (intelOnly) list = list.filter(a => {\n" +
    "      const t = parseTopics(a.topicsJson ?? (a as any).topics);\n" +
    "      return (a.importance ?? 5) >= 7 || t.includes('WAR/CONFLICT') || t.includes('SECURITY');\n" +
    "    });",
  ],
  // 3. 依赖数组
  [
    "  }, [articles, sentiment, selectedCountry, tierFilter]);",
    "  }, [articles, sentiment, selectedCountry, tierFilter, intelOnly]);",
  ],
  // 4. 按钮（插在威胁等级区块之前）
  [
    "              <Shield size={9} /> 威胁等级",
    "              <Shield size={9} /> 威胁等级",
  ],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  if (from === to) continue;
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.trim().slice(0, 50));
}

// 按钮单独插入：找到威胁等级那个 div 的起始位置
const anchor = '              <Shield size={9} /> 威胁等级';
const idx = c.indexOf(anchor);
if (idx >= 0) {
  // 往回找该区块的容器起点
  const before = c.lastIndexOf("<div", idx - 200);
  const btn =
`          <div className="mb-3">
            <button onClick={() => { setIntelOnly(v => !v); setPage(1); }}
              className={\`w-full flex items-center justify-between px-2 py-2 border text-[10px] font-mono font-bold transition-all \${
                intelOnly ? "border-red-500/60 bg-red-500/10 text-red-400" : "border-border/30 text-muted-foreground hover:border-border/60"
              }\`}>
              <span>{intelOnly ? "仅情报" : "全部内容"}</span>
              <span className="font-mono text-[9px]">{filtered.length}</span>
            </button>
          </div>
`;
  const insertAt = c.lastIndexOf("\n", before) + 1;
  c = c.slice(0, insertAt) + btn + c.slice(insertAt);
  hit++;
} else miss.push("按钮插入锚点");

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处`);
if (miss.length) { console.log("未匹配:"); miss.forEach(m => console.log("  " + m)); }