---
title: "b · Marketplace B2B multivendedor"
description: "Pliego de especificaciones de la marketplace en su versión completa."
sidebar:
  order: 2
---

## Objetivos

Construir una plataforma de comercio electrónico B2B en la que vendedores profesionales venden a empresas, con precios negociados, catálogos voluminosos y flujos de aprobación.

| Objetivo | Meta |
|---|---|
| Vendedores activos | 5 000 |
| Compradores activos | 100 000 |
| Referencias por vendedor | Hasta 1 millón |
| Búsqueda | < 200 ms en 10 millones de productos |
| Transacciones al día | 100 000 |

## Alcance

**Incluido**: alta de vendedores con KYC (verificación de identidad), catálogo multivendedor, carrito y pedidos, pagos divididos con Stripe Connect, tarifas B2B y promociones, devoluciones y reembolsos, búsqueda por facetas, opiniones, flujo de aprobación.

**Excluido**: logística (solo la integración de las API de los transportistas), contabilidad avanzada (solo exportación), chat en tiempo real entre vendedor y comprador.

## Qué cambia respecto a la versión del curso

| Versión del curso | Versión completa |
|---|---|
| Monolito NestJS | Monorepo Nx con un servicio por dominio |
| Búsqueda SQL con filtros | Elasticsearch sincronizado por CDC (Debezium) |
| Stock descontado en una transacción | Reservas con bloqueos distribuidos (Redlock) |
| Webhooks de Stripe en modo de prueba | Stripe Connect con reparto del pago y comisión |
| Importación CSV en una cola de tareas | Importación de 100 000 líneas en menos de 5 minutos |

## Stack

NestJS 12 en un monorepo Nx, PostgreSQL 16 con particionado, Elasticsearch 8, Redis 7 y Redlock, RabbitMQ, Debezium, Stripe Connect, S3 y CloudFront.

## Planificación orientativa

Unas 29 semanas: vendedores y autenticación, catálogo e importación, tarifas, stock, pedidos, pagos, búsqueda, opiniones y devoluciones, pruebas de carga, despliegue.
