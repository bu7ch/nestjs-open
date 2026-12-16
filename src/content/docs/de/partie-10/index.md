---
title: "Teil 10 · Produktivbetrieb"
description: "Docker, CI/CD mit GitHub Actions, Logs, Health Checks und Deployment."
sidebar:
  label: Einführung
  order: 0
---

Docker, CI/CD mit GitHub Actions, Logs, Health Checks und Deployment.

Deine API läuft auf deinem Rechner, mit `npm run start:dev`, einer `.env` daneben und einer Datenbank in einem Container. In Produktion gibt es nichts davon mehr: keine `.env`-Datei, kein `nest` zum Neukompilieren, niemanden, der auf die Konsole schaut, und einen Server, der jederzeit für ein Update gestoppt werden kann. Dieser Teil macht aus deinem Projekt etwas, das man **ausliefern** kann: ein Image, das überall gleich startet, das den Start verweigert, wenn es falsch konfiguriert ist, das sagt, ob es ihm gut geht, das Logs schreibt, die eine Maschine lesen kann, und das sich beendet, ohne die Spieler mitten in der Spielrunde hinauszuwerfen. Danach automatisieren wir: Jeder `git push` startet die Tests und baut das Image.

Wie schon seit Beginn des Kurses wurde alles, was hier gezeigt wird, wirklich ausgeführt: Image-Größen, Build-Zeiten, Fehlermeldungen und Statuscodes sind die, die wir gemessen haben.

## Was du baust

- **Werwolf (im Kurstext)**: eine für die Produktion validierte Konfiguration, ein schlankes Docker-Image, das ohne Administratorrechte läuft, eine vollständige `docker-compose.yml` (API, PostgreSQL, Redis, Migrationen), Health-Routen, JSON-Logs mit der Anfrage-ID, ein sauberes Herunterfahren und ein GitHub-Actions-Workflow, der testet und dann das Image veröffentlicht.
- **Marktplatz (in deinen Übungen)**: derselbe Weg in die Produktion, von der Validierung der Umgebung bis zum Image in der Registry von GitHub, und eine Generalprobe für das Deployment.

## Was du tun wirst

- **a.** Für die Produktion konfigurieren: `NODE_ENV`, eine beim Start validierte Umgebung und Geheimnisse, die nirgends im Code stehen.
- **b.** Ein Docker-Image: mehrstufig, schlank, ohne `root`, mit wirksamem Cache und mit Migrationen, die ohne `nest` laufen.
- **c.** Docker Compose komplett: die API, PostgreSQL und Redis, in der richtigen Reihenfolge gestartet.
- **d.** Health, Logs und sauberes Herunterfahren: `/sante` („Gesundheit“), JSON-Logs und ein `SIGTERM`, das laufende Anfragen zu Ende bringen lässt.
- **e.** Continuous Integration und Continuous Delivery mit GitHub Actions, und das Prinzip eines Deployments.

:::note[Was dieser Teil voraussetzt]
Er baut auf der Anwendung aus den Teilen 5 bis 9 auf: `docker-compose.yml`, Migrationen und `data-source.ts` (Teil 5), Tests mit Vitest und die `_test`-Datenbank (Teil 6), Authentifizierung, `THROTTLE_ACTIF` und helmet (Teil 7), `RequeteIdMiddleware`, `ToutesExceptionsFilter` und die Route `/sante` (Teil 8), Swagger und `configurerApp` (Teil 9). Du brauchst Docker (oder Podman, siehe Teil 5) und für Abschnitt e ein GitHub-Konto.
:::
