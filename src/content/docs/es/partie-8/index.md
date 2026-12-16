---
title: "Parte 8 · El ciclo de vida de una petición"
description: "Middleware, guards, interceptors, pipes y filtros de excepciones: qué se ejecuta, cuándo y por qué."
sidebar:
  label: Introducción
  order: 0
---

Middleware, guards, interceptors, pipes y filtros de excepciones: qué se ejecuta, cuándo y por qué.

Ya has conocido la mayoría de estas piezas, una por una: los pipes en la parte 4, los guards en la parte 7, un filtro de excepciones implícito en cada `NotFoundException`. Esta parte las pone **una al lado de otra**. Saber en qué orden se ejecutan explica comportamientos que, de lo contrario, sorprenden: por qué un guard ve un `:id` que todavía no se ha validado, por qué un interceptor no tiene un «después» cuando la ruta falla, por qué un error lanzado por un middleware sale de todos modos con el formato correcto.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: un middleware que identifica cada petición, unos guards «es el momento adecuado» y «estás vivo» (y lobo, si la acción lo exige), un interceptor que oculta el rol de los demás jugadores, y un filtro que unifica los errores.
- **Marketplace (en tus ejercicios)**: un guard que aísla los datos de cada vendedor, un interceptor que oculta los campos internos, un filtro de errores.

## Lo que vas a hacer

- **a.** El ciclo de vida: el orden exacto de las capas, demostrado con un test.
- **b.** Los middlewares: identificar cada petición y dejar constancia de ella en los logs.
- **c.** Los guards de juego: autorizar una acción según la fase, el jugador y su rol.
- **d.** Los interceptors: transformar una respuesta, limitar un tiempo de ejecución.
- **e.** Los filtros de excepciones: un formato de error único, y errores de base de datos traducidos de una vez por todas.

:::note[Lo que esta parte da por hecho]
Se apoya en la aplicación de las partes 5 a 7: aldeas y participaciones en la base de datos (parte 5), tests con Vitest y base de datos de prueba (parte 6), autenticación y guard global `AuthGuard` (parte 7). Los tests de extremo a extremo reutilizan la función `configurerApp` y la base `_test`.
:::
