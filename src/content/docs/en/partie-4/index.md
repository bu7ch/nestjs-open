---
title: "Part 4 · Validating data"
description: "DTOs, class-validator, pipes and configuration management."
sidebar:
  label: Introduction
  order: 0
---

DTOs, class-validator, pipes and configuration management.

In part 3, `@Body()` accepted anything: the TypeScript type you gave it was only a promise, never checked. This part fills that gap — and keeps a negative price or a missing field from slipping all the way to your database.

## What you build

- **Werewolf (in the text)**: DTOs to create a village (number of players, roles in play) and to vote.
- **Marketplace (in your exercises)**: DTOs for products and their variants.

## What you'll do

- **a.** DTOs: giving a shape to what `@Body()` receives.
- **b.** class-validator: actually checking that shape, at runtime.
- **c.** Pipes: the general mechanism behind validation.
- **d.** Managing configuration: `.env`, `ConfigService`, and validating it too.
- **e. (bonus)** Joi and Zod, two other validation libraries — to place `class-validator` among its alternatives.
- **f. (bonus)** Checkpoint: a thirteen-question quiz on parts 0 to 4.
- **g. (bonus)** Bonus project: a mini NBA dashboard, to build on your own with everything you've learned so far.
