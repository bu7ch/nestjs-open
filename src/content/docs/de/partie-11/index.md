---
title: "Teil 11 · Zum Vertiefen"
description: "Echtzeit mit WebSockets, Timer, die einen Neustart überleben, Job-Queues und Webhooks."
sidebar:
  label: Einführung
  order: 0
---

Echtzeit mit WebSockets, Timer, die einen Neustart überleben, Job-Queues und Webhooks.

Bisher hat deine API nur gesprochen, wenn man ihr eine Frage gestellt hat: Eine Anfrage kommt an, eine Antwort geht zurück. Ein Werwolf-Spiel im Netz braucht mehr. Der Server muss die Spieler **benachrichtigen**, wenn die Nacht hereinbricht, ohne darauf zu warten, dass sie danach fragen. Er muss die Zeit einer Phase messen, auch wenn man ihn mittendrin neu startet. Und er muss Nachrichten von anderen Diensten als deinen Clients annehmen. Jede dieser Fähigkeiten öffnet einen neuen Weg, auf dem eine Information bei jemandem landen kann, der sie nicht sehen darf: Das ist der rote Faden dieses Teils.

## Was du baust

- **Werwolf (im Kurstext)**: tagsüber ein Chat für das ganze Dorf, nachts ein privater Chat der Werwölfe, in dem die Toten schweigen und aus dem kein Geheimnis nach außen dringt, eine Wiederverbindung, die Verpasstes nachholt, Phasen, die pünktlich von allein wechseln, auch nach einem Neustart, der Versand der Zusammenfassung am Ende der Spielrunde im Hintergrund und ein signierter Webhook für den „Premium-Pass“, der nur ein einziges Mal verarbeitet wird.
- **Marktplatz (in deinen Übungen)**: Bestellungen, die dem Verkäufer in Echtzeit über einen authentifizierten WebSocket gemeldet werden, das automatische Stornieren unbezahlter Bestellungen, der Import eines CSV-Katalogs über eine Job-Queue und ein signierter, idempotenter Zahlungs-Webhook.

## Was du tun wirst

- **a.** Echtzeit mit WebSockets: ein Gateway, Räume pro Dorf, typisierte Events.
- **b.** Private und authentifizierte Kanäle: das Token, das beim Verbinden geprüft wird, der Chat der Werwölfe, die Toten und die Wiederverbindung.
- **c.** Phasen und Timer: verzögerte Jobs in Redis mit BullMQ, die man abbrechen und neu planen kann und die einen Neustart überleben.
- **d.** Job-Queues allgemein: Producer und Consumer, Wiederholungsversuche, endgültiges Scheitern, Duplikate. *Bonus.*
- **e.** Webhooks und Idempotenz: eine Signatur prüfen, Duplikate aussortieren, erneut zustellen. *Bonus.*

Die Abschnitte **d** und **e** sind ein **Bonus**: Ihre Übungen sind nicht nötig, um den Teil abzuschließen. Abschnitt c bringt dir schon genug über BullMQ für den Rest des Kurses bei.

:::note[Was dieser Teil voraussetzt]
Er baut auf der Anwendung aus den Teilen 5 bis 10 auf: Dörfer und Teilnahmen in der Datenbank (Teil 5), Tests mit Vitest und einer Testdatenbank (Teil 6), Authentifizierung per JWT und der globale Guard `AuthGuard` (Teil 7), Exception-Filter und Spielregeln (Teil 8) und der Dienst **Redis** aus deiner `docker-compose.yml` (Teil 10), den die Abschnitte c und d brauchen. Die End-to-End-Tests übernehmen `configurerApp` und die `_test`-Datenbank und brauchen Redis, wie schon seit Teil 10.
:::
