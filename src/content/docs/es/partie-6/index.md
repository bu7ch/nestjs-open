---
title: "Parte 6 · Probar tu API"
description: "Tests unitarios con Vitest, dobles de prueba, tests de extremo a extremo con Supertest, base de datos de test y cobertura."
sidebar:
  label: Introducción
  order: 0
---

Tests unitarios con Vitest, dobles de prueba, tests de extremo a extremo con Supertest, base de datos de test y cobertura.

Hasta ahora comprobabas tu API a mano, con `curl`. Funciona mientras el proyecto es pequeño. Pero cada ruta nueva puede romper una antigua sin que te des cuenta, y repetir diez `curl` después de cada cambio es algo que acabas dejando de hacer. Un test automático repite esa comprobación por ti, con un solo comando, en unos segundos.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: el motor del juego, escrito para poder probarlo, con sus tests: reparto de roles, resolución de la noche, recuento de los votos, condiciones de victoria.
- **Marketplace (en tus ejercicios)**: los tests del cálculo de precios por tramos, de las transiciones de los pedidos, del servicio de productos y de la API de vendedores.

## Lo que vas a hacer

- **a.** Los tests unitarios: probar una sola función, sin servidor ni base de datos.
- **b.** El módulo de test y los dobles de prueba: probar un servicio que depende de otros, sin sus dependencias reales.
- **c.** Los tests de extremo a extremo: enviar peticiones HTTP reales a la aplicación, con Supertest.
- **d.** La base de datos de test: tests que hablan con un PostgreSQL real, sin tocar nunca tus datos de verdad.
- **e.** La cobertura: medir lo que ejecutan tus tests, y entender lo que esa cifra no dice.

:::note[Vitest, no Jest]
Un proyecto creado con NestJS 12 usa **Vitest**, una herramienta de test moderna. Muchos tutoriales, y las versiones anteriores de NestJS, usan **Jest**. Los dos se parecen mucho: `describe`, `it` y `expect` se escriben igual. La principal diferencia que debes recordar: `jest.fn()` se convierte en `vi.fn()`.
:::
