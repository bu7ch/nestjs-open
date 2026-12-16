---
title: "Teil 8 · Der Lebenszyklus einer Anfrage"
description: "Middleware, Guards, Interceptors, Pipes und Exception-Filter: wer wann ausgeführt wird und warum."
sidebar:
  label: Einführung
  order: 0
---

Middleware, Guards, Interceptors, Pipes und Exception-Filter: wer wann ausgeführt wird und warum.

Den meisten dieser Bausteine bist du schon einzeln begegnet: den Pipes in Teil 4, den Guards in Teil 7 und einem unsichtbaren Exception-Filter bei jeder `NotFoundException`. Dieser Teil stellt sie **nebeneinander**. Wenn du weißt, in welcher Reihenfolge sie laufen, erklärt sich manches Verhalten, das sonst überrascht: warum ein Guard eine `:id` sieht, die noch nicht validiert wurde, warum ein Interceptor kein „Danach“ hat, wenn die Route fehlschlägt, und warum ein Fehler aus einer Middleware trotzdem im richtigen Format herauskommt.

## Was du baust

- **Werwolf (im Text)**: eine Middleware, die jede Anfrage kennzeichnet, Guards für „Es ist der richtige Moment“ und „Du lebst noch“ (und bist Werwolf, wenn die Aktion es verlangt), ein Interceptor, der die Rolle der anderen Spieler verbirgt, und ein Filter, der die Fehler vereinheitlicht.
- **Marktplatz (in deinen Übungen)**: ein Guard, der die Daten der Verkäufer voneinander trennt, ein Interceptor, der interne Felder ausblendet, und ein Fehlerfilter.

## Was du tun wirst

- **a.** Der Lebenszyklus: die genaue Reihenfolge der Schichten, durch einen Test bewiesen.
- **b.** Middlewares: jede Anfrage kennzeichnen und protokollieren.
- **c.** Die Spiel-Guards: eine Aktion je nach Phase, Spieler und Rolle erlauben.
- **d.** Interceptors: eine Antwort umwandeln, eine Ausführungszeit begrenzen.
- **e.** Exception-Filter: ein einziges Fehlerformat und Datenbankfehler, die ein für alle Mal übersetzt sind.

:::note[Was dieser Teil voraussetzt]
Er baut auf der Anwendung aus den Teilen 5 bis 7 auf: Dörfer und Teilnahmen in der Datenbank (Teil 5), Tests mit Vitest und Testdatenbank (Teil 6), Authentifizierung und der globale Guard `AuthGuard` (Teil 7). Die End-to-End-Tests verwenden wieder die Funktion `configurerApp` und die Datenbank `_test`.
:::
