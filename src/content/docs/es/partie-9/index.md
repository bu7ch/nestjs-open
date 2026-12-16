---
title: "Parte 9 · Diseñar una API limpia"
description: "Documentación OpenAPI, versiones, paginación, filtros y errores coherentes."
sidebar:
  label: Introducción
  order: 0
---

Documentación OpenAPI, versiones, paginación, filtros y errores coherentes.

Hasta ahora has construido una API que **funciona**. Esta parte trata de una API que además sea **fácil de usar**: un desarrollador que no conoce tu código debe poder entenderla, recorrerla sin que se venga abajo cuando crecen los datos, y no sufrir roturas con tus próximos cambios. Son decisiones de diseño, pero cada una se comprueba con un test.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: la documentación Swagger de la API, una lista de aldeas en dos versiones (la antigua anunciada como obsoleta), paginada, filtrable y ordenable, una clasificación de los jugadores calculada por la base de datos, y errores de validación campo por campo.
- **Marketplace (en tus ejercicios)**: un catálogo de productos paginado, filtrable y ordenado, con su documentación, su versión 2 y una clasificación de los vendedores.

## Lo que vas a hacer

- **a.** Documentar con Swagger: una documentación generada a partir de tu código, y probada.
- **b.** Versionar tu API: cambiar una respuesta sin romper los clientes existentes.
- **c.** Paginar las listas, por páginas y por cursor.
- **d.** Filtrar, ordenar y clasificar, sin confiar nunca en lo que envía el cliente.
- **e.** Errores coherentes, documentados, y un contrato fijado en un archivo.

:::note[Lo que esta parte da por hecho]
Se apoya en la aplicación de las partes 5 a 8: aldeas y participaciones en la base de datos (parte 5), tests con Vitest y base de datos de prueba (parte 6), autenticación y guard global (parte 7), filtro de excepciones y `RequeteIdMiddleware` (parte 8). Los tests de extremo a extremo reutilizan `configurerApp` y la base `_test`.
:::
