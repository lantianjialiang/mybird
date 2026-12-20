# PRD：北方观鸟指南（静态网站）

| 项目 | 内容 |
|---|---|
| 项目代号 | `north-birding-guide` |
| 文档版本 | v1.0 |
| 日期 | 2026-12-19 |
| 站点语言 | 简体中文（zh-CN） |
| 主要读者 | AI 编码代理（Claude Code / Cursor / Codex 等）；次要读者：人类审阅者 |
| 产品一句话 | 面向中国北方观鸟新手的免费图鉴与入门指南，优先收录华北、东北、西北常见鸟种，帮助读者“认得出、找得到、看得对”。 |

---

## 0. 给 AI 执行者的使用说明（必读）

### 0.1 关键词约定
- **MUST / 必须**：不满足即视为未完成。
- **SHOULD / 应该**：除非有明确理由并记录，否则要做。
- **MAY / 可以**：可选。

### 0.2 执行方式
1. 严格按第 15 章里程碑 **M0 → M7** 顺序执行；每个任务有 ID（如 `T-M2-03`），完成后在本文件对应复选框打勾，或在 `docs/PROGRESS.md` 记录。
2. 每个里程碑结束时运行第 16 章的质量门禁命令，**全部通过才能进入下一里程碑**。
3. 遇到本文档未覆盖或有歧义之处：选择**最保守、最简单**的方案，并把决定写入 `docs/DECISIONS.md`（格式：日期 / 问题 / 决定 / 理由）。
4. 不要擅自扩大范围（见第 3 章“非目标”）。

### 0.3 红线规则（违反即不合格）
| 编号 | 规则 |
|---|---|
| R1 | **不得编造事实**：鸟类的学名、居留型、保护级别、数量、分布、地点信息、开放时间、门票等，凡不能确信的，必须设 `verified: false` 并追加到 `docs/TODO-VERIFY.md`（格式：文件路径 / 字段 / 疑点 / 建议核对来源）。 |
| R2 | **不得编造图片或音频链接**。图片只允许来自：(a) 仓库内由人类提供的文件；(b) Wikimedia Commons 上许可为 CC0 / 公有领域 / CC BY / CC BY-SA 的作品，且必须记录作者、许可、来源页。无合规图片时使用统一占位图（SVG）。 |
| R3 | **不得使用外部 CDN、Google Fonts、第三方脚本**（国内访问稳定性与隐私）。所有字体用系统字体栈，所有依赖随构建打包。 |
| R4 | **文字内容必须原创撰写**，不得复制图鉴、百科、博客的原文。可在 `sources` 中列出参考来源。 |
| R5 | **保护敏感位置**：国家重点保护鸟类的繁殖地、巢位、夜栖地不得写到具体到点位的程度，只写到保护区/公园级别。 |
| R6 | **无追踪**：默认不接入任何统计、Cookie、第三方嵌入。 |

### 0.4 事实核对优先来源（供人类审阅及 AI 标注 `sources`）
- 分类与名录：郑光美《中国鸟类分类与分布名录》（第四版）；IOC World Bird List（学名以最新版为参照，名称有差异时在 `taxonomyNote` 中说明）。
- 保护级别：国家林业和草原局、农业农村部公布的《国家重点保护野生动物名录》（2021 年调整版）。
- 分布与季节：中国观鸟记录中心（birdreport.cn）、eBird、各地鸟类志。
- 声音：xeno-canto（仅提供外链，不嵌入、不下载）。

---

## 1. 背景与目标

### 1.1 背景
中国北方（华北、东北、西北）四季分明，冬季寒冷，鸟类的季节性变化极为明显：同一公园里，夏天看到的与冬天看到的几乎是两批鸟。现有中文观鸟资料多偏南方物种或偏专业图鉴，对北方新手而言“这个季节、这个地方能看到什么”缺乏一站式、易读、可筛选的入口。

### 1.2 产品目标
1. 让新手在 **5 分钟内** 找到“这个月我身边能看到的鸟”。
2. 提供**可筛选**的北方常见鸟种图鉴（至少 30 种完整条目，目标 60 种）。
3. 提供**入门指南**（装备、方法、礼仪、记录、安全）。
4. 提供**观鸟地点**与**季节日历**，把“鸟、时间、地点”串起来。
5. 提供**客户端识别助手**：按体型、颜色、生境、月份缩小候选范围。
6. 纯静态、免费、无需登录、快速、可离线阅读（P2）。

### 1.3 非目标（本期不做）
- 不做用户注册、评论、UGC、论坛。
- 不做鸟声识别、图像识别、AI 问答。
- 不做后端、数据库、支付、广告。
- 不做地图瓦片/在线地图嵌入（不使用外部地图服务）。
- 不做南方、青藏高原的系统性覆盖（结构上可扩展，内容上不做）。
- 不做多语言（只预留结构）。

---

## 2. 用户画像与场景

| 画像 | 描述 | 核心诉求 |
|---|---|---|
| **小林 · 城市新手** | 28 岁，北京上班族，周末想去公园看鸟，没有望远镜 | 不知道从哪开始；想知道公园里常见的是什么鸟 |
| **老陈 · 亲子家长** | 38 岁，带 8 岁孩子，想做自然教育 | 易懂、有趣、有安全与礼仪提示 |
| **阿杰 · 进阶爱好者** | 25 岁，已有双筒望远镜，计划去北戴河/老铁山看迁徙 | 找地点、找时间、区分相似种 |

**典型场景**
- S1：12 月在北京公园看到一只“橙红肚子的小鸟”，想知道是什么 → 识别助手 / 图鉴筛选。
- S2：计划 4 月去东北看鹤 → 观鸟地点 + 季节日历。
- S3：第一次买望远镜 → 入门指南·装备篇。
- S4：想知道观鸟时能不能放鸟声引鸟 → 礼仪与伦理篇。

---

## 3. 范围

### 3.1 范围内（In Scope）
首页、入门指南（8 篇）、鸟种图鉴（列表 + 筛选 + 详情）、观鸟地点（列表 + 详情）、季节日历（总览 + 12 个月页）、识别助手、术语表、关于与数据来源、图片署名汇总页、全站搜索、深浅色主题、SEO 基础、CI 构建部署。

### 3.2 地理范围定义
“中国北方”在本站定义为：**北京、天津、河北、山西、内蒙古、辽宁、吉林、黑龙江、山东、陕西、宁夏、甘肃、新疆**。内容基线以**京津冀**为主，鸟种条目需在 `regions` 字段标注其它主要分布省份。

---

## 4. 成功指标

### 4.1 内容指标（M7 验收）
- 完整发布鸟种条目 ≥ **30**（全部 P0），其余 P1 至少 **20** 条完整（目标 60 条）。
- 每个已发布条目：`idFeatures` 3–6 条、至少 1 个 `lookalikes`（若确有易混种）、有 `sources`。
- 观鸟地点 ≥ **15** 个完整条目；入门指南 8 篇全部完成。
- 所有 `verified: false` 项目已列入 `docs/TODO-VERIFY.md`。

### 4.2 技术指标
- Lighthouse（移动端、Slow 4G 模拟）：Performance ≥ 90、Accessibility ≥ 95、Best Practices ≥ 95、SEO ≥ 95。
- 内部链接 0 死链；`astro check` 0 错误；内容校验脚本 0 错误。
- 首屏 JS ≤ 50 KB（gzip，识别助手与图鉴筛选页除外，该两页 ≤ 100 KB）。

---

## 5. 技术选型与约束

| 项 | 选择 | 说明 |
|---|---|---|
| 框架 | **Astro**（最新稳定主版本，≥ 5）静态输出（`output: 'static'`） | 内容集合 + 零默认 JS；API 与本文示例有差异时以官方文档为准，语义不变 |
| 语言 | TypeScript（`strict: true`） | |
| 包管理 | pnpm | |
| Node | 20 LTS 或更高 | `.nvmrc` 固定 |
| 样式 | 原生 CSS + CSS 变量（设计 token）；不引入 Tailwind/UI 库 | 减少依赖 |
| 交互 | 原生 TS 小脚本（Astro `<script>`），不使用 React/Vue | 包体小 |
| 内容 | Astro Content Collections + Zod 校验；鸟种/指南为 Markdown，地点/术语为 JSON/YAML | |
| 搜索 | **Pagefind**（构建后生成索引，资源自托管） | 需验证中文检索效果，不佳时改用 `pagefind_extended` |
| 图片 | `astro:assets`（sharp）生成 AVIF/WebP + 响应式 `srcset` | |
| 代码质量 | ESLint + Prettier + `astro check` | |
| 测试 | Vitest（识别算法与校验函数）；Playwright（冒烟 + 无障碍 axe）；`lychee` 或自写脚本检查死链 | |
| 部署 | GitHub Pages（GitHub Actions）；产物同样可部署到 Cloudflare Pages / 任意静态托管 | `site`、`base` 通过环境变量配置 |

**硬约束**：产物为纯静态文件；无服务端运行时；无外部网络请求（构建期拉取 Wikimedia 图片的脚本除外，且结果须入库）。

---

## 6. 信息架构与 URL

| 路由 | 页面 | 生成方式 |
|---|---|---|
| `/` | 首页 | 静态 |
| `/start/` | 入门指南索引 | 静态 |
| `/start/[slug]/` | 指南文章 | 内容集合 `guides` |
| `/birds/` | 鸟种图鉴（列表 + 筛选） | 静态 + 客户端筛选 |
| `/birds/[slug]/` | 鸟种详情 | 内容集合 `birds` |
| `/sites/` | 观鸟地点列表 | 静态 |
| `/sites/[slug]/` | 地点详情 | 内容集合 `sites` |
| `/seasons/` | 季节日历总览 | 静态（由 birds 数据派生） |
| `/seasons/[month]/` | 1–12 月页（`month` = `1`…`12`） | 静态 |
| `/identify/` | 识别助手 | 静态 + 客户端 |
| `/glossary/` | 术语表 | 内容集合 `glossary` |
| `/about/` | 关于、数据来源、免责声明、更新日志 | 静态 |
| `/credits/` | 图片与资料署名汇总 | 构建期从 birds/sites 聚合 |
| `/birds-index.json` | 图鉴检索用精简索引 | 构建期静态端点 |
| `/404` | 404 | 静态 |
| `/sitemap-index.xml`、`/robots.txt` | SEO | 构建生成 |

**全局导航**：首页 / 入门 / 图鉴 / 地点 / 季节 / 识别助手 / 搜索图标 / 主题切换。
**页脚**：关于、署名、观鸟礼仪简版、版权说明、仓库链接（占位）。

---

## 7. 数据模型（必须实现，并用 Zod 校验）

### 7.1 枚举定义

```ts
// src/content/enums.ts
export const STATUS = ['R', 'S', 'W', 'P'] as const;
// R 留鸟 / S 夏候鸟 / W 冬候鸟 / P 旅鸟（迁徙过境）

export const SIZE = ['xs', 's', 'm', 'l', 'xl'] as const;
// xs ≤11cm（如戴菊） / s 12–17cm（如麻雀） / m 18–30cm（如乌鸫、斑鸠）
// l 31–60cm（如喜鹊、绿头鸭） / xl >60cm（如苍鹭、鹤、天鹅）

export const COLORS = ['黑','白','灰','褐','棕栗','黄','橙','红','蓝','绿'] as const;

export const HABITATS = [
  '城市公园','居民区','农田','林地','山地森林','灌丛',
  '湿地','湖泊水库','河流溪流','滩涂海岸','草原','岩石山坡',
] as const;

export const REGIONS = [
  '北京','天津','河北','山西','内蒙古','辽宁','吉林','黑龙江',
  '山东','陕西','宁夏','甘肃','新疆',
] as const;
```

### 7.2 `birds` 集合 Schema（`src/content.config.ts`）

```ts
import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { STATUS, SIZE, COLORS, HABITATS, REGIONS } from './content/enums';

const month = z.number().int().min(1).max(12);

const birds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/birds' }),
  schema: ({ image }) => z.object({
    nameZh: z.string(),
    nameEn: z.string(),
    nameSci: z.string().regex(/^[A-Z][a-z]+( [a-z]+){1,2}$/),
    taxonomyNote: z.string().optional(),        // 如“旧称大山雀；学名随 IOC”
    aliases: z.array(z.string()).default([]),
    familyZh: z.string(),
    familyLatin: z.string().regex(/^[A-Z][a-z]+idae$/),

    status: z.array(z.enum(STATUS)).min(1),
    statusNote: z.string().optional(),          // 如“山区夏候，平原多见于迁徙季”
    sizeClass: z.enum(SIZE),
    lengthCm: z.tuple([z.number(), z.number()]).optional(),
    sizeRef: z.string(),                        // 如“比麻雀大一圈，与乌鸫相当”
    colors: z.array(z.enum(COLORS)).min(1).max(3),
    habitats: z.array(z.enum(HABITATS)).min(1),
    regions: z.array(z.enum(REGIONS)).min(1),
    monthsPresent: z.array(month).min(1),       // 北方基线下可见月份
    bestMonths: z.array(month).default([]),

    protection: z.enum(['none','national-1','national-2']).default('none'),
    difficulty: z.number().int().min(1).max(3), // 1 容易 2 中等 3 较难
    beginnerFriendly: z.boolean().default(false),
    priority: z.enum(['P0','P1','P2']),

    summary: z.string().max(80),                // 一句话卡片文案
    idFeatures: z.array(z.string()).min(3).max(6),
    lookalikes: z.array(z.object({ slug: z.string(), diff: z.string() })).default([]),
    voice: z.object({
      text: z.string(),                         // 文字描述叫声，不得逐字抄录他人拟声描述
      xenoCantoUrl: z.string().url().optional(),
    }).optional(),
    siteSlugs: z.array(z.string()).default([]), // 关联 sites 的 slug

    images: z.array(z.object({
      src: image(),
      alt: z.string().min(8),
      caption: z.string().optional(),
      credit: z.string(),                       // 作者
      license: z.enum(['CC0','PD','CC-BY','CC-BY-SA','OWN']),
      sourceUrl: z.string().url().optional(),
    })).default([]),

    sources: z.array(z.object({ title: z.string(), url: z.string().url().optional() })).default([]),
    verified: z.boolean().default(false),
    draft: z.boolean().default(false),
    updatedAt: z.coerce.date(),
  }),
});
```

**Markdown 正文固定小节**（顺序固定，标题必须一致，便于生成目录与搜索摘要）：
`## 一眼认出` → `## 识别要点` → `## 容易混淆` → `## 行为与叫声` → `## 在哪里、什么时候看` → `## 观察小贴士`
正文长度 300–600 汉字（不含标题）。

### 7.3 `sites` 集合 Schema（`src/content/sites/*.json`）

```ts
const sites = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sites' }),
  schema: z.object({
    nameZh: z.string(),
    province: z.enum(REGIONS),
    city: z.string(),
    type: z.enum(['城市公园','湿地','山地森林','海滨','湖泊水库','草原','自然保护区']),
    bestMonths: z.array(month).min(1),
    highlights: z.string().max(120),
    targetSpecies: z.array(z.string()).default([]),   // birds slug，须存在
    beginnerFriendly: z.boolean().default(false),
    access: z.enum(['免费','收费','需预约/许可','视景区规定']).default('视景区规定'),
    description: z.string(),                          // 100–250 字，原创
    tips: z.array(z.string()).max(5).default([]),
    ethicsNote: z.string().optional(),
    officialUrl: z.string().url().optional(),
    sources: z.array(z.object({ title: z.string(), url: z.string().url().optional() })).default([]),
    verified: z.boolean().default(false),
    draft: z.boolean().default(false),
    updatedAt: z.coerce.date(),
  }),
});
```
> 本期**不存经纬度**（避免错误坐标与敏感位置风险）。页面提供“在地图 App 中搜索：{地点名}”的纯文字提示。

### 7.4 `guides` 集合（Markdown）
frontmatter：`title`、`description`（≤ 80 字）、`order`（数字）、`readingMinutes`、`updatedAt`、`draft`。

### 7.5 `glossary` 集合（`src/content/glossary/terms.json`）
数组项：`term`、`pinyin?`、`definition`（≤ 100 字）、`related?`（term 列表）、`illustration?`（可选图）。

### 7.6 派生数据（构建期计算）
- `birdsIndex`：供 `/birds-index.json`，字段仅含筛选与卡片所需（slug、nameZh、nameSci、status、sizeClass、colors、habitats、regions、monthsPresent、summary、difficulty、priority、beginnerFriendly、thumb、protection）。
- `birdsByMonth[1..12]`：`monthsPresent` 包含该月的鸟种，按 `priority`、`difficulty` 排序。
- `familyIndex`：按科分组，用于详情页“同科鸟类”。

---

## 8. 页面需求详述

> 每页必须包含：`<title>`、`meta description`、`canonical`、OG 标签、面包屑（首页除外）、语义化地标（`header/nav/main/footer`）。

### 8.1 首页 `/`
**目的**：3 秒内说明站点价值，并给出三条路径（入门 / 图鉴 / 本月可见）。
**区块**（自上而下）：
1. **Hero**：标题“北方观鸟指南”，副标题（≤ 30 字，如“从家门口的公园开始，认识华北、东北常见的鸟”），主按钮“开始观鸟”→ `/start/`，次按钮“浏览图鉴”→ `/birds/`。
2. **本月可见**：显示当前月份的 8 张 `BirdCard`（取自 `birdsByMonth`，优先 P0 且 `beginnerFriendly`）。由客户端脚本按用户本地月份替换；**无 JS 时**显示“按月份浏览”12 个月链接（`/seasons/[month]/`）。
3. **新手首选 10 种**：`beginnerFriendly && priority==='P0'` 前 10 种。
4. **按生境找鸟**：6 个入口卡（城市公园、湿地、湖泊水库、山地森林、农田、草原），链接到 `/birds/?habitat=...`。
5. **观鸟地点精选**：3–4 个 `SiteCard`。
6. **观鸟三原则**（礼仪简版）：保持距离 / 不干扰繁殖 / 不播放录音引鸟。链接到礼仪文章。
**验收**：Lighthouse 达标；无 JS 时所有区块链接可用；窄屏（360px）无横向滚动。

### 8.2 入门指南 `/start/` 与文章页
**文章清单（必须全部完成，`order` 如下）**：
| order | slug | 标题 | 要点（原创撰写，勿抄） |
|---|---|---|---|
| 1 | `first-time` | 第一次观鸟：5 步上手 | 选地点、选时间、带什么、怎么看、怎么记 |
| 2 | `gear` | 装备选择 | 双筒望远镜（倍率与口径的含义，如 8×42、10×42 的取舍）、图鉴/App、笔记本、北方冬季保暖防风 |
| 3 | `finding-birds` | 如何找到鸟 | 清晨与傍晚、林缘与水边、听声音、安静慢走、不追逐 |
| 4 | `identification` | 如何识别一只鸟 | 先看大小与形态，再看色彩与斑纹，再看行为与生境，最后看季节与地点；配图示例 |
| 5 | `bird-sounds` | 听声辨鸟入门 | 叫声与鸣唱区别，清晨合唱，如何从常见种开始记 |
| 6 | `ethics` | 观鸟礼仪与伦理 | 保持距离、不干扰繁殖与觅食、不用录音回放引诱、不投喂野生鸟、拍摄不使用闪光灯、不泄露稀有鸟巢位、遵守保护区规定、尊重野生动物保护法律法规 |
| 7 | `recording` | 记录与分享 | 记录项（时间/地点/数量/行为）、清单式记录、公共记录平台概述、位置隐私注意 |
| 8 | `safety-north` | 北方野外安全 | 冬季低温与冰面、山地天气与迷路、夏季蚊虫与蜱、保护区与私人土地、同行与告知 |
**文章页组件**：目录（TOC，h2/h3）、阅读时长、上一篇/下一篇、相关鸟种（可选）。

### 8.3 鸟种图鉴 `/birds/`
**功能**：
- 卡片网格（桌面 4 列 / 平板 3 / 手机 2），每张卡：缩略图（或占位）、中文名、学名（斜体）、居留型徽章、`summary`、`MonthBar`（12 格迷你月历）。
- **筛选面板**（桌面左侧栏 / 手机底部抽屉）：
  - 居留型（多选：留鸟/夏候鸟/冬候鸟/旅鸟）
  - 体型（多选：xs–xl，附参照物说明）
  - 主色（多选，色块 + 文字）
  - 生境（多选）
  - 月份（单选：全年 / 1–12 月）
  - 地区（多选）
  - 仅看新手友好（开关）
  - 搜索框（中文名、别名、学名、拼音首字母可选）
- 排序：推荐（P0 → P1，再按难度升序）/ 笔画或拼音 / 最近更新。
- 筛选状态**同步到 URL 查询参数**（如 `?status=W&habitat=湿地&month=12`），可分享；刷新后恢复。
- 显示结果数；无结果时显示空状态与“清除筛选”按钮。
- **无 JS 降级**：服务器端渲染完整列表，筛选面板隐藏。
**数据来源**：构建期内联精简索引或读取 `/birds-index.json`。
**验收**：60 条数据下筛选响应 < 100 ms；键盘可操作全部筛选项；`aria-live="polite"` 播报结果数。

### 8.4 鸟种详情 `/birds/[slug]/`
**布局（自上而下）**：
1. 面包屑（图鉴 / 科 / 种）。
2. 头部：中文名（H1）、英文名、学名（斜体）、别名、徽章（居留型、保护级别、新手友好、难度）。
3. 主图（`ImageWithCredit`，带 `alt` 与署名）；多图时为缩略图条。
4. **速览卡**：体长与 `sizeRef`、主色、生境、地区。
5. **`MonthBar`**：12 个月可见度条；`bestMonths` 高亮；图例与文字说明（不得只靠颜色）。
6. 正文六小节（见 7.2）。
7. **易混淆对比**：并排显示 `lookalikes` 的缩略图 + `diff` 一句话。
8. **叫声**：文字描述 + xeno-canto 外链（`rel="noopener noreferrer" target="_blank"`，标注“外部网站”）。
9. **在哪里看**：关联 `siteSlugs` 的 `SiteCard`。
10. **同科鸟类**（最多 4 个）。
11. 来源与核对状态：`verified === false` 时显示提示条“本条目内容尚在核对中”。
12. 最近更新日期；上一种 / 下一种（按图鉴顺序）。
**结构化数据**：JSON-LD（`Article` 或 `WebPage` + `about`），**不得**填写未经核实的字段。
**验收**：缺少图片时显示占位图而非破图；所有 `lookalikes.slug` 与 `siteSlugs` 指向真实存在的条目（由校验脚本保证）。

### 8.5 观鸟地点 `/sites/` 与详情
- 列表：按省份分组 + 类型筛选 + “新手友好”开关；卡片含名称、省市、类型、最佳月份（`MonthBar`）、亮点。
- 详情：简介、最佳月份、重点鸟种（链接到图鉴）、入场方式（`access`）、小贴士、伦理提示、官方链接、“在地图 App 中搜索：名称”文字提示。
- 所有地点页顶部固定提示：**“出行前请以景区/保护区官方公告为准（开放时间、门票、预约、禁入区域可能变化）。”**

### 8.6 季节日历 `/seasons/` 与 `/seasons/[month]/`
- 总览：12 个月网格 + 四季说明（原创、概括北方季节特点：冬候鸟越冬、春迁、繁殖、秋迁），每月一个“本月亮点”短语（可以由 AI 根据数据生成，需 `verified:false` 标注）。
- 月页：该月“可见鸟种”按生境分组；“本月特别推荐的地点”（`sites.bestMonths` 含该月）；上一月/下一月导航。
- 数据完全由 `monthsPresent` 派生，**不手写重复内容**。

### 8.7 识别助手 `/identify/`
**输入**（皆可选）：体型（xs–xl，附参照物）、主色（最多 2）、生境、月份（默认当前月，可改）、地区。
**输出**：Top 12 候选卡 + “匹配理由”标签 + “查看易混淆种”。
**评分算法（必须实现并单测）**：
```
score = 0
if size 选中:   exact +3 ; 相邻档 +1 ; 其他 -2
for c in 选中颜色: bird.colors 含 c → +2
if habitat 选中: 命中 +2
if month 选中:  monthsPresent 含 → +3 ; 不含 → -5
if region 选中: 命中 +1
tie-break: priority(P0<P1<P2) → difficulty 升序 → nameZh 拼音
score <= -3 的候选不显示
```
- 无任何选择时显示“请至少选择一个条件”。
- 底部固定免责声明：“识别助手仅用于缩小范围，请结合图鉴详情核对。”
- 无 JS 时显示说明与跳转图鉴链接。
**验收**：Vitest 覆盖上述规则；示例用例：选“冬季(12月) + 橙/红 + 城市公园”应包含北红尾鸲（以数据为准，若数据中该鸟 `monthsPresent` 含 12 月）。

### 8.8 术语表 `/glossary/`
- 按拼音首字母分组 + 页内搜索；至少 30 个词条（种子见第 14.5 节）。
- 详情页内遇到术语时，可用 `<abbr title>` 或链接到锚点（MAY）。

### 8.9 关于 `/about/` 与署名 `/credits/`
- 关于：项目目的、内容原则、分类依据说明（名录与学名可能随版本更新）、免责声明、反馈方式（占位：仓库 Issues）、更新日志（Markdown 列表）。
- 署名：构建时聚合所有 `images` 的作者/许可/来源页，按条目分组；另列“参考资料”汇总。

### 8.10 全局搜索
- 头部搜索图标打开搜索层（`<dialog>`）；使用 Pagefind UI（自托管）。
- 索引范围：`/birds/*`、`/sites/*`、`/start/*`、`/glossary/`。其它页面 `data-pagefind-ignore`。
- 需验证：搜索“北红尾鸲”“红尾”“湿地”“望远镜”均有结果。

### 8.11 404
- 友好提示 + 搜索 + 返回首页/图鉴。

---

## 9. 组件清单

| 组件 | Props（要点） | 说明 |
|---|---|---|
| `BaseLayout` | title, description, canonical, ogImage? | 全站框架、主题初始化脚本（防闪烁，内联极小脚本） |
| `Header` / `Footer` / `Breadcrumb` | | 语义化导航 |
| `ThemeToggle` | | 浅色/深色/跟随系统；偏好存 `localStorage`，读写均 `try/catch` |
| `BirdCard` | bird, showMonthBar? | 卡片整体为链接，焦点样式清晰 |
| `StatusBadge` | status | **文字 + 图标 + 颜色**三重表示，不仅靠颜色 |
| `MonthBar` | present[], best[] | 12 格，`role="img"` + 文字 `aria-label`（如“可见月份：10 月至次年 3 月”） |
| `SizeScale` | sizeClass, sizeRef | 体型示意（SVG）+ 参照物文字 |
| `ColorChips` | selected | 色块按钮，必须带文字标签 |
| `FilterPanel` | facets | 管理 URL 同步与键盘交互 |
| `ImageWithCredit` | image, loading | 固定宽高防抖动，`<figcaption>` 署名 |
| `SiteCard` | site | |
| `Callout` | type: tip/warn/info | 指南内提示块 |
| `Toc` | headings | |
| `SearchDialog` | | Pagefind UI 封装 |
| `Placeholder` | | 统一占位 SVG（鸟形剪影），无外部依赖 |

---

## 10. 设计规范

### 10.1 风格
“**田野笔记**”：温暖纸张底色、墨色文字、林绿与湿地蓝为强调色；留白充足、圆角适度（8–12px）、轻量插画线条风；避免过度拟物与装饰。

### 10.2 Design Tokens（`src/styles/tokens.css`）

```css
:root {
  --bg: #f6f1e7;          /* 纸 */
  --surface: #fffdf8;
  --ink: #1f2a24;         /* 墨 */
  --ink-muted: #5b665e;
  --line: #ddd5c4;
  --brand: #2f5d46;       /* 林绿 */
  --brand-ink: #ffffff;
  --water: #2d6a8a;       /* 湿地蓝 */
  --ochre: #a85a28;       /* 赭 */
  --focus: #1b6ef3;
  --radius: 10px;
  --space-1: .25rem; --space-2: .5rem; --space-3: 1rem;
  --space-4: 1.5rem; --space-5: 2.5rem; --space-6: 4rem;
  --font-sans: "PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,-apple-system,sans-serif;
  --font-serif: "Songti SC","Noto Serif CJK SC","Source Han Serif SC",serif;
  --font-mono: ui-monospace,SFMono-Regular,Menlo,monospace;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg:#121b17; --surface:#18241f; --ink:#e9efe9; --ink-muted:#a7b3aa;
    --line:#2b3a33; --brand:#7cc29b; --brand-ink:#0d1712; --water:#7dbad6; --ochre:#e0a073;
  }
}
:root[data-theme="dark"] { /* 与上面深色值一致 */ }
```
> 以上色值为起点；**实现后必须用对比度检查**：正文 ≥ 4.5:1，大字与 UI 组件 ≥ 3:1，不达标则微调并记录。

### 10.3 排版与间距
- 正文 17–18px（`clamp`）、行高 1.8；正文最大宽度 `68ch`（中文约 36–40 字/行）。
- 标题使用 `--font-serif`，其余 `--font-sans`；学名用斜体。
- 断点：`≤480` / `≤768` / `≤1100` / `>1100`。

### 10.4 状态徽章
| 码 | 文本 | 色（示例，仍须文字+图标） |
|---|---|---|
| R | 留鸟 | 绿 |
| S | 夏候鸟 | 橙 |
| W | 冬候鸟 | 蓝 |
| P | 旅鸟 | 紫 |
保护级别徽章：`national-1` 显示“国家一级”，`national-2` 显示“国家二级”。

### 10.5 动效
- 仅使用轻微过渡（≤ 200ms）；`prefers-reduced-motion: reduce` 时关闭。

---

## 11. 无障碍（WCAG 2.1 AA）
- 所有交互元素可键盘操作，焦点样式可见（`outline` ≥ 2px）。
- 所有图片有有意义的 `alt`；装饰图 `alt=""`。
- 筛选结果数 `aria-live`；对话框（搜索、移动筛选抽屉）使用 `<dialog>` 或等价焦点管理（打开聚焦、关闭还原、`Esc` 关闭）。
- 表格有表头；颜色不作为唯一信息载体。
- 提供“跳到主要内容”链接。
- Playwright + axe 自动检测：首页、图鉴、详情、地点、识别助手、指南页 **0 个严重/重要违规**。

## 12. 性能、SEO、隐私、兼容

**性能**：图片 `loading="lazy"`（首屏主图除外）、固定宽高；单图 ≤ 200 KB（AVIF/WebP）；不使用阻塞渲染的第三方资源；关键 CSS 内联由 Astro 默认处理；字体仅系统字体。
**SEO**：每页唯一 title/description；`sitemap`（`@astrojs/sitemap`）；`robots.txt`；规范化 URL（统一结尾斜杠）；OG 图（站点默认 1 张，SVG 转 PNG 放 `public/og.png`）。
**隐私**：无 Cookie、无统计；若未来要统计，仅允许自托管且需先更新本 PRD。
**兼容**：最近 2 个版本的 Chrome/Edge/Firefox/Safari，iOS Safari ≥ 15，微信内置浏览器可正常阅读。
**离线（P2，MAY）**：Service Worker 缓存已访问页面与 `birds-index.json`。

---

## 13. 内容写作规范

1. **读者**：初中以上文化的新手；先结论后细节；一句话一个信息点。
2. **命名**：中文名以名录为准；首次出现附学名（斜体）；别名放 `aliases`。
3. **度量**：体长用 cm，写区间；用 `sizeRef` 给生活化参照（“比麻雀大一圈”）。
4. **季节表述**：用“夏候鸟/冬候鸟/旅鸟/留鸟”；必须声明“居留型因地区而异”（页面统一提示）。
5. **避免绝对化**：不用“一定”“必然”“只有”，可写“多见于”“常见于”。
6. **不写**：传说、未经证实的民俗说法、药用/食用/饲养内容、具体巢位。
7. **叫声**：用文字描述节奏与音色（“短促的‘滴’声连续重复”），不得整段照搬他人拟声。
8. **图片 alt**：描述“谁、在哪、什么姿态/羽色”（如“枝头的雄性北红尾鸲，胸腹橙红，翅上有白斑”），≥ 8 字。
9. **标点**：中文全角标点；中英文之间不强制空格但全站一致（建议加空格，并写入 Prettier/lint 规则或 `docs/STYLE.md`）。
10. **所有新写内容默认 `verified: false`**，由人类审阅后改 `true`。

---

## 14. 种子内容

> **重要**：以下清单是**选题与范围**，其中居留型以**京津冀基线**为准，**各地会不同**；识别要点仅为一句话提示。AI 撰写正文时须补全 `lengthCm`、科名、月份、`lookalikes` 等，凡不能确信者按 R1 处理。学名因分类系统不同可能有异，以 `taxonomyNote` 说明。
> 居留型：R 留鸟 / S 夏候鸟 / W 冬候鸟 / P 旅鸟；保护级别仅列已知的国家级别，仍需核对。

### 14.1 P0 鸟种（M6 必须完整，共 32 种）

| # | slug | 中文名 | 学名 | 居留型 | 主要生境 | 一句话识别 | 保护 |
|---|---|---|---|---|---|---|---|
| 1 | `shu-ma-que` | 树麻雀 | *Passer montanus* | R | 居民区/农田/公园 | 头顶栗褐，白脸颊上有黑斑 | — |
| 2 | `xi-que` | 喜鹊 | *Pica serica* | R | 公园/居民区/农田 | 黑白相间，长尾带蓝绿金属光泽 | — |
| 3 | `hui-xi-que` | 灰喜鹊 | *Cyanopica cyanus* | R | 公园/林地 | 黑帽，翅尾灰蓝，尾长 | — |
| 4 | `yuan-dong-shan-que` | 远东山雀 | *Parus minor* | R | 公园/林地 | 黑头白颊，腹部中央黑色纵带（旧称大山雀） | — |
| 5 | `yin-hou-chang-wei-shan-que` | 银喉长尾山雀 | *Aegithalos glaucogularis* | R | 林地/灌丛 | 通体偏白，宽黑眉纹，长尾，成小群 | — |
| 6 | `zhu-jing-ban-jiu` | 珠颈斑鸠 | *Spilopelia chinensis* | R | 居民区/公园 | 颈侧黑底白点的“珍珠”斑 | — |
| 7 | `da-ban-zhuo-mu-niao` | 大斑啄木鸟 | *Dendrocopos major* | R | 林地/公园 | 黑白斑，下腹与臀红 | — |
| 8 | `bei-hong-wei-qu` | 北红尾鸲 | *Phoenicurus auroreus* | S/P（部分 W） | 公园/林缘 | 雄鸟腹尾橙红，翅有白斑，尾常抖动 | — |
| 9 | `dai-sheng` | 戴胜 | *Upupa epops* | S | 农田/公园 | 橙色羽冠，黑白条纹翅，嘴细长下弯 | — |
| 10 | `jia-yan` | 家燕 | *Hirundo rustica* | S | 居民区/农田/水面 | 深叉尾，喉部栗红 | — |
| 11 | `jin-yao-yan` | 金腰燕 | *Cecropis daurica* | S | 居民区/山地 | 腰部栗黄，腹有细纵纹 | — |
| 12 | `bei-jing-yu-yan` | 普通楼燕（北京雨燕） | *Apus apus* | S | 城区/古建筑上空 | 通体黑褐，镰刀形翅，高空盘旋鸣叫 | — |
| 13 | `hei-wei-la-zui-que` | 黑尾蜡嘴雀 | *Eophona migratoria* | S | 林地/公园 | 粗大黄嘴，雄鸟头黑，翅有白斑 | — |
| 14 | `tai-ping-niao` | 太平鸟 | *Bombycilla garrulus* | W | 林地/公园果树 | 头有羽冠，黑眼罩，尾端黄 | — |
| 15 | `hui-chou-niao` | 灰椋鸟 | *Spodiopsar cineraceus* | S/P | 农田/草地/城区 | 头黑，脸颊白，嘴橙红 | — |
| 16 | `wu-dong` | 乌鸫 | *Turdus mandarinus* | R | 公园/林地/居民区 | 雄鸟全黑，嘴与眼圈橙黄 | — |
| 17 | `ban-dong` | 斑鸫 | *Turdus eunomus* | W/P | 公园/农田 | 胸有黑褐斑，白眉纹明显 | — |
| 18 | `pu-tong-cui-niao` | 普通翠鸟 | *Alcedo atthis* | R/S | 溪流/湖泊 | 背部亮蓝，下体橙棕，贴水直飞 | — |
| 19 | `cang-lu` | 苍鹭 | *Ardea cinerea* | S/P | 湖泊/湿地 | 大型灰色涉禽，颈长，常静立水边 | — |
| 20 | `ye-lu` | 夜鹭 | *Nycticorax nycticorax* | S | 湖泊/湿地 | 黑头灰翅白腹，红眼，黄昏活跃 | — |
| 21 | `xiao-pi-ti` | 小䴙䴘 | *Tachybaptus ruficollis* | R/S | 湖泊/池塘 | 小而圆，善潜水 | — |
| 22 | `lv-tou-ya` | 绿头鸭 | *Anas platyrhynchos* | W/P | 湖泊/河流 | 雄鸟头绿，白颈环 | — |
| 23 | `ban-zui-ya` | 斑嘴鸭 | *Anas zonorhyncha* | S/P | 湖泊/湿地 | 黑嘴，嘴端黄 | — |
| 24 | `hei-shui-ji` | 黑水鸡 | *Gallinula chloropus* | S | 湿地/池塘 | 红色额甲，嘴端黄，尾下白 | — |
| 25 | `hong-zui-ou` | 红嘴鸥 | *Chroicocephalus ridibundus* | W/P | 湖泊/河流 | 冬羽头白，耳后黑点，嘴红 | — |
| 26 | `hong-sun` | 红隼 | *Falco tinnunculus* | R | 农田/城区/山地 | 空中悬停，雄鸟背砖红带黑点 | 国家二级 |
| 27 | `pu-tong-kuang` | 普通鵟 | *Buteo japonicus* | W/P | 农田/山地 | 中大型猛禽，翼下偏白，常盘旋 | 国家二级 |
| 28 | `bai-ji-ling` | 白鹡鸰 | *Motacilla alba* | S/P | 水边/广场/农田 | 黑白相间，长尾上下摆动 | — |
| 29 | `da-zui-wu-ya` | 大嘴乌鸦 | *Corvus macrorhynchos* | R | 城区/农田/山地 | 全黑，嘴粗厚，额头陡直 | — |
| 30 | `huan-jing-zhi` | 环颈雉 | *Phasianus colchicus* | R | 农田/灌丛 | 雄鸟红脸白颈环，尾长 | — |
| 31 | `huang-hou-wu` | 黄喉鹀 | *Emberiza elegans* | W/P | 灌丛/林缘 | 黄色眉纹与喉部，黑色冠羽 | — |
| 32 | `shan-ban-jiu` | 山斑鸠 | *Streptopelia orientalis* | R | 林地/农田 | 颈侧蓝灰与黑条纹，背羽鳞状 | — |

### 14.2 P1 鸟种（目标 ≥ 28 种，至少 20 种完整，其余 `draft: true`）

| slug | 中文名 | 学名 | 居留型 | 一句话识别 / 备注 | 保护 |
|---|---|---|---|---|---|
| `hui-ban-jiu` | 灰斑鸠 | *Streptopelia decaocto* | R | 颈后黑色半领环 | — |
| `hui-tou-lv-zhuo-mu-niao` | 灰头绿啄木鸟 | *Picus canus* | R | 绿背，灰头，雄鸟额红 | — |
| `bai-tou-bei` | 白头鹎 | *Pycnonotus sinensis* | R | 黑头，枕部白，近年北扩（注明区域差异） | — |
| `hong-zui-lan-que` | 红嘴蓝鹊 | *Urocissa erythroryncha* | R | 红嘴，黑头，蓝色长尾 | — |
| `san-dao-mei-cao-wu` | 三道眉草鹀 | *Emberiza cioides* | R | 头部黑白相间，栗色胸 | — |
| `jin-chi-que` | 金翅雀 | *Chloris sinica* | R | 翅上黄斑，嘴粗短 | — |
| `hei-zhen-huang-li` | 黑枕黄鹂 | *Oriolus chinensis* | S | 金黄色，黑色过眼纹至枕部 | — |
| `da-du-juan` | 大杜鹃 | *Cuculus canorus* | S | 灰色，腹部横斑 | — |
| `zong-wen-fu-xiao-xiao` | 纵纹腹小鸮 | *Athene noctua* | R | 小型猫头鹰，头扁，黄眼，白天可见 | 国家二级 |
| `hei-yuan` | 黑鸢 | *Milvus migrans* | R | 叉尾，棕褐 | 国家二级 |
| `que-ying` | 雀鹰 | *Accipiter nisus* | W/P | 短圆翼长尾，横斑 | 国家二级 |
| `feng-tou-pi-ti` | 凤头䴙䴘 | *Podiceps cristatus* | S | 繁殖羽有黑冠与栗色饰羽 | — |
| `yuan-yang` | 鸳鸯 | *Aix galericulata* | S/P | 雄鸟橙色“帆羽”与白眉 | 国家二级 |
| `chi-ma-ya` | 赤麻鸭 | *Tadorna ferruginea* | W/P | 全身橙黄褐，头色较浅 | — |
| `bai-gu-ding` | 白骨顶 | *Fulica atra* | S/P | 全黑，白色额甲 | — |
| `hui-he` | 灰鹤 | *Grus grus* | P/W | 灰色，头颈有白纵纹 | 国家二级 |
| `dan-ding-he` | 丹顶鹤 | *Grus japonensis* | S/P | 头顶红，颈翅白，次级飞羽黑；东北代表种（扎龙等） | 国家一级 |
| `da-tian-e` | 大天鹅 | *Cygnus cygnus* | W | 嘴基黄斑延伸较长；山东荣成等地越冬 | 国家二级 |
| `xiao-tian-e` | 小天鹅 | *Cygnus columbianus* | W/P | 嘴基黄斑较小 | 国家二级 |
| `he-ma-ji` | 褐马鸡 | *Crossoptilon mantchuricum* | R | 深褐，耳羽簇白色上翘；山西、河北等地山地（**不写具体点位**） | 国家一级 |
| `shi-ji` | 石鸡 | *Alectoris chukar* | R | 黑色过眼纹围喉成项圈，岩石山坡 | — |
| `pu-tong-xi` | 普通䴓 | *Sitta europaea* | R | 沿树干头朝下爬行，黑过眼纹 | — |
| `dai-ju` | 戴菊 | *Regulus regulus* | W/P | 极小，橙黄冠纹 | — |
| `huang-mei-liu-ying` | 黄眉柳莺 | *Phylloscopus inornatus* | P | 小，黄白长眉纹，两道翅斑 | — |
| `an-lv-xiu-yan-niao` | 暗绿绣眼鸟 | *Zosterops simplex* | S/P | 黄绿，白眼圈 | — |
| `yun-que` | 云雀 | *Alauda arvensis* | S/P | 草地，羽冠，高空鸣唱 | — |
| `hong-wei-shui-qu` | 红尾水鸲 | *Phoenicurus fuliginosus* | R | 雄鸟蓝黑，尾栗红，山涧溪流 | — |
| `hong-xie-lan-wei-qu` | 红胁蓝尾鸲 | *Tarsiger cyanurus* | P | 雄鸟蓝，胁橙 | — |
| `yan-que` | 燕雀 | *Fringilla montifringilla* | W/P | 橙色肩胸，白腰 | — |
| `xiao-wu` | 小鹀 | *Emberiza pusilla* | W/P | 栗色头顶，黑侧冠纹 | — |
| `da-wu-ya-hui` | 达乌里寒鸦 | *Coloeus dauuricus* | W/R | 小型，黑白，成群 | — |

### 14.3 观鸟地点种子（≥ 15 个完整，`verified:false`，勿写坐标、门票、开放时间）

| slug | 名称 | 省份 | 类型 | 最佳季节（待核） | 内容方向 |
|---|---|---|---|---|---|
| `olympic-forest-park` | 奥林匹克森林公园 | 北京 | 城市公园 | 全年，春秋迁徙季 | 新手友好，常见林鸟与迁徙小鸟 |
| `summer-palace` | 颐和园 | 北京 | 城市公园 | 春秋 | 水鸟与林鸟，注意景区规定 |
| `beijing-botanical-garden` | 北京植物园 | 北京 | 城市公园 | 全年 | 林鸟与迁徙鸟 |
| `nanhaizi-park` | 南海子公园 | 北京 | 湿地 | 秋冬 | 城市湿地水鸟 |
| `yeyahu` | 野鸭湖国家湿地公园 | 北京 | 湿地 | 春秋迁徙、冬季 | 水鸟迁徙，视野开阔 |
| `guanting-reservoir` | 官厅水库 | 北京/河北 | 湖泊水库 | 秋冬 | 大型水域水鸟 |
| `songshan` | 松山国家级自然保护区 | 北京 | 自然保护区 | 夏季 | 山地森林繁殖鸟，注意保护区规定 |
| `beidaihe` | 北戴河 | 河北 | 海滨 | 春秋迁徙季 | 迁徙观鸟热点（候鸟过境） |
| `hengshui-lake` | 衡水湖 | 河北 | 湿地 | 全年 | 湖泊湿地鸟类 |
| `saihanba` | 塞罕坝 | 河北 | 山地森林/草原 | 夏季 | 森林与草原交错带鸟类 |
| `baiyangdian` | 白洋淀 | 河北 | 湿地 | 春夏 | 苇荡水鸟 |
| `beidagang` | 北大港湿地 | 天津 | 湿地 | 春秋 | 迁徙水鸟 |
| `yellow-river-delta` | 黄河三角洲 | 山东 | 湿地 | 春秋 | 滨海湿地，迁徙与越冬水鸟 |
| `rongcheng-swan-lake` | 荣成天鹅湖 | 山东 | 湖泊/海湾 | 冬季 | 天鹅越冬 |
| `laotieshan` | 老铁山 | 辽宁 | 海滨/山地 | 秋季 | 猛禽等迁徙观察 |
| `zhalong` | 扎龙国家级自然保护区 | 黑龙江 | 自然保护区 | 春秋 | 鹤类繁殖与迁徙 |
| `momoge` | 莫莫格国家级自然保护区 | 吉林 | 自然保护区 | 春秋 | 湿地迁徙水鸟 |
| `pangquangou` | 庞泉沟国家级自然保护区 | 山西 | 自然保护区 | 夏季 | 山地森林，**不写褐马鸡具体点位** |
| `hulun-lake` | 呼伦湖 | 内蒙古 | 湖泊 | 春夏秋 | 草原湖泊水鸟 |

### 14.4 季节日历要点（供 `/seasons/` 撰写，需 `verified:false`）
| 月份 | 北方概况方向 |
|---|---|
| 12–2 月 | 冬候鸟越冬：公园林间的鸟群、冰缘水域的鸭类与天鹅、猛禽在农田活动；留鸟更易在落叶林中观察 |
| 3–4 月 | 早春迁徙开始，东北鹤类陆续返回，北京雨燕与燕类抵达（日期因年而异） |
| 5 月 | 华北春季迁徙高峰，林间小型迁徙鸟多 |
| 6–7 月 | 繁殖期，山地与水域繁殖鸟活跃；**强调不干扰育雏** |
| 8–9 月 | 秋季迁徙起步，滨海与水域鸟类增多 |
| 10 月 | 秋季迁徙高峰，猛禽与小型鸟类过境（海滨与山口为热点） |
| 11 月 | 冬候鸟抵达，天鹅等进入越冬地 |

### 14.5 术语表种子（≥ 30，释义由 AI 原创撰写）
留鸟、夏候鸟、冬候鸟、旅鸟、迷鸟、迁徙、繁殖羽、非繁殖羽、幼鸟、亚成鸟、眉纹、过眼纹、翼斑、翼上覆羽、飞羽、初级飞羽、次级飞羽、腰、尾上覆羽、尾下覆羽、嘴峰、跗跖、羽冠、领环、额甲、虹膜、喉、胸带、鸣唱、鸣叫（叫声）、集群、混群、盘旋、悬停、涉禽、游禽、猛禽、攀禽、鸣禽、科、亚种、IOC、望远镜倍率、物镜口径、视场。

### 14.6 参考示例条目（必须以此为格式模板）

`src/content/birds/xi-que.md`

```markdown
---
nameZh: 喜鹊
nameEn: Oriental Magpie
nameSci: Pica serica
taxonomyNote: 部分名录仍作 Pica pica（欧亚喜鹊）的东亚种群，学名以所采分类系统为准
aliases: [鹊, 客鹊]
familyZh: 鸦科
familyLatin: Corvidae
status: [R]
statusNote: 北方城乡广泛分布的留鸟
sizeClass: l
lengthCm: [40, 50]
sizeRef: 明显比鸽子长，尾巴约占体长一半
colors: [黑, 白, 蓝]
habitats: [城市公园, 居民区, 农田, 林地]
regions: [北京, 天津, 河北, 山西, 内蒙古, 辽宁, 吉林, 黑龙江, 山东, 陕西, 宁夏, 甘肃, 新疆]
monthsPresent: [1,2,3,4,5,6,7,8,9,10,11,12]
bestMonths: [1,2,3]
protection: none
difficulty: 1
beginnerFriendly: true
priority: P0
summary: 黑白分明、长尾带金属蓝绿光泽，北方最容易遇到的鸟之一
idFeatures:
  - 头、颈、胸黑色，腹部与肩部白色
  - 翅和长尾在阳光下泛蓝绿色金属光泽
  - 飞行时翅上白斑明显
  - 常在树梢或电线上落脚，叫声响亮
lookalikes:
  - slug: hui-xi-que
    diff: 灰喜鹊头顶黑帽、身体灰蓝，没有大片白色腹部
voice:
  text: 响亮而急促的连续“喳喳”声，常成串出现
siteSlugs: [olympic-forest-park]
images: []
sources:
  - title: 郑光美《中国鸟类分类与分布名录》（第四版）
verified: false
draft: false
updatedAt: 2026-12-19
---

## 一眼认出
……（原创撰写，30–60 字）

## 识别要点
……

## 容易混淆
……

## 行为与叫声
……

## 在哪里、什么时候看
……

## 观察小贴士
……
```
> 上述示例中的数字与描述同样属于 `verified:false` 的待核对内容。

---

## 15. 里程碑与任务清单

### M0 · 项目初始化
- [ ] `T-M0-01` 使用 pnpm 创建 Astro 项目（最小模板，TypeScript strict），添加 `.nvmrc`、`.editorconfig`、`.gitignore`。
- [ ] `T-M0-02` 安装并配置：`@astrojs/sitemap`、ESLint、Prettier、`astro-check`、Vitest、Playwright、`@axe-core/playwright`、`pagefind`、`sharp`。
- [ ] `T-M0-03` `astro.config.mjs`：`site`/`base` 读取环境变量 `SITE_URL`、`BASE_PATH`；`trailingSlash: 'always'`；`output: 'static'`。
- [ ] `T-M0-04` 建立目录结构（见 15.1）与 `docs/` 下的 `DECISIONS.md`、`TODO-VERIFY.md`、`PROGRESS.md`、`STYLE.md`。
- [ ] `T-M0-05` 在 `package.json` 配置脚本（见第 16 章）。
- **验收**：`pnpm dev` 可访问空首页；`pnpm build` 成功。

#### 15.1 目录结构
```
.
├─ docs/{DECISIONS,TODO-VERIFY,PROGRESS,STYLE}.md
├─ public/{favicon.svg,og.png,robots.txt}
├─ scripts/{validate-content.ts,fetch-commons-image.ts,check-links.ts}
├─ src/
│  ├─ assets/birds/<slug>/*.{jpg,webp}
│  ├─ components/*.astro
│  ├─ content/
│  │  ├─ enums.ts
│  │  ├─ birds/*.md
│  │  ├─ sites/*.json
│  │  ├─ guides/*.md
│  │  └─ glossary/terms.json
│  ├─ content.config.ts
│  ├─ layouts/BaseLayout.astro
│  ├─ lib/{identify.ts,filters.ts,months.ts,derive.ts}
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ start/{index.astro,[slug].astro}
│  │  ├─ birds/{index.astro,[slug].astro}
│  │  ├─ sites/{index.astro,[slug].astro}
│  │  ├─ seasons/{index.astro,[month].astro}
│  │  ├─ identify.astro  glossary.astro  about.astro  credits.astro  404.astro
│  │  └─ birds-index.json.ts
│  └─ styles/{tokens.css,global.css}
├─ tests/{unit,e2e}/
└─ .github/workflows/deploy.yml
```

### M1 · 设计系统与站点骨架
- [ ] `T-M1-01` 实现 `tokens.css`、`global.css`（重置、排版、焦点、`prefers-reduced-motion`）。
- [ ] `T-M1-02` `BaseLayout`（SEO 标签、主题防闪烁脚本、跳转链接）。
- [ ] `T-M1-03` `Header`、`Footer`、`Breadcrumb`、`ThemeToggle`。
- [ ] `T-M1-04` `Placeholder` SVG、`Callout`、`Toc`。
- [ ] `T-M1-05` 404 页面。
- **验收**：深浅色切换无闪烁；Tab 键遍历顺序正确；axe 无严重违规。

### M2 · 内容模型与校验
- [ ] `T-M2-01` 实现 `enums.ts` 与四个集合的 Zod Schema（第 7 章）。
- [ ] `T-M2-02` 手写 **5 条** 示例鸟种（喜鹊、树麻雀、北红尾鸲、绿头鸭、红隼）、3 个地点、2 篇指南，全部 `verified:false`。
- [ ] `T-M2-03` `scripts/validate-content.ts`：检查
  - slug 唯一且与文件名一致、kebab-case；
  - `lookalikes.slug`、`siteSlugs`、`targetSpecies` 引用存在；
  - `monthsPresent` ⊇ `bestMonths`；
  - `images[].license` 与 `credit` 完整，`src` 不得为 `http(s)` 外链；
  - 非 `draft` 的 P0 条目：`idFeatures ≥ 3`、正文含六个固定小节、字数 300–600；
  - 禁用词扫描：“据说”“传说”“一定”“绝对”（命中报错，可在文件内以注释豁免并记录）；
  - 全站不得出现 `fonts.googleapis`、`cdn.`、`unpkg`、`jsdelivr` 等外部资源字符串。
- [ ] `T-M2-04` 派生函数 `derive.ts`（`birdsByMonth`、`familyIndex`、`birdsIndex`）+ 单测。
- **验收**：`pnpm validate` 通过；`pnpm test` 通过。

### M3 · 图鉴
- [ ] `T-M3-01` `BirdCard`、`StatusBadge`、`MonthBar`、`SizeScale`、`ImageWithCredit`。
- [ ] `T-M3-02` `/birds-index.json` 静态端点。
- [ ] `T-M3-03` `/birds/` 列表 + `FilterPanel`（URL 同步、无 JS 降级、空状态）。
- [ ] `T-M3-04` `/birds/[slug]/` 详情页（第 8.4 节全部区块）。
- [ ] `T-M3-05` Playwright：筛选“冬候鸟 + 湿地”结果数正确；URL 参数可复现状态。
- **验收**：第 8.3、8.4 节验收项全部满足。

### M4 · 其它内容页面
- [ ] `T-M4-01` 首页（第 8.1 节）。
- [ ] `T-M4-02` `/start/` 与文章模板；撰写 8 篇指南（可 `verified:false`）。
- [ ] `T-M4-03` `/sites/` 与详情页；录入 ≥ 15 个地点（第 14.3 节，字段只写有把握的内容）。
- [ ] `T-M4-04` `/seasons/` 与 `/seasons/[month]/`（`getStaticPaths` 生成 1–12）。
- [ ] `T-M4-05` `/glossary/`、`/about/`、`/credits/`。
- **验收**：所有内部链接可达；各页 title/description 唯一。

### M5 · 识别助手与搜索
- [ ] `T-M5-01` `lib/identify.ts` 实现评分（第 8.7 节）+ Vitest（≥ 8 个用例，含“月份不符扣分”“无条件提示”“同分排序”）。
- [ ] `T-M5-02` `/identify/` 页面与交互、可访问性（结果区 `aria-live`）。
- [ ] `T-M5-03` 构建后运行 Pagefind；`SearchDialog` 集成；`data-pagefind-ignore` 配置。
- [ ] `T-M5-04` 验证中文检索（“北红尾鸲”“红尾”“湿地”“望远镜”），结果不理想则切换 `pagefind_extended` 并在 `DECISIONS.md` 记录。
- **验收**：第 8.7、8.10 节验收项。

### M6 · 内容扩充
- [ ] `T-M6-01` 完成 14.1 全部 32 个 P0 条目（遵守第 13 章，R1–R5）。
- [ ] `T-M6-02` 完成 ≥ 20 个 P1 条目，其余设置 `draft:true`。
- [ ] `T-M6-03` 图片：运行 `fetch-commons-image.ts`（见 15.2）为已发布条目尽量补图；无合规图用占位。
- [ ] `T-M6-04` 术语表 ≥ 30 条。
- [ ] `T-M6-05` 汇总所有待核对项到 `docs/TODO-VERIFY.md`。
- **验收**：第 4.1 节内容指标。

#### 15.2 图片抓取脚本规范（`scripts/fetch-commons-image.ts`）
- 输入：鸟种 slug + Wikimedia Commons 文件页 URL（由人工或 AI 经检索确认后给出）。
- 行为：调用 Commons API 读取许可、作者、描述；**仅当许可 ∈ {CC0, PD, CC BY, CC BY-SA}** 才下载到 `src/assets/birds/<slug>/`，并输出可粘贴到 frontmatter 的 `images` 片段；否则报错退出。
- 不允许批量爬取；不允许绕过许可判断；不允许生成假的 `sourceUrl`。

### M7 · 质量与部署
- [ ] `T-M7-01` Lighthouse CI（移动端）阈值：见第 4.2 节。
- [ ] `T-M7-02` axe 无障碍测试覆盖 6 类页面。
- [ ] `T-M7-03` 死链检查脚本；`pnpm check:external-requests`（构建产物中不得出现外部 `src`/`href` 的脚本、样式、字体；普通外链 `<a>` 允许）。
- [ ] `T-M7-04` GitHub Actions：安装 → 校验 → 类型检查 → 单测 → 构建 → Pagefind → 上传 Pages artifact → 部署。
- [ ] `T-M7-05` `README.md`：简介、环境要求、命令、内容贡献指南（如何新增鸟种/地点）、许可证与署名规则、部署说明。
- [ ] `T-M7-06` `/about/` 更新日志写入 v1.0。
- **验收**：第 16 章全部命令通过；线上预览可访问。

---

## 16. 质量门禁与命令

`package.json` 必须提供：

| 命令 | 作用 |
|---|---|
| `pnpm dev` | 本地开发 |
| `pnpm validate` | 运行 `scripts/validate-content.ts` |
| `pnpm check` | `astro check` + ESLint + Prettier 检查 |
| `pnpm test` | Vitest 单测 |
| `pnpm build` | `astro build` 后执行 `pagefind --site dist` |
| `pnpm e2e` | Playwright 冒烟 + axe（对 `preview` 服务） |
| `pnpm check:links` | 内部死链检查 |
| `pnpm check:external-requests` | 构建产物外部资源扫描（R3） |
| `pnpm lhci` | Lighthouse CI |

**里程碑通过条件**：`validate → check → test → build` 全绿；M3 起追加 `e2e`；M7 追加 `check:links`、`check:external-requests`、`lhci`。

**提交规范**：Conventional Commits（`feat:`、`fix:`、`content:`、`docs:`、`chore:`）；内容类改动使用 `content:`。

---

## 17. 部署

- GitHub Pages：工作流设置 `SITE_URL=https://<user>.github.io`、`BASE_PATH=/<repo>`（若使用自定义域名则 `BASE_PATH=/`）。
- 所有站内链接必须使用 `import.meta.env.BASE_URL` 拼接（封装为 `url()` 工具函数），**禁止**硬编码以 `/` 开头的站内路径于组件中。
- Pagefind 的资源路径需与 `base` 一致，部署后验证搜索可用。
- 国内访问：默认不依赖国外 CDN；如需要国内镜像（如 Gitee Pages 或国内 CDN），另起 issue，不在本期范围。

---

## 18. 风险与开放问题

| 风险 / 问题 | 影响 | 缓解措施 |
|---|---|---|
| AI 生成的鸟类事实有误 | 误导读者，损害可信度 | R1；`verified` 字段与页面提示；人工审阅清单 `TODO-VERIFY.md` |
| 图片版权 | 法律风险 | R2；仅合规许可；署名汇总页；无图则占位 |
| 分类系统差异（名称、学名、拆分） | 与读者手头图鉴不一致 | `taxonomyNote`；`aliases`；`/about/` 说明依据 |
| 居留型和月份因地区差异大 | 误判可观察时间 | 页面统一提示“因地区而异”；`statusNote`；后续可按省份细分字段 |
| Pagefind 中文检索效果 | 搜索体验 | M5 验证；备选 `pagefind_extended` 或自建轻量索引 |
| 稀有鸟类点位泄露 | 干扰与安全风险 | R5；地点只写保护区/公园级别，不存坐标 |
| 保护区政策变动 | 信息过期 | 地点页固定提示；`updatedAt`；`officialUrl` |

**开放问题（需人类决策，AI 先按默认值实现）**
1. 站点正式名称与域名 → 默认“北方观鸟指南”，域名占位。
2. 是否需要 ICP 备案（若部署于国内服务器）→ 默认不涉及（GitHub Pages）。
3. 是否提供英文版 → 默认否。
4. 站点许可协议：文字内容建议 CC BY-NC-SA 4.0，代码 MIT → 默认写入 README，待人类确认。

---

## 19. 首条执行指令（可直接交给 AI）

> 你是本项目的实现代理。请完整阅读 `north-birding-guide-PRD.md`，严格遵守第 0 章红线规则 R1–R6。现在从 **M0** 开始，按第 15 章顺序逐任务执行；每完成一个里程碑，运行第 16 章对应命令并在 `docs/PROGRESS.md` 记录结果。遇到歧义，选择最保守方案并写入 `docs/DECISIONS.md`。所有无法确认的事实标记 `verified:false` 并登记到 `docs/TODO-VERIFY.md`。不要扩大范围。完成 M0 后停止并汇报，等待确认再继续 M1。

---

*附：本文件中的物种、地点、季节等内容均为选题与范围建议，不构成已核实的科学事实；所有条目须按 R1 与第 0.4 节来源核对后再将 `verified` 置为 `true`。*
