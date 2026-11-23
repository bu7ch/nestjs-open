---
title: "Part 11 · Going further"
description: "Real time with WebSockets, timers that survive a restart, job queues and webhooks."
sidebar:
  label: Introduction
  order: 0
---

Real time with WebSockets, timers that survive a restart, job queues and webhooks.

So far, your API only spoke when someone asked it a question: a request comes in, a response goes out. An online Werewolf game needs more. The server must **notify** players when night falls, without waiting for them to ask. It must count down the time of a phase, even if it gets restarted halfway through. And it must accept messages sent by services other than your own clients. Each of these capabilities opens a new way to let information reach someone who shouldn't see it: that is the thread running through this part.

## What you build

- **Werewolf (in the text)**: a village chat during the day, a private wolves' chat at night, where the dead stay silent and no secret leaks, a reconnection that catches up on what you missed, phases that switch on their own at the set time, even after a restart, the end-of-game recap sent in the background, and a signed "premium pass" webhook processed exactly once.
- **Marketplace (in your exercises)**: orders pushed to the vendor in real time, through an authenticated WebSocket, automatic cancellation of unpaid orders, a CSV catalog import running in a job queue, and a signed, idempotent payment webhook.

## What you will do

- **a.** Real time with WebSockets: a gateway, one room per village, typed events.
- **b.** Private, authenticated channels: the token verified at connection time, the wolves' chat, the dead, and reconnection.
- **c.** Phases and timers: delayed jobs in Redis with BullMQ, which you cancel, reschedule, and which survive a restart.
- **d.** Job queues in general: producer and consumer, retries, permanent failure, duplicates. *Bonus.*
- **e.** Webhooks and idempotency: verifying a signature, deduplicating, replaying. *Bonus.*

Sections **d** and **e** are **bonuses**: their exercises are not required to finish the part. Section c already teaches you enough BullMQ for the rest of the course.

:::note[What this part assumes]
It builds on the application from parts 5 to 10: villages and participations in the database (part 5), tests with Vitest and a test database (part 6), JWT authentication and the global `AuthGuard` guard (part 7), the exception filter and game rules (part 8), and the **Redis** service of your `docker-compose.yml` (part 10), which sections c and d need. The end-to-end tests reuse `configurerApp` and the `_test` database, and need Redis, as they have since part 10.
:::
