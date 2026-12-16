---
title: "Parte 4 · Validar los datos"
description: "DTO, class-validator, pipes y gestión de la configuración."
sidebar:
  label: Introducción
  order: 0
---

DTO, class-validator, pipes y gestión de la configuración.

En la parte 3, `@Body()` aceptaba cualquier cosa: el tipo de TypeScript que le dabas era solo una promesa, nunca comprobada. Esta parte cubre ese hueco y evita que un precio negativo o un campo ausente se cuelen hasta tu base de datos.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: DTO para crear una aldea (número de jugadores, roles en juego) y para votar.
- **Marketplace (en tus ejercicios)**: DTO para los productos y sus variantes.

## Lo que vas a hacer

- **a.** Los DTO: dar una forma a lo que recibe `@Body()`.
- **b.** class-validator: comprobar esa forma de verdad, en tiempo de ejecución.
- **c.** Los pipes: el mecanismo general detrás de la validación.
- **d.** Gestionar la configuración: `.env`, `ConfigService`, y validarla también.
- **e. (bonus)** Joi y Zod, otras dos librerías de validación, para situar `class-validator` entre sus alternativas.
- **f. (bonus)** Punto de control: un cuestionario de trece preguntas sobre las partes 0 a 4.
- **g. (bonus)** Proyecto bonus: un mini-dashboard de la NBA, que construyes por tu cuenta con todo lo que has aprendido hasta ahora.
