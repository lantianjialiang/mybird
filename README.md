# 北方观鸟指南

面向北方新手的简体中文静态站点。物种和地点信息尚待人工审阅。

## 本地运行

使用 Node 24.24.0、pnpm 11.25.0。执行 `pnpm install --frozen-lockfile`，然后 `pnpm build` 生成站点及搜索索引。运行 `pnpm dev` 开发，修改内容后重新构建索引。`pnpm preview` 预览 dist。

按顺序执行 `pnpm validate`、`pnpm check`、`pnpm test`、`pnpm build`、`pnpm e2e`、`pnpm check:links`、`pnpm check:external-requests`、`pnpm lhci`。浏览器测试先执行 `pnpm exec playwright install chromium` 或将 PLAYWRIGHT_CHANNEL 设为 chrome。Lighthouse CI 需要本地 Chrome。

## 内容贡献

参照 src/content/birds/xi-que.md 的字段和六个小节，或参照 src/content/sites 下的 JSON。文件名使用小写拼音和连字符。检查双向引用和月份，标记 `verified: false` 并将待核字段及核对来源登记到 docs/TODO-VERIFY.md。不要录入敏感位置。文字遵循 docs/STYLE.md。

图片可用人工提供的自有文件或经授权的 Commons 文件。用 `pnpm exec node scripts/fetch-commons-image.ts 鸟种标识 文件页URL` 单张核验，核对输出的作者、许可和来源，填写实际画面说明后再加入 images。无图使用占位。

## 部署

GitHub Pages 选择 GitHub Actions，由 main 分支推送或手动触发。工作流从 Pages 配置读取 SITE_URL 和 BASE_PATH。手工部署可设置相同环境变量后构建并上传 dist。

## 许可提案

代码 MIT，文字 CC BY-NC-SA 4.0，待维护者确认。第三方图片遵循各自许可及署名要求。
