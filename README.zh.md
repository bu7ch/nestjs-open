# NestJS Open

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [한국어](README.ko.md) · **简体中文**

一门从零开始学习 NestJS 的免费在线课程，使用 Astro Starlight 构建。

- **阅读课程**：<https://bu7ch.github.io/nestjs-open/zh/>
- **练习仓库**：<https://github.com/bu7ch/nestjs-open-exercices>

## 在本地运行网站

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # 必须无错误地完成
npm test        # 检查练习、交叉引用和翻译
```

## 内容组织

- `src/content/docs/`：法语内容（默认语言，位于网站根路径 `/`）
- `src/content/docs/{en,es,de,ko,zh}/`：英语、西班牙语、德语、韩语和简体中文翻译，分别位于 `/en/`、`/es/` 等路径下。
- 每个页面都有所有语言的版本，`npm test` 会检查这一点。以法语版为准。规则和术语表（法语）：[docs/traduction.md](docs/traduction.md)。语言列表：`src/langues.mjs`。
- 每个部分是一个 `partie-N/` 文件夹。各节的顺序由 frontmatter 中的 `sidebar.order` 决定。
- 要添加一个部分：创建文件夹，并把它加入 `src/parties.mjs` 的 `parties` 数组。

## 练习

在 `.mdx` 文件中：

```mdx
import Exercices from '../../../../components/Exercices.astro';
import Exercice from '../../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="标题">题目说明…</Exercice>
</Exercices>
```
