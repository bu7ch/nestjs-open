---
title: "第 2 部分 · Node.js 与第一个服务器"
description: "先手写一个 HTTP 服务器，再换成 Express，看看 NestJS 这样的框架能带给你什么。"
sidebar:
  label: 简介
  order: 0
---

先手写一个 HTTP 服务器，再换成 Express，看看 NestJS 这样的框架能带给你什么。

你会把同一个小服务器写上好几遍：先用 Node 的 `http` 模块手写，再用 Express。每走一步，你都会看到下一层替你省去了哪些代码。从第 3 部分开始，NestJS 在这方面会做得更好。

## 你将要做什么

- **a.** 原生 `http` 模块：一个没有任何依赖的服务器。
- **b.** npm 与 `package.json`：把一个装着脚本的文件夹变成真正的项目。
- **c.** Express：同一个服务器，代码少得多。
- **d.** 中间件：Express 和 NestJS 共有的基础构件。

## 你的练习

和第 1 部分一样，在练习仓库里完成，这次是在 `partie-2/` 文件夹里。测试会自己在 3000 端口启动你的服务器：运行 `npm run test:partie-2` 之前，先停掉你自己的服务器（Ctrl+C）。
