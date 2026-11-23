---
title: "b · Multi-vendor B2B marketplace"
description: Specifications for the marketplace in its full version.
sidebar:
  order: 2
---

## Goals

Build a B2B e-commerce platform where professional vendors sell to businesses, with negotiated prices, large catalogs and approval workflows.

| Goal | Target |
|---|---|
| Active vendors | 5,000 |
| Active buyers | 100,000 |
| SKUs per vendor | Up to 1 million |
| Search | < 200 ms across 10 million products |
| Transactions per day | 100,000 |

## Scope

**Included**: vendor onboarding with KYC, multi-vendor catalog, cart and orders, split payments with Stripe Connect, B2B pricing and promotions, returns and refunds, faceted search, reviews, approval workflow.

**Excluded**: logistics (carrier API integration only), advanced accounting (export only), real-time chat between vendor and buyer.

## What changes compared to the course version

| Course version | Full version |
|---|---|
| NestJS monolith | Nx monorepo with one service per domain |
| SQL search with filters | Elasticsearch synchronized through CDC (Debezium) |
| Stock decremented inside a transaction | Reservations with distributed locks (Redlock) |
| Stripe webhooks in test mode | Stripe Connect with payment splitting and commission |
| CSV import in a job queue | Import of 100,000 rows in under 5 minutes |

## Stack

NestJS 12 in an Nx monorepo, PostgreSQL 16 with partitioning, Elasticsearch 8, Redis 7 and Redlock, RabbitMQ, Debezium, Stripe Connect, S3 and CloudFront.

## Estimated schedule

About 29 weeks: vendors and authentication, catalog and import, pricing, stock, orders, payments, search, reviews and returns, load tests, deployment.
