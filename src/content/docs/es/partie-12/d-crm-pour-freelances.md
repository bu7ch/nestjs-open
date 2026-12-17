---
title: "d · CRM para freelances"
description: "Pliego de especificaciones de un CRM ligero, pensado para una persona que trabaja sola."
sidebar:
  order: 4
---

## El concepto

Un CRM (herramienta de gestión de la relación con los clientes) ligero y con opiniones propias, hecho para freelances: clientes, pipeline de prospectos, facturas en PDF, panel de control y objetivos de ingresos.

Los CRM clásicos están pensados para equipos comerciales: demasiados campos, demasiadas pantallas, demasiados ajustes para una sola persona. Aquí se elige un flujo de trabajo mínimo y se asume. El proyecto te entrena a tomar decisiones de arquitectura, y a justificarlas.

## Objetivos

| Objetivo | Meta |
|---|---|
| Usuarios | 1 cuenta = 1 freelance, sin compartir datos entre cuentas |
| Generación de una factura PDF | < 2 s |
| Numeración de las facturas | Continua, sin huecos ni duplicados |
| Emails transaccionales | Enviados en segundo plano, nunca durante la petición |
| Panel de control | < 300 ms, incluso con 5 años de facturas |

## Alcance

**Incluido**: registro e inicio de sesión, fichas de clientes, pipeline de prospectos (lead → presupuesto enviado → ganado o perdido), presupuestos y facturas con generación de PDF, envío por email, recordatorios de facturas impagadas, panel de control (facturación, facturas vencidas, tasa de conversión) y objetivo de ingresos mensual.

**Excluido**: interfaz web o móvil, trabajo en equipo y roles, pago en línea, contabilidad (solo exportación CSV).

## El flujo de trabajo

```
PROSPECT → DEVIS ENVOYÉ → GAGNÉ → FACTURE ÉMISE → PAYÉE
                ↓                       ↓
              PERDU                 EN RETARD → RELANCE
```

Un prospecto ganado se convierte en cliente. Su presupuesto se transforma en factura con una sola llamada. Una factura emitida ya no se modifica: para corregir un error, se emite una factura rectificativa. Es una obligación legal en muchos países, y una buena ocasión para proteger tus datos con reglas de negocio.

## Las decisiones asumidas

Un producto con opiniones propias toma decisiones en lugar del usuario. Escribe cada decisión y su motivo en un archivo `DECISIONS.md` del repositorio. Por ejemplo:

- un solo usuario por cuenta: sin roles, así que no hay ningún guard de roles que mantener;
- un pipeline con etapas fijas, no configurables;
- una sola moneda por cuenta;
- módulos por dominio (`auth`, `clients`, `leads`, `facturation`, `statistiques`), que nunca leen directamente las tablas de otro módulo.

## Qué reutilizas del curso

| Pieza | Dónde repasarla |
|---|---|
| Módulos por dominio | Parte 3, sección c |
| Prisma | Parte 5, sección f |
| Inicio de sesión y tokens | Parte 7, sección b |
| Guards que validan los tokens | Parte 7, sección c |
| Cada freelance solo ve sus datos | Parte 7, sección d |
| Paginación de las listas | Parte 9, sección c |
| Envío de los emails en una cola de tareas | Parte 11, sección d |

Hay dos nociones nuevas: generar un PDF en el servidor (con una biblioteca como PDFKit, o con un navegador sin interfaz como Playwright) y enviar emails transaccionales con un servicio especializado (Resend, Postmark, Brevo…).

## Stack

NestJS 12, Prisma, PostgreSQL alojado en NeonDB, PDFKit o Playwright, un servicio de emails transaccionales, Redis 7 y BullMQ para el envío en segundo plano.

## Planificación orientativa

Unas 8 semanas: autenticación, clientes, pipeline de prospectos, presupuestos y facturas, generación de PDF, emails y recordatorios, panel de control y objetivos, despliegue.
