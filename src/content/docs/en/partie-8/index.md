---
title: "Part 8 · The request lifecycle"
description: "Middleware, guards, interceptors, pipes and exception filters: who runs when, and why."
sidebar:
  label: Introduction
  order: 0
---

Middleware, guards, interceptors, pipes and exception filters: who runs when, and why.

You have already met most of these building blocks, one at a time: pipes in part 4, guards in part 7, and an implicit exception filter behind every `NotFoundException`. This part puts them **side by side**. Knowing the order they run in explains behaviors that would otherwise be surprising: why a guard sees an `:id` that has not been validated yet, why an interceptor has no "after" when the route fails, why an error thrown by a middleware still comes out in the right format.

## What you build

- **Werewolf (in the text)**: a middleware that identifies each request, "it's the right time" and "you're alive" guards (and werewolf, if the action requires it), an interceptor that hides the other players' roles, and a filter that makes errors uniform.
- **Marketplace (in your exercises)**: a guard that isolates each vendor's data, an interceptor that hides internal fields, an error filter.

## What you will do

- **a.** The lifecycle: the exact order of the layers, proven by a test.
- **b.** Middlewares: identify and log every request.
- **c.** Game guards: allow an action depending on the phase, the player and their role.
- **d.** Interceptors: transform a response, cap an execution time.
- **e.** Exception filters: a single error format, and database errors translated once and for all.

:::note[What this part assumes]
It builds on the application from parts 5 to 7: villages and participations in the database (part 5), tests with Vitest and a test database (part 6), authentication and the global `AuthGuard` (part 7). The end-to-end tests reuse the `configurerApp` function (the app setup function) and the `_test` database.
:::
