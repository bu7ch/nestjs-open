---
title: "b · 多卖家 B2B 交易平台"
description: "交易平台完整版的需求文档。"
sidebar:
  order: 2
---

## 目标

构建一个 B2B 电商平台，让专业卖家向企业销售商品，支持协议价格、海量商品目录和审批流程。

| 目标 | 指标 |
|---|---|
| 活跃卖家 | 5 000 |
| 活跃买家 | 100 000 |
| 每个卖家的商品数 | 最多 100 万 |
| 搜索 | 在 1000 万个商品中 < 200 毫秒 |
| 每天的交易数 | 100 000 |

## 范围

**包含**：带 KYC（身份核验）的卖家入驻、多卖家商品目录、购物车和订单、用 Stripe Connect 进行分账付款、B2B 定价和促销、退货和退款、分面搜索、评价、审批流程。

**不包含**：物流（只对接承运商的 API）、高级会计功能（只提供导出）、卖家与买家之间的实时聊天。

## 与课程版本相比有什么变化

| 课程版本 | 完整版本 |
|---|---|
| NestJS 单体应用 | Nx monorepo，每个业务领域一个服务 |
| 带过滤条件的 SQL 搜索 | 通过 CDC（Debezium）同步的 Elasticsearch |
| 在事务中扣减库存 | 使用分布式锁（Redlock）的库存预留 |
| 测试模式下的 Stripe webhook | Stripe Connect，支持付款分账和佣金 |
| 用任务队列导入 CSV | 5 分钟内导入 100 000 行 |

## 技术栈

NestJS 12（Nx monorepo）、带分区的 PostgreSQL 16、Elasticsearch 8、Redis 7 和 Redlock、RabbitMQ、Debezium、Stripe Connect、S3 和 CloudFront。

## 参考进度

大约 29 周：卖家与身份认证、商品目录与导入、定价、库存、订单、付款、搜索、评价与退货、负载测试、部署。
