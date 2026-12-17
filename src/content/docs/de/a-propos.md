---
title: "Über den Kurs"
description: "Voraussetzungen, Aufbau und wie die Übungen funktionieren."
---

## Für wen ist dieser Kurs?

Dieser Kurs fängt beim Backend bei null an. Er setzt nur voraus, dass du die Grundlagen der Programmierung kennst: Variablen, Bedingungen, Schleifen und Funktionen, egal in welcher Sprache.

## Wie der Kurs aufgebaut ist

Der Kurs besteht aus Teilen. Jeder Teil ist in Abschnitte gegliedert, und die meisten Abschnitte enden mit einer Reihe nummerierter Übungen (3.1, 3.2…).

Von Teil 3 bis Teil 11 laufen zwei Projekte parallel:

- **Im Kurstext** bauen wir das Backend eines Online-Werwolf-Spiels: Dörfer, Rollenverteilung, der Wechsel von Tag und Nacht, Abstimmungen, die Fähigkeiten der Sonderrollen und ein Chat.
- **In den Übungen** baust du einen B2B-Marktplatz: Verkäufer, Katalog, Warenkorb und Bestellungen.

Beide Projekte verwenden dieselben Konzepte, aber in verschiedenen Fachgebieten. Kopieren und Einfügen reicht also nicht: Du musst das Gelernte verstehen, um es zu übertragen.

Die Teile 0 bis 2 legen mit kleinen, voneinander unabhängigen Übungen die Grundlagen.

## Die Bonusabschnitte

Manche Abschnitte sind in der Einleitung ihres Teils als „Bonus“ gekennzeichnet. Sie stellen eine Alternative zu dem vor, was du gerade gelernt hast (Joi und Zod, Prisma, GraphQL, Passport, Clerk), oder ein zusätzliches Projekt: das Mini-Dashboard zur NBA in Teil 4. Es hat ein drittes Thema, und du baust es allein, um zu prüfen, ob du alles behalten hast.

Du kannst sie überspringen, ohne dass dir später etwas fehlt. Ihre Übungen sind wie die anderen nummeriert und zählen zu deinen erledigten Übungen, sind aber **nicht** nötig, um einen Teil abzuschließen.

## Die Abschlussprojekte

Teil 12 greift die beiden Projekte in ihrer vollständigen Version auf, mit professionellen Anforderungen: Microservices, Nachrichtenwarteschlangen, Echtzeit im großen Maßstab, Zahlungen. Wenn du dort ankommst, kennst du das Fachgebiet schon, denn du hast die einfache Version ja selbst gebaut.

Außerdem gibt es zwei neue, kürzere Projekte: eine Aufforstungs-API, bei der ein API-Aufruf einen Baum pflanzen lässt, und ein schlankes CRM für Freelancer.

## Übungen abgeben

Ein Übungs-Repository, `nestjs-open-exercices`, enthält ein leeres NestJS-Projekt und die Tests zu den Übungen. Du forkst es, machst darin die Übungen der Teile 1 und 2 in ihren Ordnern `partie-1/` und `partie-2/`, baust dann darin Teil für Teil deinen Marktplatz auf und prüfst ihn mit `npm run test:partie-N` (zum Beispiel `npm run test:partie-3`). GitHub Actions führt dieselben Tests bei jedem Push auf deinen Fork erneut aus.

Die Tests prüfen das Verhalten deiner API und die Struktur, die in den Übungen verlangt wird, nicht deinen Stil. Die „manuellen“ Übungen (etwas installieren, eine Fehlermeldung lesen, absichtlich etwas kaputt machen) werden nicht getestet: Die hakst du auf der Website selbst ab. Das Repository enthält außerdem für jeden abgedeckten Teil eine Lösung, die GitHub Actions bei jeder Änderung prüft: Sie beweist, dass die Übungen machbar sind, und hilft dir weiter, wenn du es selbst versucht hast. Sie liegt getrennt, damit du sie nicht aus Versehen liest: `npm run solution 5` kopiert die Lösung von Teil 5 neben deinen Code, und `npm run reprendre 6` („wieder einsteigen“) bereitet dein Projekt für den Start von Teil 6 vor. Um eine einzelne Übung zu prüfen, starte `npm run exo 5.7`.

Das Repository wächst mit dem Kurs: Derzeit decken die Tests die **Teile 3 bis 11** ab. Ab Teil 5 brauchen die Tests PostgreSQL, ab Teil 10 auch Redis: `docker compose up -d` (oder Podman) startet beide, und zwar die aus dem Repository.
