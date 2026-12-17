---
title: "d · CRM for freelancers"
description: "Specifications for a lightweight CRM, designed for a person who works alone."
sidebar:
  order: 4
---

## The concept

A lightweight, opinionated CRM (customer relationship management tool) made for freelancers: clients, a pipeline of prospects, PDF invoices, a dashboard and revenue goals.

Traditional CRMs are designed for sales teams: too many fields, too many screens, too many settings for a single person. Here, you choose a minimal workflow and own it. The project trains you to make architecture decisions, and to justify them.

## Goals

| Goal | Target |
|---|---|
| Users | 1 account = 1 freelancer, no data shared between accounts |
| Generating a PDF invoice | < 2 s |
| Invoice numbering | Continuous, with no gaps and no duplicates |
| Transactional emails | Sent in the background, never during the request |
| Dashboard | < 300 ms, even with 5 years of invoices |

## Scope

**Included**: sign-up and login, client records, pipeline of prospects (lead → quote sent → won or lost), quotes and invoices with PDF generation, sending by email, reminders for unpaid invoices, dashboard (revenue, overdue invoices, conversion rate) and a monthly revenue goal.

**Excluded**: web or mobile interface, teamwork and roles, online payment, accounting (CSV export only).

## The workflow

In the diagram, `PROSPECT` is a prospect, `DEVIS ENVOYÉ` is quote sent, `GAGNÉ` is won, `FACTURE ÉMISE` is invoice issued, `PAYÉE` is paid, `PERDU` is lost, `EN RETARD` is overdue and `RELANCE` is reminder:

```
PROSPECT → DEVIS ENVOYÉ → GAGNÉ → FACTURE ÉMISE → PAYÉE
                ↓                       ↓
              PERDU                 EN RETARD → RELANCE
```

A prospect who is won becomes a client. Their quote turns into an invoice in a single call. An issued invoice can no longer be changed: to fix a mistake, you issue a credit note. It's a legal requirement in many countries, and a good opportunity to protect your data with business rules.

## The deliberate decisions

An opinionated product makes choices on the user's behalf. Write down each decision and its reason in a `DECISIONS.md` file in the repository. For example:

- a single user per account: no roles, so no role guard to maintain;
- a pipeline with fixed steps, not configurable;
- a single currency per account;
- modules per domain (`auth`, `clients`, `leads`, `facturation` (billing), `statistiques` (statistics)), which never read another module's tables directly.

## What you reuse from the course

| Building block | Where to review it |
|---|---|
| Modules per domain | Part 3, section c |
| Prisma | Part 5, section f |
| Login and tokens | Part 7, section b |
| Guards that validate tokens | Part 7, section c |
| Each freelancer only sees their own data | Part 7, section d |
| Paginating lists | Part 9, section c |
| Sending emails through a job queue | Part 11, section d |

Two concepts are new: generating a PDF on the server (with a library like PDFKit, or a headless browser like Playwright), and sending transactional emails with a dedicated service (Resend, Postmark, Brevo…).

## Stack

NestJS 12, Prisma, PostgreSQL hosted on NeonDB, PDFKit or Playwright, a transactional email service, Redis 7 and BullMQ for background sending.

## Estimated schedule

About 8 weeks: authentication, clients, pipeline of prospects, quotes and invoices, PDF generation, emails and reminders, dashboard and goals, deployment.
