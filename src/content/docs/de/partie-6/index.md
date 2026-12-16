---
title: "Teil 6 · Deine API testen"
description: "Unit-Tests mit Vitest, Test-Doubles, End-to-End-Tests mit Supertest, Testdatenbank und Testabdeckung."
sidebar:
  label: Einführung
  order: 0
---

Unit-Tests mit Vitest, Test-Doubles, End-to-End-Tests mit Supertest, Testdatenbank und Testabdeckung.

Bisher hast du deine API von Hand mit `curl` geprüft. Das klappt, solange das Projekt klein ist. Aber jede neue Route kann eine alte kaputt machen, ohne dass du es merkst, und nach jeder Änderung zehn `curl`-Befehle zu wiederholen, lässt man irgendwann bleiben. Ein automatischer Test übernimmt diese Prüfung für dich, mit einem Befehl, in wenigen Sekunden.

## Was du baust

- **Werwolf (im Text)**: die Spiel-Engine, so geschrieben, dass sie sich testen lässt, samt ihren Tests: Rollenverteilung, Auflösung der Nacht, Auszählung der Stimmen, Siegbedingungen.
- **Marktplatz (in deinen Übungen)**: die Tests für die Berechnung der Staffelpreise, die Statuswechsel von Bestellungen, den Service für die Produkte und die API der Verkäufer.

## Was du machen wirst

- **a.** Unit-Tests: eine einzelne Funktion testen, ohne Server und ohne Datenbank.
- **b.** Das Testmodul und Test-Doubles: einen Service testen, der von anderen abhängt, ohne seine echten Abhängigkeiten.
- **c.** End-to-End-Tests: mit Supertest echte HTTP-Anfragen an die Anwendung schicken.
- **d.** Die Testdatenbank: Tests, die mit einem echten PostgreSQL sprechen, ohne jemals deine echten Daten anzufassen.
- **e.** Die Testabdeckung: messen, was deine Tests ausführen, und verstehen, was diese Zahl nicht sagt.

:::note[Vitest, nicht Jest]
Ein mit NestJS 12 erstelltes Projekt verwendet **Vitest**, ein modernes Testwerkzeug. Viele Tutorials und die früheren Versionen von NestJS verwenden **Jest**. Die beiden sind sich sehr ähnlich: `describe`, `it` und `expect` schreibst du gleich. Den wichtigsten Unterschied solltest du dir merken: Aus `jest.fn()` wird `vi.fn()`.
:::
