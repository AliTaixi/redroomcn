import fs from "node:fs";

const path = "client/src/pages/tabs/VerifyTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  // 六层管线
  ['label: "SOURCE",', 'label: "信源",'],
  ['sublabel: "Data Origin",', 'sublabel: "数据来源",'],
  ['label: "COLLECTION",', 'label: "采集",'],
  ['sublabel: "Ingestion Layer",', 'sublabel: "采集层",'],
  ['label: "PROCESSING",', 'label: "处理",'],
  ['sublabel: "NLP Engine",', 'sublabel: "NLP 引擎",'],
  ['label: "ENRICHMENT",', 'label: "富化",'],
  ['sublabel: "LLM Extraction",', 'sublabel: "LLM 抽取",'],
  ['label: "STORAGE",', 'label: "存储",'],
  ['sublabel: "Intelligence Store",', 'sublabel: "情报库",'],
  ['label: "DELIVERY",', 'label: "交付",'],
  ['sublabel: "Presentation Layer",', 'sublabel: "展示层",'],

  // 空状态
  [">None detected<", ">未检测到<"],
  [">None extracted<", ">未抽取到<"],
  [">articles<", ">篇文章<"],
  [">None<", ">无<"],
  [">Topic Coverage<", ">主题覆盖<"],
  [">Run the wizard on an article to build history<", ">对文章执行核查向导以生成历史记录<"],

  // 主界面
  [">Data Provenance Verifier<", ">数据溯源核查<"],
  [">Trace any article through all 6 layers of the intelligence pipeline<", ">追踪任意文章在情报流水线六层中的流转<"],
  ['placeholder="Search by title or keyword…"', 'placeholder="按标题或关键词搜索…"'],
  [">No articles found<", ">未找到文章<"],
  [">Intelligence Pipeline Architecture<", ">情报流水线架构<"],
  [">Select an article to trace its provenance through all 6 layers<", ">选择一篇文章，追踪其在六层中的溯源路径<"],

  // 核查结果
  [">Verification Failed<", ">核查未通过<"],
  [">Flag as Unverified<", ">标记为未核实<"],
  [">Remove from DB<", ">从库中移除<"],
  [">You can still <", ">你仍然可以<"],
  [">open the URL<", ">打开原文链接<"],
  [">Provenance Verified<", ">溯源已核实<"],
  ['placeholder="Optional analyst notes (e.g. cross-checked with Reuters, confirmed by 2 sources)…"', 'placeholder="分析员备注（选填，如：已与路透交叉核对、两个信源确认）…"'],
  [">Article saved in verified registry<", ">文章已存入已核实登记库<"],

  // 叙事核查
  [">Narrative Checker<", ">叙事核查<"],
  [">INTELLIGENCE<", ">情报<"],
  [">supports<", ">支持<"],
  [">contradicts<", ">反驳<"],
  [">contextualises<", ">补充背景<"],
  [">scientific multi-step method<", ">科学的多步方法<"],
  [">No strong narrative matches found<", ">未发现明显的叙事匹配<"],
  [">Results are saved to the narrative evidence registry for future reference.<", ">结果已存入叙事证据库以备查阅。<"],
  [">Probing the article link to confirm it is reachable and contains content<", ">正在探测文章链接，确认可访问且有内容<"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 50));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换 ${hit} 处，未匹配 ${miss.length} 条`);
miss.forEach(m => console.log("  " + m));