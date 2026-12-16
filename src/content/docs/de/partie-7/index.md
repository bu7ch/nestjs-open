---
title: "Teil 7 · Authentifizierung"
description: "Passwörter hashen, JWT, Guards, Rollen, Refresh-Token, Begrenzung der Anmeldeversuche und zwei Alternativen: Passport und Clerk."
sidebar:
  label: Einführung
  order: 0
---

Passwörter hashen, JWT, Guards, Rollen, Refresh-Token, Begrenzung der Anmeldeversuche und zwei Alternativen: Passport und Clerk.

Bisher antwortet deine API jedem. Jeder Besucher kann ein Dorf anlegen, die Spieler auflisten oder ein Produkt ändern. In diesem Teil stellst du zwei verschiedene Fragen, die du nicht verwechseln darfst:

- **Wer bist du?** Das ist die **Authentifizierung**: die eigene Identität nachweisen, mit einem Passwort.
- **Was darfst du tun?** Das ist die **Autorisierung**: Ein Spieler darf kein Dorf löschen, ein Verkäufer ändert nicht die Produkte eines anderen.

## Was du baust

- **Werwolf (im Text)**: Registrierung und Anmeldung der Spieler, JWT-Tokens und ihre Erneuerung, die Rollen `joueur` („Spieler“) und `admin` sowie die Regel, dass man einem Dorf nur für sich selbst beitreten darf.
- **Marktplatz (in deinen Übungen)**: Konten für Käufer, Verkäufer und Admins, wobei ein Verkäufer nur seine eigenen Produkte ändern kann.

## Was du tun wirst

- **a.** Passwörter hashen: nie ein Passwort speichern, immer nur seinen Hash.
- **b.** Registrierung und Anmeldung: ein JWT ausstellen und verstehen, was darin steht.
- **c.** Routen schützen: ein Guard, der das Token in der ganzen Anwendung prüft.
- **d.** Rollen und Eigentum: Zugriff erlauben, je nachdem, wer du bist und was dir gehört.
- **e.** Das Refresh-Token: kurzlebige Tokens, die sich erneuern und widerrufen lassen.
- **f.** Schutz vor Missbrauch: Anmeldeversuche begrenzen, Sicherheits-Header und CORS.
- **g. (Bonus)** Passport, die am weitesten verbreitete Authentifizierungsbibliothek rund um NestJS.
- **h. (Bonus)** Clerk, ein Dienst, der dir die Authentifizierung abnimmt.

:::caution[Sicherheit lässt sich nicht nachholen]
In diesem Teil lernst du die Mechanismen kennen, zum Sicherheitsexperten wirst du dadurch nicht. Stütze dich in einem echten Projekt auf bewährte Bibliotheken (wie hier), statt einen Mechanismus neu zu erfinden, und lass alles, was mit Authentifizierung zu tun hat, von anderen gegenlesen.
:::
