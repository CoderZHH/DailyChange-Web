# 站点维护手册

## 页面与语言

- 中文路由位于 `app/(chinese)/`，英文路由位于 `app/(english)/en/`。两套根布局分别输出 `lang="zh-CN"` 和 `lang="en"`。切换语言会打开对应页面。
- [首页结构](../components/home/HomePage.jsx)和[首页文案](../components/home/homePageCopy.js)由两种语言共用。英文首页标注截图展示的是中文界面，替代文字也包含这个说明。
- [指南](../lib/guides.js)和[常见问题](../lib/productQuestions.js)分别集中维护。调整产品事实、帮助或隐私内容时，同步核对对应英文及中文页面。
- 新增页面时检查 [页面元数据](../lib/localeMetadata.js)、[站点地图](../app/sitemap.js)和语言切换目标。站点构建时输出 canonical、hreflang、Open Graph 和 Twitter 分享元数据。支持、隐私及指南正文可以直接从导出 HTML 读取。

## 素材与动效

真实 App 截图在 [public/media/app/](../public/media/app/)，品牌与分享图在 [public/media/brand/](../public/media/brand/)。更新源图后运行 `npm run images:optimize`，一并提交生成的 WebP。

[首页动效](../components/home/)包括 GSAP 章节入场、相纸视差和阅读进度，Motion 悬浮倾斜，以及随滚动变化的时间文字带和相纸场景。定位移动端问题时同时检查窄屏和系统的「减少动态效果」。第三方组件许可见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

## 构建与发布

在仓库根目录运行生产构建和导出检查，与 [GitHub Pages 工作流](../.github/workflows/pages.yml) 使用同一配置。

```sh
NEXT_PUBLIC_BASE_PATH=/DailyChange-Web npm run build
python3 scripts/audit-seo.py --base-path /DailyChange-Web
```

导出目录为 `out/`。审计检查 canonical、hreflang、重复标题、站点地图、结构化数据、站内链接、锚点和资源。若按根路径构建，省略上述两处 base path 参数。

推送到 `main` 会触发发布。更改域名或发布子路径时，同步核对 [站点源地址](../lib/localeMetadata.js)、工作流、站点地图、搜索平台属性及官网链接。发布后检查中文首页、英文首页及两种语言之间的跳转。

## 隐私文案核对

涉及隐私文案时，按实际发布版核对地点和其他权限、删除既有 iCloud 数据的系统入口，以及人脸关键点和构图参数的本机保存、视频导出和备份用途。涉及支持邮件保存期限或 GitHub 访问日志时，确认实际做法后再更新。现有发布核对依据及产品说法见 [产品营销上下文](product-marketing-context.md)。
