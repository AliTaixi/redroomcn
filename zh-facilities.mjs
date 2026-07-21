import fs from "node:fs";

const path = "client/src/pages/tabs/FacilitiesTab.tsx";
let c = fs.readFileSync(path, "utf8");
fs.writeFileSync(path + ".bak", c, "utf8");

const map = [
  // 设施类型
  ['label: "Military Base"', 'label: "军事基地"'],
  ['label: "Nuclear Facility"', 'label: "核设施"'],
  ['label: "Naval Base"', 'label: "海军基地"'],
  ['label: "Air Base"', 'label: "空军基地"'],
  ['label: "Oil & Gas"', 'label: "油气设施"'],
  ['label: "Port"', 'label: "港口"'],
  ['label: "Airport"', 'label: "机场"'],
  ['label: "Embassy"', 'label: "使领馆"'],
  ['label: "Data Center"', 'label: "数据中心"'],
  ['label: "Research"', 'label: "研究机构"'],
  ['label: "Missile Site"', 'label: "导弹阵地"'],
  ['label: "Radar Station"', 'label: "雷达站"'],
  ['label: "Power Plant"', 'label: "发电厂"'],
  ['label: "All Types"', 'label: "全部类型"'],
  ['label: "All"', 'label: "全部"'],

  // 威胁等级
  ['label: "Critical"', 'label: "危急"'],
  ['label: "High"', 'label: "高"'],
  ['label: "Medium"', 'label: "中"'],
  ['label: "Low"', 'label: "低"'],
  ['label: "Minimal"', 'label: "极低"'],

  // 运营状态
  ['label: "Operational"', 'label: "运行中"'],
  ['label: "Under Construction"', 'label: "建设中"'],
  ['label: "Inactive"', 'label: "停用"'],
  ['label: "Unknown"', 'label: "未知"'],
  ['label: "Damaged"', 'label: "受损"'],

  // 输入框与按钮
  ['placeholder="Search facilities..."', 'placeholder="搜索设施..."'],
  ['placeholder="Search..."', 'placeholder="搜索..."'],
  ['title="Refresh"', 'title="刷新"'],
  ['title="Export"', 'title="导出"'],
  ['title="Close"', 'title="关闭"'],
  ['title="Filter"', 'title="筛选"'],

  // 区块标题
  [">Facility Registry</span>", ">设施登记库</span>"],
  [">Facilities</span>", ">设施</span>"],
  [">Facility Types</div>", ">设施类型</div>"],
  [">Threat Level</div>", ">威胁等级</div>"],
  [">Threat Levels</div>", ">威胁等级</div>"],
  [">Operational Status</div>", ">运营状态</div>"],
  [">Country</div>", ">国家</div>"],
  [">Filters</span>", ">筛选</span>"],
  [">Clear</button>", ">清除</button>"],
  [">Clear Filters</button>", ">清除筛选</button>"],
  [">Details</span>", ">详情</span>"],
  [">Overview</span>", ">概览</span>"],
  [">Sources</span>", ">情报来源</span>"],
  [">Related Articles</span>", ">关联报道</span>"],
  [">Intelligence Sources</div>", ">情报来源</div>"],
  [">Linked Intelligence</div>", ">关联情报</div>"],
  [">Coordinates</div>", ">坐标</div>"],
  [">Location</div>", ">位置</div>"],
  [">Type</div>", ">类型</div>"],
  [">Status</div>", ">状态</div>"],
  [">Importance</div>", ">重要度</div>"],
  [">Description</div>", ">描述</div>"],
  [">No facilities found</div>", ">未找到设施</div>"],
  [">No facilities match filters</div>", ">无匹配设施</div>"],
  [">No sources linked</div>", ">暂无关联来源</div>"],
  [">No articles linked</div>", ">暂无关联报道</div>"],
  [">Loading...</div>", ">加载中...</div>"],

  // 统计
  [">Total</span>", ">总计</span>"],
  [">Critical</span>", ">危急</span>"],
  [">Operational</span>", ">运行中</span>"],
  [">Countries</span>", ">国家</span>"],
];

let hit = 0;
const miss = [];
for (const [from, to] of map) {
  const n = c.split(from).length - 1;
  if (n) { c = c.split(from).join(to); hit += n; }
  else miss.push(from.slice(0, 45));
}

fs.writeFileSync(path, c, "utf8");
console.log(`替换成功 ${hit} 处`);
if (miss.length) {
  console.log(`\n未匹配 ${miss.length} 条：`);
  miss.forEach(m => console.log("  " + m));
}