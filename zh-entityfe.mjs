import fs from "node:fs";

const path = "client/src/pages/tabs/FeedTab.tsx";
const c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bake", c, "utf8");

const lines = c.split("\n");
const eol = lines[0].endsWith("\r") ? "\r" : "";

// 1. 定位 topEntities 起止
const s = lines.findIndex(l => l.includes("const topEntities = useMemo"));
if (s < 0) { console.log("未找到 topEntities"); process.exit(1); }
let e = -1;
for (let i = s; i < s + 12; i++) {
  if (lines[i].includes("}, [articles]);")) { e = i; break; }
}
if (e < 0) { console.log("未找到结束行"); process.exit(1); }

const block = [
  "  const { data: aliasRows } = trpc.intel.entityAliases.useQuery(undefined, {",
  "    staleTime: 10 * 60 * 1000,",
  "  });",
  "",
  "  const aliasMap = useMemo(() => {",
  "    const m = new Map<string, { label: string; isNoise: boolean }>();",
  "    (aliasRows ?? []).forEach(r => m.set(r.raw, { label: r.label, isNoise: r.isNoise }));",
  "    return m;",
  "  }, [aliasRows]);",
  "",
  "  const topEntities = useMemo(() => {",
  "    const cnt: Record<string, number> = {};",
  "    (articles ?? []).forEach(a => {",
  "      parseEntities(a.entitiesJson).forEach(raw => {",
  "        const hit = aliasMap.get(String(raw).trim());",
  "        if (hit?.isNoise) return;",
  "        const key = hit?.label ?? raw;",
  "        cnt[key] = (cnt[key] ?? 0) + 1;",
  "      });",
  "    });",
  "    return Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 12);",
  "  }, [articles, aliasMap]);",
].map(l => l + eol);

lines.splice(s, e - s + 1, ...block);
fs.writeFileSync(path, lines.join("\n"), "utf8");
console.log(`已替换 topEntities（原第 ${s + 1}-${e + 1} 行，新 ${block.length} 行）`);