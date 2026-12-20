# 项目进度

## M0 · 项目初始化（2026-12-20）

- [x] T-M0-01 使用 pnpm 创建 Astro 最小模板，启用严格 TypeScript，补齐运行时、编辑器和忽略配置。
- [x] T-M0-02 安装并配置站点地图、代码检查、测试、Pagefind 和 sharp。
- [x] T-M0-03 配置环境变量、静态输出和尾斜杠。
- [x] T-M0-04 按第 15.1 节建立目录和四份项目文档。
- [x] T-M0-05 配置第 16 章的命令入口。M0 时仅预留后续命令入口，M7 已完成实现并运行。

### 验收结果

环境为 Windows、pnpm 11.25.0、项目 Node 24.24.0、Astro 7.5.2、TypeScript 6.0.3。`pnpm install --offline --frozen-lockfile` 和 `pnpm peers check` 均通过。

| 顺序     | 命令                    | 结果                                                                                                        |
| -------- | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| 开发验收 | `pnpm dev --background` | 通过。请求 `http://localhost:4321/` 返回 HTTP 200，标题为“北方观鸟指南”，正文为空。已运行 `pnpm dev stop`。 |
| 1        | `pnpm validate`         | 通过。四个内容目录均存在，内容条目 0 个。当前拒绝新增未校验条目，完整内容校验归 M2。                        |
| 2        | `pnpm check`            | 通过。Astro 检查 9 个文件，错误、警告、提示均为 0。ESLint 和 Prettier 通过。                                |
| 3        | `pnpm test`             | 通过。Vitest 1 个文件、2 个用例，覆盖静态输出、尾斜杠和部署参数。                                           |
| 4        | `pnpm build`            | 通过。生成 1 个静态页面和 sitemap。Pagefind 成功索引 1 页，暂仅索引站名。                                   |

首次检查时 ESLint 未识别配置中的 `process`，已显式导入 `node:process`。首次构建时 Pagefind 因空正文退出，已改为索引空主区域的无障碍名称。修复后按表中顺序重跑四项门禁，退出码均为 0。详见[实现决策](DECISIONS.md)。

另用 `SITE_URL=https://example.test` 和 `BASE_PATH=/mybird` 构建，核对 sitemap 地址为 `https://example.test/mybird/`。设置 `PLAYWRIGHT_CHANNEL=chrome` 后执行 `pnpm e2e`，本地预览首页 1 个用例通过，axe 严重或重要违规 0 个。最后一次构建已恢复默认本地路径。

M0 完成，等待确认后再开始 M1。本阶段未新增观鸟事实或媒体，[待核对清单](TODO-VERIFY.md)为空。

### M0 启动兼容性修复（2026-12-20）

在系统 Node 22.11.0、npm 10.9.0 下复现 `EBADDEVENGINES`。调整运行时声明并更新锁文件后，`pnpm install --offline --frozen-lockfile` 通过。`npm run dev` 和 `pnpm dev` 均可启动，首页均返回 HTTP 200。已确认 npm 启动的 Astro 进程使用项目内的 Node 24.24.0，未改动系统 Node。验证后已停止服务。

按顺序复跑 `pnpm validate`、`pnpm check`、`pnpm test`、`pnpm build` 全部通过，单测 2/2，生成 1 个静态页面和 Pagefind 索引。

## M1 · 2026-12-20

T-M1-01 至 05 · 主题、布局、导航、通用组件、404 页。补跑首页 Playwright 与 axe 通过。

通过 validate → check → test → build。

## M2 · 2026-12-20

T-M2-01 至 04 · 四个集合、5 个鸟种示例、3 个地点、2 篇指南。内容规则、派生数据与单测已替换初始化检查。

通过 validate → check → test → build。

## M3 · 2026-12-20

T-M3-01 至 05 · 图鉴、精简索引、筛选、详情。核对冬候鸟与湿地筛选的数量、刷新复现。

通过 validate → check → test → build → e2e（Chrome）。

## M4 · 2026-12-20

T-M4-01 至 05 · 首页、8 篇指南、15 个地点、季节总览及 12 个月份页、术语表、关于及署名。构建 49 页。

通过 validate → check → test → build → e2e（Chrome）。

## M5 · 2026-12-20

T-M5-01 至 04 · 识别助手与搜索。共 13 项单测通过，Playwright 验证北红尾鸲、红尾、湿地、望远镜。

通过 validate → check → test → build → e2e（Chrome）。

## M5 搜索范围复测 · 2026-12-20

通过 validate → check → test → build → e2e（Chrome）。

## M6 · 2026-12-20

T-M6-01、02、04、05 · 32 种 P0 和 31 种 P1，45 个术语，均待核对。两处颜色字段修正为枚举值“棕栗”后通过。T-M6-03 单文件脚本已运行，两次请求 Commons API 均连接超时，未下载照片。全部鸟种采用统一 SVG 占位。

通过 validate → check → test → build → e2e（Chrome）。

## M7 · 本地验收（2026-12-20）

T-M7-01 至 06 已实现本地质量检查、Pages 工作流、README 和 v1.0 更新日志。用户选择保留本地预览，未上传或公开发布。GitHub Actions 尚未在远端运行，线上预览未验收。

| 命令                         | 最终结果                                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| pnpm validate                | 通过。63 种鸟，15 个地点，校验跨文件引用与待核对登记。                                                                 |
| pnpm check                   | 通过。Astro 55 个文件，0 错误、警告和提示，ESLint、Prettier 通过。                                                     |
| pnpm test                    | 13/13 通过。                                                                                                           |
| pnpm build                   | 生成 108 页，Pagefind 索引 90 页。                                                                                     |
| pnpm e2e                     | Chrome 14/14 通过。六类核心页面 axe 严重或重要违规为 0。覆盖 360 px 窄屏、键盘、主题、筛选抽屉、候选重置和无脚本降级。 |
| pnpm check:links             | 108 页无内部死链，无重复标题或摘要。                                                                                   |
| pnpm check:external-requests | 扫描 117 个文件，未检出外部资源引用。                                                                                  |
| pnpm lhci                    | 首页移动模拟单次测量。性能 99、无障碍 100、最佳实践 100、SEO 100。报告保存在本机 .lighthouseci/report。                |
| pnpm dev --background        | 本地首页与站内搜索已验证，地址为 http://localhost:4321/ 。可用 pnpm dev stop 停止。                                    |

另以 /mybird/ 为部署前缀验证构建、浏览器测试、内部链接与外部资源检查，随后恢复根路径。Chrome 本地抽测 63 条目筛选，8 次同步处理含布局约 1–15 ms。构建产物内联脚本 gzip 抽测首页约 0.8 KB，图鉴和助手均低于 2 KB，不含按需加载的搜索包。未在真实 iOS、微信或其他浏览器上完成兼容性验证。

内容质量与代码验收分开记录。部分条目采用相同写作模板，资料来自 PRD 选题和待核对的补充描述，尤其是地理和月份字段。详见 [待核对清单](TODO-VERIFY.md)。

## 照片与西安周边观鸟

- 更新首页、图鉴、详情与署名页。35 种鸟已有本地 Commons 照片，每张保留作者、许可版本、许可链接与原文件页。其余 28 种使用占位图。
- 新增西安浐灞国家湿地公园、雁鸣湖公园、灞河滨水步道和渭河城市运动公园，地点页优先展示西安专题。季节总览与月份页优先列出本地观察线索。
- 西安资料引用国家林业和草原局、西安市林业局、西安交通大学等公开记录。对每年在相同月份能否见到，以及实际通行条件，保留待核对状态。

本轮第 16 章门禁全通过。13 项单测、16 项浏览器测试、112 页构建，内部链接及外部资源检查通过。首页 Lighthouse 得分为性能 99、无障碍 100、最佳实践 100、SEO 100。构建后的最大鸟类图片为 194,020 字节。本地预览仍可访问。
