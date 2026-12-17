---
title: "c · Reforestation API"
description: "Specifications for a platform where an API call plants a real tree."
sidebar:
  order: 3
---

## The concept

Companies and individuals "plant" or "adopt" trees by calling an endpoint. An online shop can, for example, plant a tree for every order, with a single line of code.

Each client has their own API key, rate limits and webhooks. What makes the project original: your backend becomes a tool with an environmental impact. An API call triggers a real action, a planting.

## Goals

| Goal | Target |
|---|---|
| Clients (companies and individuals) | 2,000 |
| Planting requests per day | 50,000 |
| Response to a request | < 300 ms (the planting itself happens later) |
| Duplicates | None: a paid tree is planted once, and only once |
| Webhooks | Retried for 24 h on failure |

## Scope

**Included**: client accounts, API keys (creation, rotation, revocation), rate limits per client and per plan, GraphQL API to plant, adopt and track your trees, real-time tracking over WebSocket, planting job queue, signed webhooks, impact dashboard (trees planted, estimated CO₂).

**Excluded**: web or mobile interface, real payment (simulated billing), real integration with tree nurseries.

The partner nurseries are **simulated**: a small service answers after a delay, accepts or refuses the planting, then sends a photo and GPS coordinates. You don't need any real partner to build the project.

## The lifecycle of a planting

A planting follows a state machine. In the diagram, `DEMANDÉE` is requested, `EN FILE` is queued, `CONFIÉE AU PARTENAIRE` is handed to the partner, `PLANTÉE` is planted, `VÉRIFIÉE` is verified, `REFUSÉE` is refused and `autre partenaire` means another partner:

```
DEMANDÉE → EN FILE → CONFIÉE AU PARTENAIRE → PLANTÉE → VÉRIFIÉE
                              ↓
                           REFUSÉE → EN FILE (autre partenaire)
```

The API answers the request right away, with the `DEMANDÉE` state. The rest happens in a job queue. On every state change, the client receives a webhook and a WebSocket event.

The central rule: **one paid tree = one planted tree, only once**. A client may send the same request again after a network failure. Thanks to an idempotency key, the second request returns the planting already created instead of creating another one. Without this guarantee, the tree counter shown to clients becomes wrong.

## What you reuse from the course

This project doesn't exist in a simple version in the course, but all its building blocks are there.

| Building block | Where to review it |
|---|---|
| GraphQL API | Part 5, section g |
| Rate limits | Part 7, section f |
| API keys checked by a guard | Part 7, section c |
| Real time over WebSocket | Part 11, section a |
| Private channels (a client only sees their own trees) | Part 11, section b |
| Job queue for plantings | Part 11, section d |
| Webhooks and idempotency | Part 11, section e |

## Stack

NestJS 12, GraphQL (Apollo), PostgreSQL 16, Redis 7 for rate limits and the job queue (BullMQ), Socket.io, Docker Compose.

## Estimated schedule

About 10 weeks: accounts and API keys, rate limits, GraphQL API, planting queue and simulated partner, signed webhooks and retries, real-time tracking, impact dashboard, load tests, deployment.
