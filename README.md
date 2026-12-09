# DailyChange 官方网站

DailyChange 是 iPhone 上的每日自拍记录 App。每天留一张自拍，App 会在设备上对齐双眼，方便之后在日历回看，或把照片连成延时视频。

[中文官网](https://coderzhh.github.io/DailyChange-Web/) · [English](https://coderzhh.github.io/DailyChange-Web/en/) · [使用指南](https://coderzhh.github.io/DailyChange-Web/guides/) · [App Store 下载](https://apps.apple.com/app/id6815276277)

官网使用 Next.js 静态导出，由 GitHub Pages 托管。

## 本地开发

使用与发布流程一致的 Node.js 24。

```sh
npm ci
npm run dev
```

## 目录结构

| 目录 | 内容 |
| --- | --- |
| [app/](app/) | Next.js 路由、页面元数据、站点地图和全局样式 |
| [components/home/](components/home/) | 双语首页、首页文案、截图组件及滚动动效 |
| [components/site/](components/site/) | 全站导航、页脚和结构化数据 |
| [components/content/](components/content/) | 产品介绍和指南页面组件 |
| [lib/](lib/) | 共用路径和元数据、App Store 链接、截图配置、指南和常见问题 |
| [public/](public/) | 品牌素材、App 截图和搜索平台验证文件 |
| [scripts/](scripts/) | 图片处理、导出检查及 IndexNow 工具 |
| [docs/](docs/) | 维护手册、产品资料和 SEO / GEO 记录 |

## 维护文档

- [站点维护手册](docs/maintenance.md)涵盖双语页面、素材、构建检查和发布。
- [产品营销上下文](docs/product-marketing-context.md)记录文案依据和产品边界。
- [SEO / GEO 工作记录](docs/seo/README.md)索引路线、测量证据和搜索平台操作。
- [第三方许可](THIRD_PARTY_NOTICES.md)记录首页动效组件的来源和许可。
