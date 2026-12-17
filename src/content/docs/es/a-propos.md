---
title: "Acerca del curso"
description: "Requisitos previos, organización y funcionamiento de los ejercicios."
---

## A quién va dirigido este curso

Este curso parte de cero en lo que respecta al backend. Solo supone que conoces las bases de la programación: variables, condiciones, bucles y funciones, en cualquier lenguaje.

## Cómo está organizado

El curso está dividido en partes. Cada parte se divide en secciones, y la mayoría de las secciones terminan con una serie de ejercicios numerados (3.1, 3.2…).

Dos proyectos avanzan en paralelo, de la parte 3 a la parte 11:

- **En el texto del curso**, construimos el backend de un juego de Hombres Lobo en línea: aldeas, reparto de roles, alternancia del día y la noche, votaciones, poderes de los roles especiales y chat.
- **En los ejercicios**, tú construyes una marketplace B2B: vendedores, catálogo, carrito y pedidos.

Los dos proyectos usan los mismos conceptos, pero en dominios distintos. No podrás copiar y pegar: tendrás que entender para trasladar lo aprendido.

Las partes 0 a 2 sientan las bases con pequeños ejercicios independientes.

## Las secciones bonus

Algunas secciones están marcadas como «bonus» en la introducción de su parte. Presentan una alternativa a lo que acabas de aprender (Joi y Zod, Prisma, GraphQL, Passport, Clerk) o un proyecto adicional: el mini-dashboard de la NBA de la parte 4, sobre un tercer tema, que construyes por tu cuenta para comprobar que lo has asimilado todo.

Puedes saltártelas sin perder nada para lo que sigue. Sus ejercicios están numerados como los demás y cuentan en tu total de ejercicios completados, pero **no** son obligatorios para terminar una parte.

## Los proyectos finales

La parte 12 retoma estos dos proyectos en su versión completa, con especificaciones profesionales: microservicios, colas de mensajes, tiempo real a gran escala, pagos. Cuando llegues a ella ya conocerás el dominio, porque lo habrás construido en versión sencilla.

También propone dos proyectos nuevos y más cortos: una API de reforestación, donde una llamada a la API hace plantar un árbol, y un CRM ligero para freelancers.

## Entregar los ejercicios

Un repositorio de ejercicios, `nestjs-open-exercices`, contiene un proyecto NestJS vacío y los tests de los ejercicios. Haces un fork, haces en él los ejercicios de las partes 1 y 2 en sus carpetas `partie-1/` y `partie-2/`, luego construyes en él tu marketplace a lo largo de las partes y compruebas el resultado con `npm run test:partie-N` (por ejemplo, `npm run test:partie-3`). GitHub Actions vuelve a ejecutar los mismos tests en cada push a tu fork.

Los tests comprueban el comportamiento de tu API y la estructura que piden los ejercicios, no tu estilo. Los ejercicios «manuales» (instalar algo, leer un mensaje de error, romper algo a propósito) no tienen tests: los marcas tú mismo en el sitio. El repositorio también contiene, para cada parte cubierta, una solución que GitHub Actions comprueba en cada cambio: demuestra que los ejercicios se pueden hacer y te saca del apuro una vez que lo has intentado. Está guardada aparte, para que no la leas por casualidad: `npm run solution 5` copia la de la parte 5 junto a tu código, y `npm run reprendre 6` («retomar») prepara tu proyecto para empezar la parte 6. Para comprobar un solo ejercicio, ejecuta `npm run exo 5.7`.

El repositorio sigue la redacción del curso: a día de hoy, los tests cubren las **partes 3 a 11**. A partir de la parte 5, los tests necesitan PostgreSQL, y a partir de la parte 10, Redis: `docker compose up -d` (o Podman) arranca los dos, los del repositorio.
