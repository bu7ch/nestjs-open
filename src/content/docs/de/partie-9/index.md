---
title: "Teil 9 · Eine saubere API entwerfen"
description: "OpenAPI-Dokumentation, Versionen, Paginierung, Filter und einheitliche Fehler."
sidebar:
  label: Einführung
  order: 0
---

OpenAPI-Dokumentation, Versionen, Paginierung, Filter und einheitliche Fehler.

Bisher hast du eine API gebaut, die **funktioniert**. In diesem Teil geht es um eine, die sich **gut benutzen lässt**: Wer deinen Code nicht kennt, soll sie verstehen und durchstöbern können, ohne dass sie bei wachsenden Datenmengen zusammenbricht, und deine nächsten Änderungen sollen dabei nichts kaputt machen. Das sind Entwurfsentscheidungen, aber jede lässt sich mit einem Test überprüfen.

## Was du baust

- **Werwolf (im Text)**: die Swagger-Dokumentation der API, eine Liste der Dörfer in zwei Versionen (die alte als veraltet angekündigt), paginiert, filterbar und sortierbar, eine Rangliste der Spieler, die die Datenbank berechnet, und Validierungsfehler Feld für Feld.
- **Marktplatz (in deinen Übungen)**: ein paginierter, filterbarer und sortierter Produktkatalog, mit Dokumentation, einer Version 2 und einer Rangliste der Verkäufer.

## Was du tun wirst

- **a.** Mit Swagger dokumentieren: eine Dokumentation, die aus deinem Code erzeugt und getestet wird.
- **b.** Die eigene API versionieren: eine Antwort ändern, ohne bestehende Clients zu brechen.
- **c.** Listen paginieren, nach Seiten und per Cursor.
- **d.** Filtern, sortieren und Ranglisten bilden, ohne je dem zu vertrauen, was der Client schickt.
- **e.** Einheitliche, dokumentierte Fehler und ein Vertrag, der in einer Datei festgeschrieben ist.

:::note[Was dieser Teil voraussetzt]
Er baut auf der Anwendung aus den Teilen 5 bis 8 auf: Dörfer und Teilnahmen in der Datenbank (Teil 5), Tests mit Vitest und Testdatenbank (Teil 6), Authentifizierung und globaler Guard (Teil 7), Exception-Filter und `RequeteIdMiddleware` (Teil 8). Die End-to-End-Tests verwenden wieder `configurerApp` und die Datenbank `_test`.
:::
