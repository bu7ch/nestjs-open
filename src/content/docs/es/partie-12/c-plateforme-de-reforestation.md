---
title: "c · API de reforestación"
description: "Pliego de especificaciones de una plataforma en la que una llamada a la API hace plantar un árbol de verdad."
sidebar:
  order: 3
---

## El concepto

Empresas y particulares «plantan» o «adoptan» árboles llamando a un endpoint. Una tienda en línea puede, por ejemplo, plantar un árbol con cada pedido, con una sola línea de código.

Cada cliente tiene su clave de API, sus límites de tasa y sus webhooks. Lo que hace original este proyecto: tu backend se convierte en una herramienta de impacto ecológico. Una llamada a la API desencadena una acción real, una plantación.

## Objetivos

| Objetivo | Meta |
|---|---|
| Clientes (empresas y particulares) | 2 000 |
| Solicitudes de plantación al día | 50 000 |
| Respuesta a una solicitud | < 300 ms (la plantación en sí se hace más tarde) |
| Duplicados | Ninguno: un árbol pagado se planta una vez, y solo una |
| Webhooks | Reintentados durante 24 h en caso de fallo |

## Alcance

**Incluido**: cuentas de clientes, claves de API (creación, rotación, revocación), límites de tasa por cliente y por plan, API GraphQL para plantar, adoptar y seguir sus árboles, seguimiento en tiempo real por WebSocket, cola de plantaciones, webhooks firmados, panel de impacto (árboles plantados, CO₂ estimado).

**Excluido**: interfaz web o móvil, pago real (facturación simulada), integración real con viveros.

Los viveros asociados están **simulados**: un pequeño servicio responde tras un retraso, acepta o rechaza la plantación y luego envía una foto y unas coordenadas GPS. No necesitas ningún socio real para hacer el proyecto.

## El ciclo de una plantación

Una plantación sigue una state machine (máquina de estados):

```
DEMANDÉE → EN FILE → CONFIÉE AU PARTENAIRE → PLANTÉE → VÉRIFIÉE
                              ↓
                           REFUSÉE → EN FILE (autre partenaire)
```

La API responde a la solicitud de inmediato, con el estado `DEMANDÉE` («solicitada»). El resto ocurre en una cola de tareas. Con cada cambio de estado, el cliente recibe un webhook y un evento WebSocket.

La regla central: **un árbol pagado = un árbol plantado, una sola vez**. Un cliente puede reenviar la misma petición tras un corte de red. Gracias a una clave de idempotencia, la segunda petición devuelve la plantación ya creada en lugar de crear otra. Sin esta garantía, el contador de árboles que ven los clientes deja de ser correcto.

## Qué reutilizas del curso

Este proyecto no existe en versión sencilla en el curso, pero todas sus piezas están ahí.

| Pieza | Dónde repasarla |
|---|---|
| API GraphQL | Parte 5, sección g |
| Límites de tasa | Parte 7, sección f |
| Claves de API verificadas por un guard | Parte 7, sección c |
| Tiempo real por WebSocket | Parte 11, sección a |
| Canales privados (un cliente solo ve sus árboles) | Parte 11, sección b |
| Cola de tareas para las plantaciones | Parte 11, sección d |
| Webhooks e idempotencia | Parte 11, sección e |

## Stack

NestJS 12, GraphQL (Apollo), PostgreSQL 16, Redis 7 para los límites de tasa y la cola de tareas (BullMQ), Socket.io, Docker Compose.

## Planificación orientativa

Unas 10 semanas: cuentas y claves de API, límites de tasa, API GraphQL, cola de plantación y socio simulado, webhooks firmados y reintentos, seguimiento en tiempo real, panel de impacto, pruebas de carga, despliegue.
