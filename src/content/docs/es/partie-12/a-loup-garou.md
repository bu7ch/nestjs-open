---
title: "a · Hombres Lobo multijugador"
description: "Pliego de especificaciones del juego de Hombres Lobo en línea en su versión completa."
sidebar:
  order: 1
---

## Objetivos

Construir un backend escalable para un juego de Hombres Lobo en línea, capaz de soportar 10 000 jugadores conectados a la vez, repartidos en cientos de aldeas.

| Objetivo | Meta |
|---|---|
| Latencia de red | < 100 ms (p95) |
| Conexiones WebSocket por instancia | 10 000 |
| Escalabilidad | Horizontal (microservicios) |
| Información oculta | Ningún rol ni acción secreta se filtra a un cliente no autorizado |
| Reconexión | Transparente, sin pérdida de estado |

## Alcance

**Incluido**: autenticación, salas públicas y privadas, matchmaking por nivel, motor de juego (fases de día y de noche, roles, votaciones), chat por canal (aldea, lobos, muertos), modo espectador, reconexión, clasificaciones y estadísticas por rol.

**Excluido**: cliente (web o móvil), pagos dentro del juego, moderación avanzada con IA.

## El motor de juego

Una partida sigue una máquina de estados:

```
LOBBY → DISTRIBUTION → NUIT → AUBE → JOUR → VOTE → CRÉPUSCULE → NUIT … → TERMINÉE
```

Cada noche se resuelve en un orden fijo: Cupido (solo la primera noche), la vidente, los hombres lobo y, por último, la bruja. El servidor aplica los efectos (muertes, enamorados, pociones) al amanecer. La partida termina en cuanto un bando cumple su condición de victoria.

El juego se basa en la información oculta: el servidor es el único que conoce todos los roles. Cada mensaje enviado a un cliente se filtra según lo que ese jugador tiene derecho a saber.

## Qué cambia respecto a la versión del curso

| Versión del curso | Versión completa |
|---|---|
| Monolito NestJS | Microservicios detrás de una API Gateway |
| Llamadas a funciones entre módulos | gRPC en modo síncrono, Kafka para los eventos de la partida |
| Una instancia WebSocket | Socket.io con el adaptador de Redis |
| Roles básicos (lobos, aldeanos, vidente, bruja) | Roles configurables, con nuevos roles añadidos mediante plugins |
| Docker Compose | Kubernetes, OpenTelemetry, Grafana |

## Stack

NestJS 12, PostgreSQL 16, Redis 7 en clúster, Kafka, gRPC, Socket.io, Passport + JWT, Docker y Kubernetes.

## Planificación orientativa

Unas 16 semanas: autenticación, salas y matchmaking, motor de juego y roles, WebSocket y reconexión, chat por canal, espectadores, clasificaciones, pruebas de carga, despliegue.
