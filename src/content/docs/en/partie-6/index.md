---
title: "Part 6 · Testing your API"
description: "Unit tests with Vitest, test doubles, end-to-end tests with Supertest, a test database and coverage."
sidebar:
  label: Introduction
  order: 0
---

Unit tests with Vitest, test doubles, end-to-end tests with Supertest, a test database and coverage.

So far, you have been checking your API by hand, with `curl`. That works as long as the project is small. But every new route can break an old one without you noticing, and redoing ten `curl` calls after every change is something you eventually stop doing. An automated test repeats that check for you, with one command, in a few seconds.

## What you build

- **Werewolf (in the text)**: the game engine, written to be tested, along with its tests: role distribution, night resolution, vote counting, win conditions.
- **Marketplace (in your exercises)**: tests for tiered price calculation, order transitions, the product service and the vendors API.

## What you will do

- **a.** Unit tests: testing a single function, with no server and no database.
- **b.** The test module and test doubles: testing a service that depends on others, without their real dependencies.
- **c.** End-to-end tests: sending real HTTP requests to the application, with Supertest.
- **d.** The test database: tests that talk to a real PostgreSQL, without ever touching your real data.
- **e.** Coverage: measuring what your tests run, and understanding what that number does not tell you.

:::note[Vitest, not Jest]
A project created with NestJS 12 uses **Vitest**, a modern testing tool. Many tutorials, and earlier versions of NestJS, use **Jest**. The two look very much alike: `describe`, `it` and `expect` are written the same way. The main difference to remember: `jest.fn()` becomes `vi.fn()`.
:::
