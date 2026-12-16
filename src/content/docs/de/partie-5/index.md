---
title: "Teil 5 · Datenbank"
description: "PostgreSQL, ein ORM, Relationen, Migrationen und Testdaten."
sidebar:
  label: Einführung
  order: 0
---

PostgreSQL, ein ORM, Relationen, Migrationen und Testdaten.

Bisher lebten deine Daten in Arrays im Arbeitsspeicher: Beim ersten Neustart des Servers war alles weg. Dieser Teil legt sie in einer echten Datenbank ab, die Neustarts übersteht – und die Regeln durchsetzen kann, die dein Code allein nicht garantiert.

## Was du baust

- **Werwolf (im Text)**: die Tabellen `utilisateurs` (Benutzer), `villages` (Dörfer) und `participations` (die Rolle eines Spielers in einem Dorf, am Leben oder tot).
- **Marktplatz (in deinen Übungen)**: die Tabellen `vendeurs` (Verkäufer), `produits` (Produkte), `variantes` (Varianten), `commandes` (Bestellungen) und `lignes_commande` (Bestellpositionen). Die Produkte aus Teil 4 verlassen den Arbeitsspeicher, und ihre Varianten werden zu einer echten Tabelle.

## Was du machen wirst

- **a.** PostgreSQL und TypeORM: eine Datenbank mit Docker starten, dich mit ihr verbinden, eine erste Entity schreiben.
- **b.** Das Repository: erstellen, lesen, ändern und löschen, diesmal richtig.
- **c.** Relationen: Tabellen miteinander verknüpfen, und was dir die Datenbank nicht durchgehen lässt.
- **d.** Migrationen: das Schema weiterentwickeln, ohne die Daten zu verlieren.
- **e.** Testdaten: ein Skript, das die Datenbank auf Wunsch füllt.
- **f. (Bonus)** Prisma, ein anderes ORM – um TypeORM unter seinen Alternativen einzuordnen.
- **g. (Bonus)** GraphQL, eine andere Art als REST, deine API anzubieten.
