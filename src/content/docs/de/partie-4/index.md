---
title: "Teil 4 · Daten validieren"
description: "DTOs, class-validator, Pipes und Konfiguration."
sidebar:
  label: Einführung
  order: 0
---

DTOs, class-validator, Pipes und Konfiguration.

In Teil 3 hat `@Body()` alles angenommen: Der TypeScript-Typ, den du angegeben hast, war nur ein Versprechen, das nie überprüft wurde. Dieser Teil schließt die Lücke – damit ein negativer Preis oder ein fehlendes Feld nicht bis in deine Datenbank durchrutscht.

## Was du baust

- **Werwolf (im Text)**: DTOs, um ein Dorf zu erstellen (Anzahl der Spieler, Rollen im Spiel) und abzustimmen.
- **Marktplatz (in deinen Übungen)**: DTOs für die Produkte und ihre Varianten.

## Was du machen wirst

- **a.** DTOs: dem, was `@Body()` empfängt, eine Form geben.
- **b.** class-validator: diese Form wirklich prüfen, zur Laufzeit.
- **c.** Pipes: der allgemeine Mechanismus hinter der Validierung.
- **d.** Die Konfiguration verwalten: `.env`, `ConfigService`, und auch sie validieren.
- **e. (Bonus)** Joi und Zod, zwei weitere Validierungsbibliotheken – um `class-validator` unter seinen Alternativen einzuordnen.
- **f. (Bonus)** Zwischenstand: ein Quiz mit dreizehn Fragen zu den Teilen 0 bis 4.
- **g. (Bonus)** Bonusprojekt: ein Mini-Dashboard zur NBA, das du allein baust, mit allem, was du bisher gelernt hast.
