# Words for AI

[English](README.md) · **中文**

一本小而直观的**高杠杆术语**词典：来自游戏设计、动画、交互设计、网页、分布式系统和逻辑的精确词汇，把一个模糊的愿望（“让手感好一点”）变成可以实现、可以验收的东西（“加 100 毫秒土狼时间”）。

它有两个目的：

- **更精确地和 AI 沟通。**一个有名字的概念，自带参数、失败方式和验收标准。每个词条最后都有一段可以直接复制的提示词。
- **用更多的词思考。**“语言的边界就是世界的边界。”每个词条都把这个词和其他领域的亲戚连起来。

每个词都配有交互、动画或静态图示，因为这些概念大多**看**比**读**更容易懂。

## 词条一览

| 领域 | 词条 |
|---|---|
| 游戏手感 | coyote time 土狼时间、hitstop 打击停顿 |
| 动画与动效 | impact frame 冲击帧 |
| 艺术与审美 | chiaroscuro 明暗对照法、atmospheric perspective 空气透视、edge control 边缘控制、value over hue 明度优先、notan 浓淡构图 |
| 交互设计 | perceived latency 感知延迟、optimistic UI 乐观更新、progressive disclosure 渐进展开、information scent 信息气味 |
| 网页与前端 | graceful degradation 优雅降级 |
| 并发与分布式系统 | liveness 活性、deadlock freedom 无死锁、linearizability 线性一致性 |
| 逻辑与测试 | vacuously true 空真 |

## 一个词条包含什么

1. 一句话定义，高亮最核心的数值或判断点。
2. 元信息：杠杆类型（参数、指标、性质、模式、反模式、原则）、常用值、所属家族。
3. 可交互、动画或静态图示。
4. 按词条特点组织的正文：核心概念与场景、参考数值或落地要点、易混词与常见踩坑、验收方式，以及一段可以直接复制给 AI 的提示词（有意思的词源和跨领域联想按需补充）。
5. 全部打开核对过的参考来源。

## 本地运行

需要 Node 22.23.4 或更新版本（见 package.json 的 `engines`）。

```sh
npm install
npm run dev      # http://localhost:4321/wordsforai/
npm run build    # 静态站点输出到 dist/
```

## 目录结构

```
src/content/terms/en/<slug>.mdx   英文完整词条（事实来源）
src/content/terms/zh/<slug>.mdx   中文：翻译的字段和正文
src/components/visuals/           每个词的图示组件
src/data/taxonomy.ts              分类：门类 → 学科 → 专题
src/data/industries.ts            行业标签（谁会用到这个词）
src/styles/themes/default.css     主题：所有颜色、字体、圆角
src/i18n/ui.ts                    中英文界面文字
```

- 新增词条见 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 更换外观见 [docs/THEMING.md](docs/THEMING.md)。

## 部署

`.github/workflows/deploy.yml` 会在每次推送到 `main` 时构建站点并发布到 GitHub Pages。需要在仓库设置里把 **Pages → Source** 设为 **GitHub Actions**。

## 许可

代码：[MIT](LICENSE)。内容（词条和图示）：[CC BY 4.0](LICENSE-CONTENT)。
