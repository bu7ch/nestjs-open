---
title: "Teil 2 · Node.js und ein erster Server"
description: "Ein HTTP-Server, erst von Hand geschrieben, dann mit Express, um zu verstehen, was dir ein Framework wie NestJS bringt."
sidebar:
  label: Einführung
  order: 0
---

Ein HTTP-Server, erst von Hand geschrieben, dann mit Express, um zu verstehen, was dir ein Framework wie NestJS bringt.

Du wirst denselben kleinen Server mehrmals schreiben: zuerst von Hand mit dem Modul `http` von Node, dann mit Express. Bei jedem Schritt siehst du, was dir die nächste Schicht an eigenem Code erspart – und genau das macht NestJS ab Teil 3 noch besser.

## Was du machen wirst

- **a.** Das native Modul `http`: ein Server ganz ohne Abhängigkeiten.
- **b.** npm und `package.json`: aus einem Ordner voller Skripte ein echtes Projekt machen.
- **c.** Express: derselbe Server mit viel weniger Code.
- **d.** Middlewares: der Baustein, den Express mit NestJS teilt.

## Deine Übungen

Wie in Teil 1 im Übungs-Repository, diesmal im Ordner `partie-2/`. Die Tests starten deinen Server selbst, auf Port 3000: Beende deinen eigenen (Strg+C) vor `npm run test:partie-2`.
