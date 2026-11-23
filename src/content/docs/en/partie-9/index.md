---
title: "Part 9 · Designing a clean API"
description: "OpenAPI documentation, versions, pagination, filters and consistent errors."
sidebar:
  label: Introduction
  order: 0
---

OpenAPI documentation, versions, pagination, filters and consistent errors.

So far, you have built an API that **works**. This part is about one that is **easy to use**: a developer who doesn't know your code should be able to understand it, browse it without it falling apart as the data grows, and not get broken by your next changes. These are design decisions, but each one can be checked with a test.

## What you build

- **Werewolf (in the text)**: the Swagger documentation of the API, a list of villages in two versions (the old one announced as deprecated), paginated, filterable and sortable, a player ranking computed by the database, and validation errors reported field by field.
- **Marketplace (in your exercises)**: a paginated, filterable and sorted product catalog, with its documentation, its version 2 and a vendor ranking.

## What you will do

- **a.** Document with Swagger: documentation generated from your code, and tested.
- **b.** Version your API: change a response without breaking existing clients.
- **c.** Paginate lists, by pages and by cursor.
- **d.** Filter, sort and rank, without ever trusting what the client sends.
- **e.** Consistent, documented errors, and a contract frozen in a file.

:::note[What this part assumes]
It builds on the application from parts 5 to 8: villages and participations in the database (part 5), tests with Vitest and a test database (part 6), authentication and a global guard (part 7), exception filter and `RequeteIdMiddleware` (part 8). The end-to-end tests reuse `configurerApp` and the `_test` database.
:::
