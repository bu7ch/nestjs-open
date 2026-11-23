---
title: "Part 5 · Databases"
description: "PostgreSQL, an ORM, relationships, migrations and test data."
sidebar:
  label: Introduction
  order: 0
---

PostgreSQL, an ORM, relationships, migrations and test data.

So far, your data has lived in in-memory arrays: the first time the server restarted, everything disappeared. This part moves it into a real database, which survives restarts and can enforce rules that your code alone can't guarantee.

## What you build

- **Werewolf (in the text)**: the `utilisateurs` (users), `villages` and `participations` tables (a player's role in a village, alive or dead).
- **Marketplace (in your exercises)**: the `vendeurs` (vendors), `produits` (products), `variantes` (variants), `commandes` (orders) and `lignes_commande` (order lines) tables. The products from part 4 leave memory, and their variants become a real table.

## What you will do

- **a.** PostgreSQL and TypeORM: start a database with Docker, connect to it, write a first entity.
- **b.** The repository: create, read, update and delete, for real.
- **c.** Relationships: link tables together, and see what the database refuses to let you do.
- **d.** Migrations: evolve the schema without losing data.
- **e.** Test data: a script that fills the database on demand.
- **f. (bonus)** Prisma, another ORM, to place TypeORM among its alternatives.
- **g. (bonus)** GraphQL, another way to expose your API besides REST.
