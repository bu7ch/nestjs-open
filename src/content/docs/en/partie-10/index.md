---
title: "Part 10 · Going to production"
description: "Docker, CI/CD with GitHub Actions, logs, health checks and deployment."
sidebar:
  label: Introduction
  order: 0
---

Docker, CI/CD with GitHub Actions, logs, health checks and deployment.

Your API runs on your machine, with `npm run start:dev`, a `.env` next to it and a database in a container. In production, none of that exists: no `.env` file, no `nest` to recompile, nobody watching the console, and a server that can be stopped at any moment for an update. This part turns your project into something you can **ship**: an image that starts the same way everywhere, that refuses to start if it is misconfigured, that tells you whether it is healthy, that writes logs a machine can read, and that shuts down without cutting players off in the middle of a game. Then we automate: every `git push` runs the tests and builds the image.

As in the rest of the course, everything shown here was actually run: the image sizes, the build times, the error messages and the status codes are the ones we measured.

## What you build

- **Werewolf (in the text)**: a configuration validated for production, a lightweight Docker image that runs without administrator rights, a complete `docker-compose.yml` (API, PostgreSQL, Redis, migrations), health routes, JSON logs with the request ID, a graceful shutdown, and a GitHub Actions workflow that tests and then publishes the image.
- **Marketplace (in your exercises)**: the same move to production, from environment validation all the way to the image published on GitHub's registry, plus a deployment rehearsal.

## What you will do

- **a.** Configure for production: `NODE_ENV`, an environment validated at startup, secrets that are nowhere in the code.
- **b.** A Docker image: multi-stage, lightweight, without `root`, with an efficient cache, and migrations that run without `nest`.
- **c.** The complete Docker Compose setup: the API, PostgreSQL and Redis, started in the right order.
- **d.** Health, logs and graceful shutdown: `/sante` (health), JSON logs, and a `SIGTERM` that lets in-flight requests finish.
- **e.** Continuous integration and delivery with GitHub Actions, and the principle of a deployment.

:::note[What this part assumes]
It builds on the application from parts 5 to 9: `docker-compose.yml`, migrations and `data-source.ts` (part 5), tests with Vitest and a `_test` database (part 6), authentication, `THROTTLE_ACTIF` (the rate-limiting switch) and helmet (part 7), `RequeteIdMiddleware` (the request ID middleware), `ToutesExceptionsFilter` (the catch-all exception filter) and the `/sante` route (part 8), Swagger and `configurerApp` (the function that configures the app, part 9). You need Docker (or Podman, see part 5) and a GitHub account for section e.
:::
