---
title: "第 10 部分 · 上线部署"
description: "Docker、用 GitHub Actions 做 CI/CD、日志、健康检查和部署。"
sidebar:
  label: 简介
  order: 0
---

Docker、用 GitHub Actions 做 CI/CD、日志、健康检查和部署。

你的 API 现在跑在自己的电脑上：用 `npm run start:dev` 启动，旁边放着一个 `.env`，数据库在容器里。到了生产环境，这些全都没有了：没有 `.env` 文件，没有 `nest` 帮你重新编译，没有人盯着控制台，服务器还随时可能因为更新而被停掉。这一部分会把你的项目变成可以**交付**的东西：一个在哪里都以同样方式启动的镜像，配置有误就拒绝启动，能说明自己是否健康，写出机器能读懂的日志，停止时也不会把正在对局的玩家踢下线。然后我们把这一切自动化：每次 `git push` 都会运行测试并构建镜像。

和课程一开始一样，这里展示的内容都实际运行过：镜像大小、构建时间、错误信息和状态码，都是我们测出来的。

## 你要构建什么

- **狼人杀（正文中）**：一套为生产环境校验过的配置，一个不以管理员权限运行的轻量 Docker 镜像，一个完整的 `docker-compose.yml`（API、PostgreSQL、Redis、迁移），健康检查路由，带请求标识的 JSON 日志，干净的停止流程，以及一个先测试再发布镜像的 GitHub Actions 工作流。
- **交易平台（练习中）**：同样的上线流程，从校验环境变量到把镜像发布到 GitHub 的镜像仓库，再加上一次部署演练。

## 你要做什么

- **a.** 为生产环境做配置：`NODE_ENV`，启动时校验的环境变量，以及绝不出现在代码里的密钥。
- **b.** 一个 Docker 镜像：多阶段、轻量、不用 `root`、缓存高效，并且迁移不依赖 `nest` 就能运行。
- **c.** 完整的 Docker Compose：API、PostgreSQL 和 Redis，按正确的顺序启动。
- **d.** 健康检查、日志与干净停止：`/sante`（“健康”）、JSON 日志，以及一个会让进行中的请求先完成的 `SIGTERM`。
- **e.** 用 GitHub Actions 做持续集成与持续交付，以及部署的原理。

:::note[这一部分的前提]
它建立在第 5 至 9 部分的应用之上：`docker-compose.yml`、迁移和 `data-source.ts`（第 5 部分），用 Vitest 写的测试和 `_test` 数据库（第 6 部分），身份认证、`THROTTLE_ACTIF` 和 helmet（第 7 部分），`RequeteIdMiddleware`、`ToutesExceptionsFilter` 和 `/sante` 路由（第 8 部分），Swagger 和 `configurerApp`（第 9 部分）。你需要 Docker（或 Podman，见第 5 部分），e 节还需要一个 GitHub 账号。
:::
