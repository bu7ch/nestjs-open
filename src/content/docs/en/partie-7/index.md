---
title: "Part 7 · Authentication"
description: "Password hashing, JWT, guards, roles, refresh tokens, rate limiting, and two alternatives: Passport and Clerk."
sidebar:
  label: Introduction
  order: 0
---

Password hashing, JWT, guards, roles, refresh tokens, rate limiting, and two alternatives: Passport and Clerk.

So far, your API answers to anyone. Any visitor can create a village, list the players or edit a product. This part makes you ask two separate questions, which you must not mix up:

- **Who are you?** This is **authentication**: proving your identity, with a password.
- **What are you allowed to do?** This is **authorization**: a player can't delete a village, and a vendor can't edit another vendor's products.

## What you build

- **Werewolf (in the text)**: player sign-up and login, JWT tokens and how they get renewed, the `joueur` (player) and `admin` roles, and the rule that you can only join a village as yourself.
- **Marketplace (in your exercises)**: buyer, vendor and admin accounts, with a vendor who can only edit their own products.

## What you will do

- **a.** Hash passwords: never store a password, only its hash.
- **b.** Sign-up and login: issue a JWT token, and understand what it contains.
- **c.** Protect routes: a guard that checks the token across the whole application.
- **d.** Roles and ownership: authorize based on who you are, and on what belongs to you.
- **e.** The refresh token: short-lived tokens that can be renewed and revoked.
- **f.** Protect against abuse: limit login attempts, security headers and CORS.
- **g. (bonus)** Passport, the most widely used authentication library around NestJS.
- **h. (bonus)** Clerk, a service that handles authentication for you.

:::caution[Security can't be patched in afterward]
This part teaches you the mechanisms, not how to become a security expert. In a real project, rely on proven libraries (as we do here) rather than reinventing a mechanism, and have anything that touches authentication reviewed.
:::
