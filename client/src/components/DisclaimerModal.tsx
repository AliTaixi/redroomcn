import { useState, useEffect, useCallback, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { WaitingListModal } from "./WaitingListModal";
import { UpgradeButton } from "./UpgradeButton";

const DISCLAIMER_KEY = "redroom_disclaimer_accepted";
const LAST_REMINDER_KEY = "redroom_last_reminder";
const REMINDER_INTERVAL_KEY = "redroom_reminder_interval";
const DEFAULT_REMINDER_MS = 30 * 60 * 1000; // 30 minutes

type Tab = "howto" | "disclaimer" | "contribute" | "enroll";

// ─── Default values used when CMS has no override ────────────────────────────
const DEFAULTS: Record<string, string> = {
  // ── Floating button ──────────────────────────────────────────────────────
  "disclaimer.visible": "true",
  "disclaimer.button.tooltip": "负责任使用协议",

  // ── Header ───────────────────────────────────────────────────────────────
  "disclaimer.header.title": "REDROOM",
  "disclaimer.header.subtitle": "开源情报平台 — 负责任使用协议",
  "disclaimer.footer.version": "REDROOM V2.4 · OWLINK.AI · OPEN SOURCE · MIT LICENSE · © ALEXSAI",

  // ── Tab labels & visibility ───────────────────────────────────────────────
  "disclaimer.tab.howto.visible": "true",
  "disclaimer.tab.howto.label": "📖 使用指南",
  "disclaimer.tab.disclaimer.visible": "true",
  "disclaimer.tab.disclaimer.label": "⚠ 免责声明与条款",
  "disclaimer.tab.contribute.visible": "true",
  "disclaimer.tab.contribute.label": "🤝 参与贡献",
  "disclaimer.tab.enroll.visible": "true",
  "disclaimer.tab.enroll.label": "🎓 报名培训",

  // ── HOW TO USE tab ────────────────────────────────────────────────────────
  "howto.intro": "Redroom 是一个专业的开源情报（OSINT）研究工作站——一个为分析师、记者和研究人员汇聚全球公开情报信号的一体化平台。",

  // SIGINT Map section
  "howto.sigint.title": "SIGINT 地图门户",
  "howto.sigint.icon": "🌍",
  "howto.sigint.tips": JSON.stringify([
    "按需选择性启用图层，避免信息过载",
    "使用国家筛选（F）聚焦特定地区",
    "绘制多边形以圈定感兴趣的地理区域",
    "点击任意标记查看详细情报，包括航线数据、舰船元数据和摄像头画面",
    "使用监视模式（SVM）同时监控最多 10 个特定目标",
  ]),
  "howto.sigint.signals": JSON.stringify([
    { label: "✈ Live Aircraft", count: "10,000+" },
    { label: "🚢 AIS Vessels", count: "15,000+" },
    { label: "📷 CCTV Cameras", count: "12,000+" },
    { label: "🌋 Seismic Events", count: "USGS M2.5+" },
    { label: "🔥 Active Fires", count: "NASA FIRMS" },
    { label: "⛈ Weather Events", count: "NASA EONET" },
  ]),

  // Orbit section
  "howto.orbit.title": "Orbit 门户（太空情报）",
  "howto.orbit.icon": "📡",
  "howto.orbit.body": "Orbit 门户提供实时卫星追踪、轨道力学可视化和空间天气监测。可追踪在轨卫星、预测其过境特定地点的时间，并监测可能影响通信基础设施的太阳天气事件。",
  "howto.orbit.tips": JSON.stringify([
    "用于监测与研究领域相关的卫星星座",
    "出于学术目的追踪国际空间站及其他研究平台",
    "点击任意发射场或地面站，查看所有关联卫星",
    "监测太阳天气，用于通信基础设施研究",
    "将卫星过境与地面事件关联，用于调查研究",
  ]),

  // Main Intel Portal section
  "howto.intel.title": "主情报门户",
  "howto.intel.icon": "🗞️",
  "howto.intel.body": "主门户汇聚来自 100+ 全球信源的地缘政治新闻，执行实体抽取、情感分析和关系映射。可用于追踪叙事、识别信息模式，并构建基于证据的研究报告。",
  "howto.intel.tips": JSON.stringify([
    "使用「对比」标签分析不同信源如何报道同一事件",
    "使用「探查」标签映射实体、组织和事件之间的关系",
    "保存调查记录，用于纵向研究和模式追踪",
    "将新闻事件与 SIGINT 地图数据交叉比对，进行多域分析",
  ]),

  // Use Cases section
  "howto.usecases.title": "推荐用例",
  "howto.usecases.icon": "🔬",
  "howto.usecases.items": JSON.stringify([
    { role: "Investigative Journalist", use: "Track vessel movements near conflict zones, correlate flight patterns with news events, verify claims using open data" },
    { role: "Academic Researcher", use: "Study geopolitical patterns, analyze media bias across sources, research conflict dynamics using real-time data" },
    { role: "OSINT Analyst", use: "Multi-domain correlation, entity relationship mapping, pattern-of-life analysis using only public sources" },
    { role: "Policy Researcher", use: "Monitor global events, track humanitarian crises, analyze regional stability indicators" },
    { role: "Security Researcher", use: "Study publicly visible infrastructure, analyze open-source threat intelligence, defensive research only" },
    { role: "Educator", use: "Demonstrate real-world data aggregation, teach open-source research methodology, illustrate geopolitical concepts" },
  ]),

  // Ethical OSINT section
  "howto.ethics.title": "开源情报伦理准则",
  "howto.ethics.icon": "⚠️",
  "howto.ethics.items": JSON.stringify([
    "最小化伤害：仅收集和分析研究目的所必需的数据",
    "发布前核实：公开分享前独立确认所有发现",
    "保护隐私：即使数据在技术上是公开的，也应避免识别或暴露私人个体",
    "透明方法论：记录你的数据来源和分析方法",
    "尊重法律边界：了解你所在司法管辖区关于数据收集与使用的法律",
    "保护你的研究：防止敏感发现和信源遭未授权访问",
  ]),

  // ── DISCLAIMER & TERMS tab ────────────────────────────────────────────────
  "disclaimer.intro": "REDROOM 是一个完全开源的情报（OSINT）研究平台，仅为合法、合乎道德和学术目的而开发。访问本平台即表示您已知悉并完全同意以下全部条款。",
  "disclaimer.s1.title": "§1 — 开源声明",
  "disclaimer.s1.body": "本平台及其所有组件、源代码、数据管道和可视化内容均完全开源，可供公开审查。本项目以完全透明的方式开发，与任何政府、情报机构、军事组织或商业监控实体均无关联。平台仅汇聚来自公开来源的可公开获取数据。",
  "disclaimer.s2.title": "§2 — 允许的用途",
  "disclaimer.s2.items": JSON.stringify([
    "地缘政治、国际关系和冲突研究领域的学术与科学研究",
    "利用公开数据进行调查性新闻报道和事实核查",
    "开源情报（OSINT）培训与方法论开发",
    "非营利性人道主义监测与危机预警",
    "公开数据聚合技术的教学演示",
    "安全研究与漏洞认知（仅限防御目的）",
    "政策分析与智库研究",
  ]),
  "disclaimer.s3.title": "§3 — 严格禁止的用途",
  "disclaimer.s3.items": JSON.stringify([
    "对个人、群体或组织造成身体、心理、经济或声誉伤害的任何活动",
    "未经私人个体同意，对其进行未授权的监视、跟踪、追踪或监控",
    "黑客攻击、未授权的系统访问、网络攻击或任何形式的数字入侵",
    "协助、策划或实施恐怖主义、极端主义或政治暴力行为",
    "针对任何个人或群体的定向骚扰、人肉搜索或有组织的滥用行动",
    "虚假信息行动、制造宣传内容或操纵公众舆论",
    "违反任何适用的地方、国家或国际法律法规",
    "商业监控、用户画像或数据经纪活动",
    "任何违反 GDPR、CCPA 或同等法律中个人隐私权的使用",
    "军事目标锁定、武器研发或进攻性情报行动",
    "基于种族、宗教、性别、国籍、性取向或任何受保护特征的歧视",
  ]),
  "disclaimer.s4.title": "§4 — 数据来源与准确性",
  "disclaimer.s4.body": "本平台展示的所有数据均来自公开可用的 API 和开放数据集（adsb.lol、aisstream.io、USGS、NASA FIRMS、NASA EONET 等）。平台不保证数据的准确性、完整性或时效性。数据不得作为任何可能影响人身安全或福祉之决策的唯一依据。用户有责任在据此行动前独立核实所有信息。",
  "disclaimer.s5.title": "§5 — 免责条款",
  "disclaimer.s5.body": "Redroom 平台的开发者和贡献者对因使用本平台或其数据而产生的任何滥用、损害、伤害或法律后果概不承担责任。用户须对自身行为及遵守所有适用法律承担全部责任。本平台按\"现状\"提供，不附带任何形式的担保。",
  "disclaimer.s6.title": "§6 — 负责任披露",
  "disclaimer.s6.body": "如果您发现任何可能危及个人隐私、国家安全或公共安全的数据，您有义务立即向平台维护者报告，并不得分享或据此采取行动。",
  "disclaimer.s6.email": "responsible@redroom.live",
  "disclaimer.s7.title": "§7 — MIT 许可证与署名",
  "disclaimer.s7.body": "MIT License\nCopyright © 2024–2026 Alexsai · Owlink.ai\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND.",
  "disclaimer.s8.title": "§8 — 协议确认",
  "disclaimer.s8.body": "接受本条款即表示您确认：您已年满 18 周岁，已阅读并理解上述全部条款，且仅将本平台用于合法、合乎道德和建设性的目的。本协议具有约束力，您持续使用本平台即视为持续接受本条款。",

  // Checkboxes
  "disclaimer.checkbox.noHarm": "我确认不会利用本平台伤害、骚扰、跟踪或监视任何个人或群体",
  "disclaimer.checkbox.noHack": "我确认不会利用本平台进行未授权访问、黑客攻击、网络攻击或任何违法活动",
  "disclaimer.checkbox.researchOnly": "我确认仅将本平台用于研究、新闻、教育或其他合法且合乎道德的目的",
  "disclaimer.checkbox.noAbuse": "我理解滥用本平台可能导致法律后果，并愿承担全部个人责任",

  // Accept button
  "disclaimer.btn.accept": "我接受 — 进入 REDROOM",
  "disclaimer.btn.notReady": "勾选全部选项以继续",
  "disclaimer.btn.readDisclaimer": "→ 阅读免责声明",
  "disclaimer.btn.backToHowTo": "← 返回使用指南",

  // Reminder modal
  "reminder.title": "负责任使用提醒",
  "reminder.body": "您已使用 Redroom 一段时间。请花点时间确认，您当前的操作仍在合乎道德、合法、负责任的开源情报研究范围之内。",
  "reminder.questions": JSON.stringify([
    "我是否仅将这些数据用于合法研究目的？",
    "我是否避免对任何个人或群体造成伤害？",
    "我是否尊重私人个体的隐私？",
    "我是否愿意公开说明自己当前的操作？",
  ]),
  "reminder.btn.confirm": "是，我正在负责任地使用",
  "reminder.btn.review": "查看条款",

  // ── CONTRIBUTE tab ────────────────────────────────────────────────────────
  "contribute.intro": "Redroom 是一个社区驱动的开源项目，由开源情报研究人员、记者和分析师共同打造，也服务于他们。",
  "contribute.star.title": "为仓库点赞并分享",
  "contribute.star.icon": "⭐",
  "contribute.star.body": "您能做的最有影响力的一件事，就是为 GitHub 仓库点赞（star）并分享给您的人脉。点赞能提升项目在开源情报与安全研究社区中的曝光度、吸引贡献者，并表明这款工具有价值且被积极使用。",
  "contribute.github.url": "https://github.com/Owlinkai/redroom",
  "contribute.github.label": "github.com/Owlinkai/redroom",
  "contribute.github.sublabel": "Star · Fork · Contribute",
  "contribute.code.title": "如何贡献代码",
  "contribute.code.icon": "🛠",
  "contribute.code.steps": JSON.stringify([
    "Fork 仓库并创建功能分支",
    "添加新数据图层、改进现有可视化或修复缺陷",
    "提交 Pull Request 并清晰描述你的改动",
    "遵循现有代码风格（TypeScript、tRPC、React 19、Tailwind 4）",
    "所有贡献都必须符合免责声明中的伦理使用准则",
  ]),
  "contribute.ideas.title": "想法与功能建议",
  "contribute.ideas.icon": "💡",
  "contribute.ideas.body": "Have an idea for a new data layer, visualization, or analysis feature? Open a GitHub Issue with the label feature-request. The most upvoted ideas are prioritized in the development roadmap. Current high-priority requests include: additional satellite feeds, dark web monitoring integration, and enhanced entity relationship graphs.",
  "contribute.spread.title": "帮助传播",
  "contribute.spread.icon": "📣",
  "contribute.spread.items": JSON.stringify([
    { action: "Share on Twitter/X", detail: "Tag #RedRoomOSINT — helps researchers discover the tool" },
    { action: "Write a blog post", detail: "Document how you use Redroom in your research workflow" },
    { action: "Mention in academic work", detail: "Cite the platform in papers, reports, or presentations" },
    { action: "Recommend to colleagues", detail: "Share with journalists, analysts, and researchers in your network" },
  ]),
  "contribute.follow.title": "关注 Alexsai",
  "contribute.follow.icon": "🔗",
  "contribute.linkedin.url": "https://www.linkedin.com/company/alexsai",
  "contribute.linkedin.label": "LinkedIn · Alexsai",
  "contribute.twitter.url": "https://twitter.com/alexsai_com",
  "contribute.twitter.label": "Twitter/X · @alexsai_com",
  "contribute.website.url": "https://alexsai.com",
  "contribute.website.label": "Alexsai.com",
  "contribute.website.sublabel": "AI 研究与情报工具",
  "contribute.upgrade.url": "https://owlink.ai/redroom",
  "contribute.upgrade.body": "超越开源版——获取托管云部署、优先信源扩展、自定义告警规则、完整 API 访问、专属支持以及 C4ISR 集成。面向政府、新闻编辑室和安全团队提供企业版与主权版。",
  "contribute.copyright": "© 2024–2026 Alexsai · Owlink.ai — Stealth Intelligence for Gov and People",
  "contribute.license": "Redroom V2.4 · 基于 MIT 许可证发布 · 开源 · 为开源情报社区用 ❤ 打造",

  // ── ENROLL tab ────────────────────────────────────────────────────────────
  "enroll.hero.badge": "即将开始的免费培训",
  "enroll.hero.title": "探索 Redroom 情报平台",
  "enroll.hero.subtitle": "由 Alexsai 主讲的免费实操培训，讲解如何充分运用 Redroom——从基本原理到高阶开源情报技艺。",
  "enroll.cta.url": "https://forms.alexsai.com/12356",
  "enroll.cta.label": "🎓 登记报名意向",
  "enroll.cta.note": "forms.alexsai.com/12356 · Free · No commitment",
  "enroll.modules.title": "培训模块",
  "enroll.modules.icon": "📚",
  "enroll.modules": JSON.stringify([
    { num: "01", title: "How It Started", desc: "The origin story of Redroom — why it was built, what problem it solves, and the vision behind a fully open-source global intelligence platform." },
    { num: "02", title: "Why Now?", desc: "The geopolitical and technological context that makes OSINT more important than ever. The rise of open data, AI, and the democratization of intelligence." },
    { num: "03", title: "The Technology Stack", desc: "Deep dive into the architecture: real-time data pipelines, ADS-B, AIS, USGS, NASA APIs, tRPC, React 19, Leaflet, Three.js, and the LLM integration layer." },
    { num: "04", title: "Data & Sources", desc: "Understanding the 10,000+ live aircraft, 15,000+ vessels, 12,000+ CCTV cameras, seismic feeds, fire data, and news aggregation from 100+ global sources." },
    { num: "05", title: "Investigation Workflows", desc: "Hands-on walkthroughs: tracking a vessel of interest, correlating flight patterns with news events, building entity relationship maps, and saving investigations." },
    { num: "06", title: "Best Use Cases", desc: "Real-world scenarios from investigative journalism, academic research, humanitarian monitoring, policy analysis, and security research." },
    { num: "07", title: "Hidden Features & Secrets", desc: "Reveal the advanced features most users never discover: SVM surveillance mode, polygon drawing, cross-layer alerts, time-lapse heatmaps, and keyboard shortcuts." },
    { num: "08", title: "New Features Reveal", desc: "Exclusive preview of upcoming features and the development roadmap. What's next for Redroom and how the community shapes it." },
    { num: "09", title: "Secrets of LLMs for Builders", desc: "How to use LLMs to build something similar — prompt engineering for intelligence extraction, structured JSON outputs, entity recognition, and sentiment analysis at scale." },
    { num: "10", title: "Numbers & Figures", desc: "The data behind the data: signal volumes, refresh rates, API limits, data freshness, accuracy benchmarks, and how to interpret what you see on the map." },
  ]),
  "enroll.bestfor.title": "适合人群",
  "enroll.bestfor.icon": "🎯",
  "enroll.bestfor.roles": JSON.stringify([
    "技术极客", "大模型工程师", "新闻机构",
    "研究人员", "工程师", "政府机构",
    "非政府组织", "开源情报倡导者", "负责任 AI 倡导者",
    "调查记者", "政策分析师", "安全研究员",
    "教育者与学者", "对 AI 与科技好奇的个人", "创业者",
  ]),
  "enroll.connected.title": "保持联系",
  "enroll.linkedin.url": "https://www.linkedin.com/company/alexsai",
  "enroll.twitter.url": "https://twitter.com/alexsai_com",
  "enroll.website.url": "https://alexsai.com",
};

// ─── Helper: parse JSON array safely ─────────────────────────────────────────
function parseArr<T>(val: string, fallback: T[] = []): T[] {
  try { return JSON.parse(val) as T[]; } catch { return fallback; }
}

function DisclaimerModal() {
  const [open, setOpen] = useState(false);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [waitingListOpen, setWaitingListOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("howto");
  const [accepted, setAccepted] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    noHarm: false,
    noHack: false,
    researchOnly: false,
    noAbuse: false,
  });
  const [reminderInterval, setReminderInterval] = useState<number>(() => {
    const stored = localStorage.getItem(REMINDER_INTERVAL_KEY);
    return stored ? parseInt(stored, 10) : DEFAULT_REMINDER_MS;
  });

  // Fetch CMS content overrides
  const { data: cmsRows } = trpc.cms.getSiteContent.useQuery({ section: undefined });
  const cms = useMemo(() => {
    const map: Record<string, string> = { ...DEFAULTS };
    if (cmsRows) {
      for (const row of cmsRows) {
        map[row.key] = row.value;
      }
    }
    return map;
  }, [cmsRows]);
  const c = (key: string) => cms[key] ?? DEFAULTS[key] ?? "";
  const visible = (key: string) => c(key) !== "false";

  // Show on first visit
  useEffect(() => {
    const hasAccepted = localStorage.getItem(DISCLAIMER_KEY);
    if (!hasAccepted) {
      setOpen(true);
      setActiveTab("howto");
    }
  }, []);

  // Responsible-use reminder at chosen interval.
  // Uses a 10-second startup delay so the disclaimer/how-to modal always
  // appears before the reminder. Never fires if LAST_REMINDER_KEY is 0
  // (i.e. the user just accepted for the first time — clock starts fresh).
  useEffect(() => {
    const hasAccepted = localStorage.getItem(DISCLAIMER_KEY);
    if (!hasAccepted) return;

    let intervalTimer: ReturnType<typeof setInterval> | null = null;

    const checkReminder = () => {
      const lastReminder = parseInt(localStorage.getItem(LAST_REMINDER_KEY) || "0", 10);
      const now = Date.now();
      const interval = parseInt(localStorage.getItem(REMINDER_INTERVAL_KEY) || String(DEFAULT_REMINDER_MS), 10);
      // If never set (0), initialise the clock and skip this cycle
      if (lastReminder === 0) {
        localStorage.setItem(LAST_REMINDER_KEY, String(now));
        return;
      }
      if (now - lastReminder >= interval) {
        setReminderOpen(true);
        localStorage.setItem(LAST_REMINDER_KEY, String(now));
      }
    };

    // 10-second startup delay — disclaimer/how-to always loads first
    const startupDelay = setTimeout(() => {
      checkReminder();
      intervalTimer = setInterval(checkReminder, 60 * 1000);
    }, 10000);

    return () => {
      clearTimeout(startupDelay);
      if (intervalTimer) clearInterval(intervalTimer);
    };
  }, [accepted, reminderInterval]);

  const allChecked = Object.values(checkboxes).every(Boolean);

  const handleAccept = useCallback(() => {
    if (!allChecked) return;
    localStorage.setItem(DISCLAIMER_KEY, "1");
    localStorage.setItem(LAST_REMINDER_KEY, String(Date.now()));
    setAccepted(true);
    setOpen(false);
  }, [allChecked]);

  const handleReminderAck = useCallback(() => {
    localStorage.setItem(LAST_REMINDER_KEY, String(Date.now()));
    setReminderOpen(false);
  }, []);

  const openDisclaimer = useCallback(() => {
    setActiveTab("howto");
    setOpen(true);
  }, []);

  const handleReminderChange = (ms: number) => {
    setReminderInterval(ms);
    localStorage.setItem(REMINDER_INTERVAL_KEY, String(ms));
  };

  const TABS: { key: Tab; label: string; show: boolean }[] = (
    [
      { key: "howto" as Tab, label: c("disclaimer.tab.howto.label"), show: visible("disclaimer.tab.howto.visible") },
      { key: "disclaimer" as Tab, label: c("disclaimer.tab.disclaimer.label"), show: visible("disclaimer.tab.disclaimer.visible") },
      { key: "contribute" as Tab, label: c("disclaimer.tab.contribute.label"), show: visible("disclaimer.tab.contribute.visible") },
      { key: "enroll" as Tab, label: c("disclaimer.tab.enroll.label"), show: visible("disclaimer.tab.enroll.visible") },
    ] as { key: Tab; label: string; show: boolean }[]
  ).filter(t => t.show);

  return (
    <>
      {/* ── Full Disclaimer Modal ── */}
      {open && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
        >
          <div
            className="relative w-full max-w-3xl mx-4 rounded-2xl overflow-hidden flex flex-col"
            style={{
              background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a2e 50%, #0a0f1e 100%)",
              border: "1px solid rgba(239,68,68,0.4)",
              boxShadow: "0 0 60px rgba(239,68,68,0.15), 0 0 120px rgba(6,182,212,0.08)",
              maxHeight: "90vh",
            }}
          >
            {/* Header */}
            <div
              className="flex-shrink-0 px-8 pt-8 pb-4"
              style={{ borderBottom: "1px solid rgba(239,68,68,0.2)" }}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-full" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" fill="rgba(239,68,68,0.3)" stroke="#ef4444" strokeWidth="1.5"/>
                    <path d="M12 8v4M12 16h.01" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-widest" style={{ color: "#ef4444", fontFamily: "'Orbitron', monospace" }}>
                    {c("disclaimer.header.title")}
                  </h1>
                  <p className="text-xs tracking-widest" style={{ color: "rgba(239,68,68,0.6)", fontFamily: "monospace" }}>
                    {c("disclaimer.header.subtitle")}
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mt-4 flex-wrap">
                {TABS.map(({ key, label }) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className="px-4 py-2 text-xs font-bold tracking-widest rounded-t transition-all"
                    style={{
                      fontFamily: "monospace",
                      background: activeTab === key ? "rgba(239,68,68,0.15)" : "transparent",
                      color: activeTab === key ? "#ef4444" : "rgba(255,255,255,0.4)",
                      borderTop: activeTab === key ? "1px solid rgba(239,68,68,0.4)" : "1px solid transparent",
                      borderLeft: activeTab === key ? "1px solid rgba(239,68,68,0.4)" : "1px solid transparent",
                      borderRight: activeTab === key ? "1px solid rgba(239,68,68,0.4)" : "1px solid transparent",
                      borderBottom: "none",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-8 py-6" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(239,68,68,0.3) transparent" }}>

              {/* ── HOW TO USE ── */}
              {activeTab === "howto" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-lg" style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.25)" }}>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {c("howto.intro")}
                    </p>
                  </div>

                  <HowToSection icon={c("howto.sigint.icon")} title={c("howto.sigint.title")}>
                    <p className="mb-2">The SIGINT portal provides a real-time global intelligence map combining:</p>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {parseArr<{ label: string; count: string }>(c("howto.sigint.signals")).map(({ label, count }) => (
                        <div key={label} className="flex items-center justify-between px-3 py-1.5 rounded" style={{ background: "rgba(6,182,212,0.06)", border: "1px solid rgba(6,182,212,0.15)" }}>
                          <span className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>{label}</span>
                          <span className="text-xs font-bold" style={{ color: "#06b6d4" }}>{count}</span>
                        </div>
                      ))}
                    </div>
                    <ul className="space-y-1">
                      {parseArr<string>(c("howto.sigint.tips")).map((tip, i) => (
                        <li key={i} className="text-xs flex gap-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <span style={{ color: "#06b6d4" }}>→</span>{tip}
                        </li>
                      ))}
                    </ul>
                  </HowToSection>

                  <HowToSection icon={c("howto.orbit.icon")} title={c("howto.orbit.title")}>
                    {c("howto.orbit.body")}
                    <ul className="mt-3 space-y-1">
                      {parseArr<string>(c("howto.orbit.tips")).map((tip, i) => (
                        <li key={i} className="text-xs flex gap-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <span style={{ color: "#06b6d4" }}>→</span>{tip}
                        </li>
                      ))}
                    </ul>
                  </HowToSection>

                  <HowToSection icon={c("howto.intel.icon")} title={c("howto.intel.title")}>
                    {c("howto.intel.body")}
                    <ul className="mt-3 space-y-1">
                      {parseArr<string>(c("howto.intel.tips")).map((tip, i) => (
                        <li key={i} className="text-xs flex gap-2" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <span style={{ color: "#06b6d4" }}>→</span>{tip}
                        </li>
                      ))}
                    </ul>
                  </HowToSection>

                  <HowToSection icon={c("howto.usecases.icon")} title={c("howto.usecases.title")}>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      {parseArr<{ role: string; use: string }>(c("howto.usecases.items")).map(({ role, use }) => (
                        <div key={role} className="p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                          <div className="text-xs font-bold mb-1" style={{ color: "#06b6d4" }}>{role}</div>
                          <div className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{use}</div>
                        </div>
                      ))}
                    </div>
                  </HowToSection>

                  <HowToSection icon={c("howto.ethics.icon")} title={c("howto.ethics.title")}>
                    <ul className="mt-2 space-y-2">
                      {parseArr<string>(c("howto.ethics.items")).map((principle, i) => (
                        <li key={i} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <span style={{ color: "#f59e0b", flexShrink: 0 }}>◆</span>
                          {principle}
                        </li>
                      ))}
                    </ul>
                  </HowToSection>
                </div>
              )}

              {/* ── DISCLAIMER & TERMS ── */}
              {activeTab === "disclaimer" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-lg" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)" }}>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                      <span className="font-bold" style={{ color: "#ef4444" }}>{c("disclaimer.header.title")}</span>{" "}
                      {c("disclaimer.intro")}
                    </p>
                  </div>

                  <Section title={c("disclaimer.s1.title")}>{c("disclaimer.s1.body")}</Section>

                  <Section title={c("disclaimer.s2.title")}>
                    <ul className="space-y-2 mt-2">
                      {parseArr<string>(c("disclaimer.s2.items")).map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                          <span style={{ color: "#06b6d4", flexShrink: 0 }}>✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Section>

                  <Section title={c("disclaimer.s3.title")}>
                    <div className="p-3 rounded mt-2" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)" }}>
                      <ul className="space-y-2">
                        {parseArr<string>(c("disclaimer.s3.items")).map((item, i) => (
                          <li key={i} className="flex gap-2 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                            <span style={{ color: "#ef4444", flexShrink: 0 }}>✗</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Section>

                  <Section title={c("disclaimer.s4.title")}>{c("disclaimer.s4.body")}</Section>
                  <Section title={c("disclaimer.s5.title")}>{c("disclaimer.s5.body")}</Section>

                  <Section title={c("disclaimer.s6.title")}>
                    {c("disclaimer.s6.body")}{" "}
                    Contact: <span style={{ color: "#06b6d4" }}>{c("disclaimer.s6.email")}</span>
                  </Section>

                  <Section title={c("disclaimer.s7.title")}>
                    <div className="p-3 rounded mt-2 font-mono text-xs" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                      {c("disclaimer.s7.body")}
                    </div>
                  </Section>

                  <Section title={c("disclaimer.s8.title")}>{c("disclaimer.s8.body")}</Section>

                  {/* Reminder interval selector */}
                  <div className="p-4 rounded-lg" style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)" }}>
                    <div className="text-xs font-bold tracking-widest mb-3" style={{ color: "#f59e0b", fontFamily: "monospace" }}>
                      ⏱ 负责任使用提醒间隔
                    </div>
                    <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.55)" }}>
                      Redroom will periodically remind you to use the platform responsibly. Choose your preferred reminder frequency:
                    </p>
                    <div className="flex gap-2">
                      {[
                        { label: "15 MIN", ms: 15 * 60 * 1000 },
                        { label: "30 MIN", ms: 30 * 60 * 1000 },
                        { label: "60 MIN", ms: 60 * 60 * 1000 },
                      ].map(({ label, ms }) => (
                        <button
                          key={ms}
                          onClick={() => handleReminderChange(ms)}
                          className="flex-1 py-2 rounded text-xs font-bold tracking-widest transition-all"
                          style={{
                            fontFamily: "monospace",
                            background: reminderInterval === ms ? "rgba(245,158,11,0.2)" : "rgba(255,255,255,0.04)",
                            border: reminderInterval === ms ? "1px solid rgba(245,158,11,0.5)" : "1px solid rgba(255,255,255,0.1)",
                            color: reminderInterval === ms ? "#f59e0b" : "rgba(255,255,255,0.4)",
                          }}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3 pt-2">
                    {(["noHarm", "noHack", "researchOnly", "noAbuse"] as const).map((key) => (
                      <label key={key} className="flex items-start gap-3 cursor-pointer group">
                        <div
                          className="flex-shrink-0 w-5 h-5 rounded mt-0.5 flex items-center justify-center transition-all"
                          style={{
                            background: checkboxes[key] ? "rgba(6,182,212,0.3)" : "rgba(255,255,255,0.05)",
                            border: checkboxes[key] ? "1px solid #06b6d4" : "1px solid rgba(255,255,255,0.2)",
                          }}
                          onClick={() => setCheckboxes(prev => ({ ...prev, [key]: !prev[key] }))}
                        >
                          {checkboxes[key] && (
                            <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#06b6d4" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
                          )}
                        </div>
                        <span className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                          {c(`disclaimer.checkbox.${key}`)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* ── CONTRIBUTE ── */}
              {activeTab === "contribute" && (
                <div className="space-y-5">
                  <div className="p-4 rounded-lg" style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.25)" }}>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.85)" }}>
                      {c("contribute.intro")}
                    </p>
                  </div>

                  <HowToSection icon={c("contribute.star.icon")} title={c("contribute.star.title")}>
                    {c("contribute.star.body")}
                    <div className="mt-3 flex flex-col gap-2">
                      <a
                        href={c("contribute.github.url")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:opacity-90"
                        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", textDecoration: "none" }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                        <div>
                          <div className="text-xs font-bold" style={{ color: "#06b6d4" }}>{c("contribute.github.label")}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{c("contribute.github.sublabel")}</div>
                        </div>
                      </a>
                    </div>
                  </HowToSection>

                  <HowToSection icon={c("contribute.code.icon")} title={c("contribute.code.title")}>
                    <ul className="mt-2 space-y-2">
                      {parseArr<string>(c("contribute.code.steps")).map((step, i) => (
                        <li key={i} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
                          <span style={{ color: "#06b6d4", flexShrink: 0 }}>{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </HowToSection>

                  <HowToSection icon={c("contribute.ideas.icon")} title={c("contribute.ideas.title")}>
                    {c("contribute.ideas.body")}
                  </HowToSection>

                  <HowToSection icon={c("contribute.spread.icon")} title={c("contribute.spread.title")}>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      {parseArr<{ action: string; detail: string }>(c("contribute.spread.items")).map(({ action, detail }) => (
                        <div key={action} className="p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                          <div className="text-xs font-bold mb-1" style={{ color: "#06b6d4" }}>{action}</div>
                          <div className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>{detail}</div>
                        </div>
                      ))}
                    </div>
                  </HowToSection>

                  {/* Follow Alexsai */}
                  <HowToSection icon={c("contribute.follow.icon")} title={c("contribute.follow.title")}>
                    <div className="flex flex-col gap-3 mt-3">
                      <a href={c("contribute.linkedin.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:opacity-90"
                        style={{ background: "rgba(10,102,194,0.12)", border: "1px solid rgba(10,102,194,0.35)", textDecoration: "none" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#0a66c2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                        <div>
                          <div className="text-xs font-bold" style={{ color: "#0a66c2" }}>{c("contribute.linkedin.label")}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{c("contribute.linkedin.url").replace("https://","")}</div>
                        </div>
                      </a>
                      <a href={c("contribute.twitter.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:opacity-90"
                        style={{ background: "rgba(29,161,242,0.08)", border: "1px solid rgba(29,161,242,0.3)", textDecoration: "none" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1da1f2"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        <div>
                          <div className="text-xs font-bold" style={{ color: "#1da1f2" }}>{c("contribute.twitter.label")}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{c("contribute.twitter.url").replace("https://","")}</div>
                        </div>
                      </a>
                      <a href={c("contribute.website.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:opacity-90"
                        style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.3)", textDecoration: "none" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>
                        <div>
                          <div className="text-xs font-bold" style={{ color: "#ef4444" }}>{c("contribute.website.label")}</div>
                          <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{c("contribute.website.sublabel")}</div>
                        </div>
                      </a>
                    </div>
                  </HowToSection>

                  {/* Request Access / Waiting List */}
                  <div className="p-4 rounded-lg" style={{ background: "rgba(0,200,255,0.06)", border: "1px solid rgba(0,200,255,0.25)" }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,200,255,0.12)", border: "1px solid rgba(0,200,255,0.3)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(0,200,255,0.8)" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                      </div>
                      <div>
                        <div className="text-xs font-bold" style={{ color: "rgba(0,200,255,0.9)" }}>Request Analyst Access</div>
                        <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Join the waiting list to become an authorised contributor</div>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.6)" }}>
                      Authorised analysts gain access to advanced intelligence features including the Narrative Checker, verified source submission, and the full OSINT pipeline. Registration is coming soon — join the waiting list to be considered.
                    </p>
                    <button
                      onClick={() => setWaitingListOpen(true)}
                      className="w-full py-2.5 rounded-lg text-xs font-bold transition-all"
                      style={{ background: "rgba(0,200,255,0.12)", border: "1px solid rgba(0,200,255,0.35)", color: "rgba(0,200,255,0.9)" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,200,255,0.2)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,200,255,0.12)"; }}
                    >
                      🔐 Join the Waiting List →
                    </button>
                  </div>

                  {/* Upgrade to Enterprise */}
                  <div className="p-4 rounded-lg" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.35)" }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(220,38,38,0.15)", border: "1px solid rgba(220,38,38,0.4)" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(248,113,113,0.9)" strokeWidth="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                      </div>
                      <div>
                        <div className="text-xs font-bold" style={{ color: "rgba(248,113,113,0.95)" }}>Upgrade to Enterprise</div>
                        <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>Unlock the full Owlink · Redroom intelligence suite</div>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,0.65)" }}>
                      {c("contribute.upgrade.body")}
                    </p>
                    <div className="flex justify-center">
                      <UpgradeButton portal="contribute" variant="compact" className="w-full" />
                    </div>
                  </div>

                  {/* Copyright */}
                  <div className="p-4 rounded-lg text-center" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="text-xs font-bold mb-1" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>
                      {c("contribute.copyright")}
                    </div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.25)", fontFamily: "monospace" }}>
                      {c("contribute.license")}
                    </div>
                  </div>
                </div>
              )}

              {/* ── ENROLL ── */}
              {activeTab === "enroll" && (
                <div className="space-y-5">
                  {/* Hero */}
                  <div className="p-5 rounded-xl text-center" style={{ background: "linear-gradient(135deg, rgba(239,68,68,0.12) 0%, rgba(6,182,212,0.08) 100%)", border: "1px solid rgba(239,68,68,0.3)" }}>
                    <div className="text-xs font-bold tracking-widest mb-2" style={{ color: "rgba(239,68,68,0.7)", fontFamily: "monospace" }}>{c("enroll.hero.badge")}</div>
                    <h2 className="text-lg font-bold tracking-wider mb-1" style={{ color: "#fff", fontFamily: "'Orbitron', monospace" }}>
                      {c("enroll.hero.title")}
                    </h2>
                    <p className="text-sm mb-3" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {c("enroll.hero.subtitle")}
                    </p>
                    <a
                      href={c("enroll.cta.url")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-sm font-bold tracking-widest transition-all hover:opacity-90"
                      style={{
                        background: "linear-gradient(135deg, rgba(239,68,68,0.3) 0%, rgba(239,68,68,0.15) 100%)",
                        border: "1px solid rgba(239,68,68,0.6)",
                        color: "#ef4444",
                        textDecoration: "none",
                        boxShadow: "0 0 20px rgba(239,68,68,0.2)",
                        fontFamily: "monospace",
                      }}
                    >
                      {c("enroll.cta.label")}
                    </a>
                    <div className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>{c("enroll.cta.note")}</div>
                  </div>

                  {/* Modules */}
                  <HowToSection icon={c("enroll.modules.icon")} title={c("enroll.modules.title")}>
                    <div className="grid grid-cols-1 gap-2 mt-3">
                      {parseArr<{ num: string; title: string; desc: string }>(c("enroll.modules")).map(({ num, title, desc }) => (
                        <div key={num} className="flex gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                          <div className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center text-xs font-bold" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontFamily: "monospace" }}>{num}</div>
                          <div>
                            <div className="text-xs font-bold mb-0.5" style={{ color: "#06b6d4" }}>{title}</div>
                            <div className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </HowToSection>

                  {/* Best For */}
                  <HowToSection icon={c("enroll.bestfor.icon")} title={c("enroll.bestfor.title")}>
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      {parseArr<string>(c("enroll.bestfor.roles")).map((role) => (
                        <div key={role} className="px-2 py-1.5 rounded text-center text-xs" style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.2)", color: "rgba(255,255,255,0.7)" }}>
                          {role}
                        </div>
                      ))}
                    </div>
                  </HowToSection>

                  {/* CTA + Follow */}
                  <div className="p-4 rounded-xl" style={{ background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.2)" }}>
                    <div className="text-xs font-bold tracking-widest mb-3" style={{ color: "#ef4444", fontFamily: "monospace" }}>{c("enroll.connected.title")}</div>
                    <div className="flex flex-col gap-2">
                      <a href={c("enroll.cta.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-widest transition-all hover:opacity-90"
                        style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", textDecoration: "none", fontFamily: "monospace" }}>
                        {c("enroll.cta.label")} — {c("enroll.cta.note")}
                      </a>
                      <a href={c("enroll.linkedin.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-widest transition-all hover:opacity-90"
                        style={{ background: "rgba(10,102,194,0.1)", border: "1px solid rgba(10,102,194,0.3)", color: "#0a66c2", textDecoration: "none", fontFamily: "monospace" }}>
                        💼 Follow on LinkedIn · {c("enroll.linkedin.url").replace("https://","")}
                      </a>
                      <a href={c("enroll.twitter.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-widest transition-all hover:opacity-90"
                        style={{ background: "rgba(29,161,242,0.08)", border: "1px solid rgba(29,161,242,0.25)", color: "#1da1f2", textDecoration: "none", fontFamily: "monospace" }}>
                        🐦 Follow on Twitter/X · {c("enroll.twitter.url").replace("https://","")}
                      </a>
                      <a href={c("enroll.website.url")} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold tracking-widest transition-all hover:opacity-90"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)", textDecoration: "none", fontFamily: "monospace" }}>
                        🌐 Visit {c("enroll.website.url").replace("https://","")}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 px-8 py-5 flex items-center justify-between" style={{ borderTop: "1px solid rgba(239,68,68,0.2)" }}>
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "monospace" }}>
                {c("disclaimer.footer.version")}
              </div>
              <div className="flex gap-3">
                {activeTab === "howto" ? (
                  <button
                    onClick={() => setActiveTab("disclaimer")}
                    className="px-6 py-2.5 rounded-lg text-sm font-bold tracking-widest transition-all"
                    style={{ fontFamily: "monospace", background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.4)", color: "#06b6d4" }}
                  >
                    {c("disclaimer.btn.readDisclaimer")}
                  </button>
                ) : activeTab === "contribute" || activeTab === "enroll" ? (
                  <button
                    onClick={() => setActiveTab("howto")}
                    className="px-6 py-2.5 rounded-lg text-sm font-bold tracking-widest transition-all"
                    style={{ fontFamily: "monospace", background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.3)", color: "#06b6d4" }}
                  >
                    {c("disclaimer.btn.backToHowTo")}
                  </button>
                ) : (
                  <button
                    onClick={handleAccept}
                    disabled={!allChecked}
                    className="px-6 py-2.5 rounded-lg text-sm font-bold tracking-widest transition-all"
                    style={{
                      fontFamily: "monospace",
                      background: allChecked ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.05)",
                      border: allChecked ? "1px solid rgba(239,68,68,0.6)" : "1px solid rgba(255,255,255,0.1)",
                      color: allChecked ? "#ef4444" : "rgba(255,255,255,0.25)",
                      cursor: allChecked ? "pointer" : "not-allowed",
                      boxShadow: allChecked ? "0 0 20px rgba(239,68,68,0.2)" : "none",
                    }}
                  >
                    {allChecked ? c("disclaimer.btn.accept") : c("disclaimer.btn.notReady")}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Responsible Use Reminder ── */}
      {reminderOpen && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
        >
          <div
            className="w-full max-w-md mx-4 rounded-2xl p-8"
            style={{
              background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a2e 100%)",
              border: "1px solid rgba(245,158,11,0.4)",
              boxShadow: "0 0 40px rgba(245,158,11,0.15)",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#f59e0b" strokeWidth="1.5"/>
                  <path d="M12 7v5l3 3" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold tracking-widest" style={{ color: "#f59e0b", fontFamily: "'Orbitron', monospace" }}>
                  {c("reminder.title")}
                </div>
                <div className="text-xs" style={{ color: "rgba(245,158,11,0.6)", fontFamily: "monospace" }}>
                  {reminderInterval === 15 * 60 * 1000 ? "15" : reminderInterval === 60 * 60 * 1000 ? "60" : "30"}-MINUTE CHECK-IN
                </div>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.8)" }}>
              {c("reminder.body")}
            </p>

            <div className="space-y-2 mb-6">
              {parseArr<string>(c("reminder.questions")).map((q, i) => (
                <div key={i} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                  <span style={{ color: "#f59e0b", flexShrink: 0 }}>?</span>
                  {q}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReminderAck}
                className="flex-1 py-2.5 rounded-lg text-sm font-bold tracking-widest transition-all"
                style={{ fontFamily: "monospace", background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", color: "#f59e0b" }}
              >
                {c("reminder.btn.confirm")}
              </button>
              <button
                onClick={() => { setReminderOpen(false); setOpen(true); setActiveTab("disclaimer"); }}
                className="px-4 py-2.5 rounded-lg text-xs transition-all"
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
              >
                {c("reminder.btn.review")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Shield Icon ── */}
      {!open && visible("disclaimer.visible") && (
        <button
          onClick={openDisclaimer}
          title={c("disclaimer.button.tooltip")}
          className="fixed bottom-6 right-6 z-[9990] w-11 h-11 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{
            background: "rgba(10,15,30,0.9)",
            border: "1px solid rgba(239,68,68,0.4)",
            boxShadow: "0 0 20px rgba(239,68,68,0.2)",
            backdropFilter: "blur(8px)",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2z" fill="rgba(239,68,68,0.2)" stroke="#ef4444" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      )}
      <WaitingListModal open={waitingListOpen} onClose={() => setWaitingListOpen(false)} />
    </>
  );
}

// Helper sub-components
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-bold tracking-widest mb-2" style={{ color: "#ef4444", fontFamily: "monospace" }}>
        {title}
      </h3>
      <div className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
        {children}
      </div>
    </div>
  );
}

function HowToSection({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
      <h3 className="text-sm font-bold tracking-wider mb-2 flex items-center gap-2" style={{ color: "#06b6d4", fontFamily: "monospace" }}>
        <span>{icon}</span>
        {title}
      </h3>
      <div className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
        {children}
      </div>
    </div>
  );
}

export default DisclaimerModal;
