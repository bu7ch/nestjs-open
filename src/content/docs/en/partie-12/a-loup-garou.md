---
title: "a · Multiplayer Werewolf"
description: Specifications for the online Werewolf game in its full version.
sidebar:
  order: 1
---

## Goals

Build a scalable backend for an online Werewolf game, able to support 10,000 simultaneously connected players, spread across hundreds of villages.

| Goal | Target |
|---|---|
| Network latency | < 100 ms (p95) |
| WebSocket connections per instance | 10,000 |
| Scalability | Horizontal (microservices) |
| Hidden information | No secret role or action leaks to an unauthorized client |
| Reconnection | Seamless, no loss of state |

## Scope

**Included**: authentication, public and private lobbies, skill-based matchmaking, game engine (day and night phases, roles, votes), per-channel chat (village, wolves, dead), spectator mode, reconnection, leaderboards and per-role statistics.

**Excluded**: client (web or mobile), in-game payments, advanced AI moderation.

## The game engine

A game follows a state machine. In the diagram, `NUIT` is night, `AUBE` is dawn, `JOUR` is day, `CRÉPUSCULE` is dusk and `TERMINÉE` is finished:

```
LOBBY → DISTRIBUTION → NUIT → AUBE → JOUR → VOTE → CRÉPUSCULE → NUIT … → TERMINÉE
```

Each night is resolved in a fixed order: Cupid (first night only), the seer, the werewolves, then the witch. The server applies the effects (deaths, lovers, potions) at dawn. The game ends as soon as one side meets its victory condition.

The game relies on hidden information: the server is the only one that knows all the roles. Every message sent to a client is filtered according to what that player is allowed to know.

## What changes compared to the course version

| Course version | Full version |
|---|---|
| NestJS monolith | Microservices behind an API Gateway |
| Function calls between modules | gRPC for synchronous calls, Kafka for game events |
| A single WebSocket instance | Socket.io with the Redis adapter |
| Basic roles (wolves, villagers, seer, witch) | Configurable roles, roles added through plugins |
| Docker Compose | Kubernetes, OpenTelemetry, Grafana |

## Stack

NestJS 12, PostgreSQL 16, Redis 7 in cluster mode, Kafka, gRPC, Socket.io, Passport + JWT, Docker and Kubernetes.

## Estimated schedule

About 16 weeks: authentication, lobbies and matchmaking, game engine and roles, WebSocket and reconnection, per-channel chat, spectators, leaderboards, load tests, deployment.
