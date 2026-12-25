# 赊月书院 · SHE YUE ACADEMY

以月为灯，观世间万象。赊月书院是一座面向长期学习与实践的数字书院，围绕思想、设计、研究与技术四个领域，逐步建设知识内容、学习路径、实用工具与数字产品。

## 网站与仓库

- 正式网站：https://sheyuejushi.ccwu.cc
- GitHub 仓库：https://github.com/F7665/sheyuejushi-site
- 自定义域名：由根目录 `CNAME` 文件配置为 `sheyuejushi.ccwu.cc`
- 当前生产分支：`main`
- V0.9.0 发布候选分支：`v0.9.0-release-candidate`

## 项目结构

本项目采用可由 GitHub Pages 直接托管的静态网站结构。当前站点采用 GitHub Pages 可直接托管的静态多页面结构，由根目录首页连接四间书房、札记、项目档案与工具中心。页面无需构建步骤，可直接部署。

## 本地预览

无需构建工具。可直接在浏览器打开 HTML 文件；如需本地 HTTP 预览，可在仓库目录运行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 发布说明

GitHub Pages 当前生产发布配置应以仓库 Settings → Pages 的实际设置及最近一次部署记录为准。自定义域名已写入 `CNAME`；DNS 与 HTTPS 状态应在 GitHub Pages 和域名服务商控制台核验。不要根据旧版说明重新配置或删除现有 DNS 记录。

本版本的结构、内容与后续维护基线见 [V0.9.0 建设路线图](V0.9.0-ROADMAP.md)。

## 内容与维护原则

- 只发布真实文章、真实项目与经过核验的工具状态。
- 不把外部托管应用描述为书院自有产品，除非源码、维护权与权属已确认。
- 不在公开仓库提交密码、API 密钥、私人笔记或敏感资料。
- 尊重访问者隐私；未经评估不添加追踪脚本。
- 每次正式发布均更新版本号、变更记录与回滚依据。

---
© 2026 赊月书院 · SHE YUE ACADEMY
