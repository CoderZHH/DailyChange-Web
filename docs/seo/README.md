# SEO / GEO 工作记录

[站点维护手册](../maintenance.md#构建与发布)提供发布检查命令。[产品营销上下文](../product-marketing-context.md)记录官网用语及产品边界。

## 路线与取样

- [路线和验收](roadmap.md)记录阶段目标、最初测量和后续核对方式。
- [中英文查询组合](prompt-portfolio.csv)覆盖品牌、用途、风险和价格问题，并保留对照样本。
- [站外介绍草稿](distribution-drafts.md)供后续分发准备。

## 历史证据

这些文件记录测量当时的日期、地址与结果。核实当前状态时以对应后台为准。

| 范围 | 记录 |
| --- | --- |
| 汇总和来源 | [状态快照](evidence/status.json)、[产品事实核对](evidence/app-facts.json)、[技能版本](evidence/skills-source.json) |
| 构建与体积 | [静态导出审计](evidence/technical-audit.json)、[资源体积](evidence/asset-savings.json) |
| 手机性能 | [基线](evidence/performance-baseline.json)、[复测](evidence/performance-after.json)、PageSpeed [原始基线](evidence/pagespeed-before.txt)与[原始复测](evidence/pagespeed-after.txt) |
| 搜索平台 | [Google 网页检查](evidence/google-index-observation.json)、[Bing 观察](evidence/bing-webmaster-observation.json)、[IndexNow 回执](evidence/indexnow-receipt.json) |
| AI 查询 | [匿名查询基线](evidence/ai-baseline.json) |

## 搜索平台

- Google Search Console 使用官网 URL 前缀 `https://coderzhh.github.io/DailyChange-Web/`，提交该路径下的 `sitemap.xml`。按页面分别记录抓取请求、站点地图处理、实际索引、展示和点击。
- Bing Webmaster Tools 可使用已验证的 Search Console 属性导入，或独立验证。Bing AI Performance 的数据只覆盖其支持的 AI 产品。
- GitHub Pages 项目站位于域名的子路径。有效的 `robots.txt` 位于域名根目录，本项目不控制该位置。
- 记录地区、语言、日期范围和有效样本数。将未测、后台暂无数据和实测为零分别记录。PageSpeed 单次实验室分数用于性能排查。

### IndexNow

[站点配置](../../config/indexnow.json)指定项目的公开验证文件。先部署并核实验证文件可访问，再对实际修改的页面运行：

```sh
python3 scripts/submit-indexnow.py --url <完整URL> --submit --output /private/tmp/indexnow-receipt.json
```

多页可以重复传入 `--url`。全站更新时可用 `--all`。省略 `--submit` 可在本地验证 URL。HTTP 200 表示已接受，202 表示已收到、等待所有权验证。参与引擎的实际收录状态需在各搜索后台核实。协议细节见 [IndexNow 文档](https://www.indexnow.org/documentation)。
