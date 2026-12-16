---
title: "b · B2B-Marktplatz mit vielen Verkäufern"
description: "Lastenheft für den Marktplatz in seiner vollständigen Version."
sidebar:
  order: 2
---

## Ziele

Eine B2B-E-Commerce-Plattform bauen, auf der gewerbliche Verkäufer an Unternehmen verkaufen, mit ausgehandelten Preisen, umfangreichen Katalogen und Freigabe-Workflows.

| Ziel | Zielwert |
|---|---|
| Aktive Verkäufer | 5.000 |
| Aktive Käufer | 100.000 |
| Artikel pro Verkäufer | Bis zu 1 Million |
| Suche | < 200 ms über 10 Millionen Produkte |
| Transaktionen pro Tag | 100.000 |

## Umfang

**Enthalten**: Verkäufer-Onboarding mit KYC (Identitätsprüfung), Katalog mit vielen Verkäufern, Warenkorb und Bestellungen, aufgeteilte Zahlungen mit Stripe Connect, B2B-Preisgestaltung und Aktionen, Rücksendungen und Erstattungen, Facettensuche, Bewertungen, Freigabe-Workflow.

**Nicht enthalten**: Logistik (nur Anbindung der APIs von Versanddienstleistern), erweiterte Buchhaltung (nur Export), Echtzeit-Chat zwischen Verkäufer und Käufer.

## Was sich gegenüber der Kursversion ändert

| Kursversion | Vollständige Version |
|---|---|
| NestJS-Monolith | Nx-Monorepo mit einem Service pro Domäne |
| SQL-Suche mit Filtern | Elasticsearch, synchronisiert per CDC (Debezium) |
| Bestand, in einer Transaktion verringert | Reservierungen mit verteilten Sperren (Redlock) |
| Stripe-Webhooks im Testmodus | Stripe Connect mit Aufteilung der Zahlung und Provision |
| CSV-Import über eine Job-Queue | Import von 100.000 Zeilen in weniger als 5 Minuten |

## Stack

NestJS 12 im Nx-Monorepo, PostgreSQL 16 mit Partitionierung, Elasticsearch 8, Redis 7 und Redlock, RabbitMQ, Debezium, Stripe Connect, S3 und CloudFront.

## Grober Zeitplan

Etwa 29 Wochen: Verkäufer und Authentifizierung, Katalog und Import, Preisgestaltung, Bestand, Bestellungen, Zahlungen, Suche, Bewertungen und Rücksendungen, Lasttests, Deployment.
