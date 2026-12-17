---
title: "c · Aufforstungs-API"
description: "Lastenheft für eine Plattform, auf der ein API-Aufruf einen echten Baum pflanzen lässt."
sidebar:
  order: 3
---

## Das Konzept

Unternehmen und Privatpersonen „pflanzen“ oder „adoptieren“ Bäume, indem sie einen Endpoint aufrufen. Ein Onlineshop kann zum Beispiel mit einer einzigen Codezeile bei jeder Bestellung einen Baum pflanzen.

Jeder Kunde hat seinen API-Schlüssel, seine Rate Limits (Begrenzungen der Anfragen pro Zeitraum) und seine Webhooks. Das Besondere an diesem Projekt: Dein Backend wird zu einem Werkzeug mit ökologischer Wirkung. Ein API-Aufruf löst eine echte Handlung aus, eine Pflanzung.

## Ziele

| Ziel | Zielwert |
|---|---|
| Kunden (Unternehmen und Privatpersonen) | 2 000 |
| Pflanzanfragen pro Tag | 50 000 |
| Antwort auf eine Anfrage | < 300 ms (die Pflanzung selbst erfolgt später) |
| Duplikate | Keine: Ein bezahlter Baum wird einmal gepflanzt, und nur einmal |
| Webhooks | Werden bei einem Fehlschlag 24 h lang erneut versucht |

## Umfang

**Enthalten**: Kundenkonten, API-Schlüssel (Erstellung, Rotation, Widerruf), Rate Limits pro Kunde und pro Tarif, GraphQL-API zum Pflanzen, Adoptieren und Verfolgen der eigenen Bäume, Verfolgung in Echtzeit per WebSocket, Warteschlange für die Pflanzungen, signierte Webhooks, Übersicht der Wirkung (gepflanzte Bäume, geschätztes CO₂).

**Nicht enthalten**: Web- oder Mobil-Oberfläche, echte Bezahlung (simulierte Abrechnung), echte Anbindung an Baumschulen.

Die Partner-Baumschulen sind **simuliert**: Ein kleiner Service antwortet nach einer Verzögerung, nimmt die Pflanzung an oder lehnt sie ab und schickt dann ein Foto und GPS-Koordinaten. Du brauchst keinen echten Partner, um das Projekt umzusetzen.

## Der Ablauf einer Pflanzung

Eine Pflanzung folgt einer State Machine:

```
DEMANDÉE → EN FILE → CONFIÉE AU PARTENAIRE → PLANTÉE → VÉRIFIÉE
                              ↓
                           REFUSÉE → EN FILE (autre partenaire)
```

Die API beantwortet die Anfrage sofort, mit dem Zustand `DEMANDÉE` („angefragt“). Der Rest passiert in einer Job-Queue. Bei jeder Zustandsänderung erhält der Kunde einen Webhook und ein WebSocket-Event.

Die zentrale Regel: **ein bezahlter Baum = ein gepflanzter Baum, nur ein einziges Mal**. Ein Kunde kann dieselbe Anfrage nach einem Netzwerkausfall erneut schicken. Dank eines Idempotenzschlüssels gibt die zweite Anfrage die bereits angelegte Pflanzung zurück, statt eine weitere anzulegen. Ohne diese Garantie stimmt der Baumzähler, den die Kunden sehen, nicht mehr.

## Was du aus dem Kurs wiederverwendest

Dieses Projekt gibt es im Kurs nicht in einer einfachen Version, aber alle seine Bausteine kommen darin vor.

| Baustein | Wo du ihn wiederfindest |
|---|---|
| GraphQL-API | Teil 5, Abschnitt g |
| Rate Limits | Teil 7, Abschnitt f |
| API-Schlüssel, von einem Guard geprüft | Teil 7, Abschnitt c |
| Echtzeit per WebSocket | Teil 11, Abschnitt a |
| Private Kanäle (ein Kunde sieht nur seine Bäume) | Teil 11, Abschnitt b |
| Job-Queue für die Pflanzungen | Teil 11, Abschnitt d |
| Webhooks und Idempotenz | Teil 11, Abschnitt e |

## Stack

NestJS 12, GraphQL (Apollo), PostgreSQL 16, Redis 7 für die Rate Limits und die Job-Queue (BullMQ), Socket.io, Docker Compose.

## Grober Zeitplan

Etwa 10 Wochen: Konten und API-Schlüssel, Rate Limits, GraphQL-API, Pflanz-Queue und simulierter Partner, signierte Webhooks und erneute Versuche, Verfolgung in Echtzeit, Übersicht der Wirkung, Lasttests, Deployment.
