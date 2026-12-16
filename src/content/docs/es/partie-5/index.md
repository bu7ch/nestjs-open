---
title: "Parte 5 · Base de datos"
description: "PostgreSQL, un ORM, las relaciones, las migraciones y los datos de prueba."
sidebar:
  label: Introducción
  order: 0
---

PostgreSQL, un ORM, las relaciones, las migraciones y los datos de prueba.

Hasta ahora, tus datos vivían en arrays en memoria: al primer reinicio del servidor, todo desaparecía. Esta parte los guarda en una base de datos de verdad, que sobrevive a los reinicios y que puede hacer cumplir reglas que tu código por sí solo no garantiza.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: las tablas `utilisateurs` (usuarios), `villages` (aldeas) y `participations` (el rol de un jugador en una aldea, vivo o muerto).
- **Marketplace (en tus ejercicios)**: las tablas `vendeurs` (vendedores), `produits` (productos), `variantes`, `commandes` (pedidos) y `lignes_commande` (líneas de pedido). Los productos de la parte 4 salen de la memoria, y sus variantes se convierten en una tabla de verdad.

## Lo que vas a hacer

- **a.** PostgreSQL y TypeORM: arrancar una base de datos con Docker, conectarte a ella, escribir una primera entidad.
- **b.** El repositorio: crear, leer, modificar y eliminar, de verdad.
- **c.** Las relaciones: conectar tablas entre sí, y lo que la base de datos no te deja hacer.
- **d.** Las migraciones: hacer evolucionar el esquema sin perder los datos.
- **e.** Los datos de prueba: un script que llena la base de datos cuando lo necesites.
- **f. (bonus)** Prisma, otro ORM, para situar TypeORM entre sus alternativas.
- **g. (bonus)** GraphQL, una forma de exponer tu API distinta de REST.
