---
title: "d · CRM für Freelancer"
description: "Lastenheft für ein schlankes CRM, gedacht für eine Person, die allein arbeitet."
sidebar:
  order: 4
---

## Das Konzept

Ein schlankes, meinungsstarkes CRM (Werkzeug zur Verwaltung von Kundenbeziehungen) für Freelancer: Kunden, Pipeline für Interessenten, Rechnungen als PDF, Dashboard und Umsatzziele.

Klassische CRMs sind für Vertriebsteams gedacht: zu viele Felder, zu viele Bildschirme, zu viele Einstellungen für eine einzelne Person. Hier entscheiden wir uns bewusst für einen minimalen Arbeitsablauf und stehen dazu. Das Projekt trainiert dich darin, Architekturentscheidungen zu treffen und sie zu begründen.

## Ziele

| Ziel | Zielwert |
|---|---|
| Nutzer | 1 Konto = 1 Freelancer, keine gemeinsamen Daten zwischen Konten |
| Erzeugen einer PDF-Rechnung | < 2 s |
| Rechnungsnummern | Fortlaufend, ohne Lücke und ohne Duplikat |
| Transaktions-E-Mails | Im Hintergrund verschickt, nie während der Anfrage |
| Dashboard | < 300 ms, auch mit Rechnungen aus 5 Jahren |

## Umfang

**Enthalten**: Registrierung und Anmeldung, Kundenkarteien, Pipeline für Interessenten (Lead → Angebot verschickt → gewonnen oder verloren), Angebote und Rechnungen mit PDF-Erzeugung, Versand per E-Mail, Mahnungen für unbezahlte Rechnungen, Dashboard (Umsatz, überfällige Rechnungen, Konversionsrate) und monatliches Umsatzziel.

**Nicht enthalten**: Web- oder Mobil-Oberfläche, Teamarbeit und Rollen, Online-Bezahlung, Buchhaltung (nur CSV-Export).

## Der Arbeitsablauf

```
PROSPECT → DEVIS ENVOYÉ → GAGNÉ → FACTURE ÉMISE → PAYÉE
                ↓                       ↓
              PERDU                 EN RETARD → RELANCE
```

Ein gewonnener Interessent wird zum Kunden. Sein Angebot wird mit einem einzigen Aufruf zur Rechnung. Eine ausgestellte Rechnung lässt sich nicht mehr ändern: Um einen Fehler zu korrigieren, stellt man eine Gutschrift aus. In vielen Ländern ist das gesetzlich vorgeschrieben, und es ist eine gute Gelegenheit, deine Daten mit Geschäftsregeln zu schützen.

## Die bewussten Entscheidungen

Ein meinungsstarkes Produkt trifft Entscheidungen anstelle des Nutzers. Schreib jede Entscheidung und ihre Begründung in eine Datei `DECISIONS.md` im Repository. Zum Beispiel:

- nur ein Nutzer pro Konto: keine Rollen, also kein Rollen-Guard, den man pflegen muss;
- eine Pipeline mit festen, nicht konfigurierbaren Stufen;
- nur eine Währung pro Konto;
- Module nach Fachbereich (`auth`, `clients`, `leads`, `facturation`, `statistiques`), die nie direkt die Tabellen eines anderen Moduls lesen.

## Was du aus dem Kurs wiederverwendest

| Baustein | Wo du ihn wiederfindest |
|---|---|
| Module nach Fachbereich | Teil 3, Abschnitt c |
| Prisma | Teil 5, Abschnitt f |
| Anmeldung und Tokens | Teil 7, Abschnitt b |
| Guards, die die Tokens prüfen | Teil 7, Abschnitt c |
| Jeder Freelancer sieht nur seine Daten | Teil 7, Abschnitt d |
| Paginierung der Listen | Teil 9, Abschnitt c |
| E-Mail-Versand über eine Job-Queue | Teil 11, Abschnitt d |

Zwei Themen sind neu: ein PDF auf dem Server erzeugen (mit einer Bibliothek wie PDFKit oder mit einem Browser ohne Oberfläche wie Playwright) und Transaktions-E-Mails über einen spezialisierten Dienst verschicken (Resend, Postmark, Brevo …).

## Stack

NestJS 12, Prisma, PostgreSQL gehostet bei NeonDB, PDFKit oder Playwright, ein Dienst für Transaktions-E-Mails, Redis 7 und BullMQ für den Versand im Hintergrund.

## Grober Zeitplan

Etwa 8 Wochen: Authentifizierung, Kunden, Pipeline für Interessenten, Angebote und Rechnungen, PDF-Erzeugung, E-Mails und Mahnungen, Dashboard und Ziele, Deployment.
