---
title: "a · Werwolf im Mehrspielermodus"
description: "Lastenheft für das Online-Werwolf-Spiel in seiner vollständigen Version."
sidebar:
  order: 1
---

## Ziele

Ein skalierbares Backend für ein Online-Werwolf-Spiel bauen, das 10.000 gleichzeitig verbundene Spieler verkraftet, verteilt auf Hunderte von Dörfern.

| Ziel | Zielwert |
|---|---|
| Netzwerklatenz | < 100 ms (p95) |
| WebSocket-Verbindungen pro Instanz | 10.000 |
| Skalierbarkeit | Horizontal (Microservices) |
| Verborgene Information | Keine Rolle und keine geheime Aktion gelangt an einen unberechtigten Client |
| Wiederverbindung | Unbemerkt, ohne Verlust des Zustands |

## Umfang

**Enthalten**: Authentifizierung, öffentliche und private Lobbys, Matchmaking nach Spielstärke, Spiel-Engine (Tag- und Nachtphasen, Rollen, Abstimmungen), Chat nach Kanal (Dorf, Werwölfe, Tote), Zuschauermodus, Wiederverbindung, Ranglisten und Statistiken pro Rolle.

**Nicht enthalten**: Client (Web oder Mobil), Käufe im Spiel, erweiterte Moderation durch KI.

## Die Spiel-Engine

Eine Spielrunde folgt einem Zustandsautomaten (State Machine):

```
LOBBY → DISTRIBUTION → NUIT → AUBE → JOUR → VOTE → CRÉPUSCULE → NUIT … → TERMINÉE
```

Jede Nacht läuft in einer festen Reihenfolge ab: Amor (nur in der ersten Nacht), die Seherin, die Werwölfe, dann die Hexe. Im Morgengrauen wendet der Server die Wirkungen an (Tote, Liebespaar, Tränke). Die Spielrunde endet, sobald eine Seite ihre Siegbedingung erfüllt.

Das Spiel lebt von verborgener Information: Nur der Server kennt alle Rollen. Jede Nachricht an einen Client wird danach gefiltert, was dieser Spieler wissen darf.

## Was sich gegenüber der Kursversion ändert

| Kursversion | Vollständige Version |
|---|---|
| NestJS-Monolith | Microservices hinter einem API-Gateway |
| Funktionsaufrufe zwischen Modulen | gRPC für synchrone Aufrufe, Kafka für die Events der Spielrunde |
| Eine WebSocket-Instanz | Socket.io mit dem Redis-Adapter |
| Grundrollen (Werwölfe, Dorfbewohner, Seherin, Hexe) | Konfigurierbare Rollen, neue Rollen per Plugin |
| Docker Compose | Kubernetes, OpenTelemetry, Grafana |

## Stack

NestJS 12, PostgreSQL 16, Redis 7 im Cluster, Kafka, gRPC, Socket.io, Passport + JWT, Docker und Kubernetes.

## Grober Zeitplan

Etwa 16 Wochen: Authentifizierung, Lobbys und Matchmaking, Spiel-Engine und Rollen, WebSocket und Wiederverbindung, Chat nach Kanal, Zuschauer, Ranglisten, Lasttests, Deployment.
