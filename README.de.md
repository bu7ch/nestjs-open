# NestJS Open

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · **Deutsch** · [한국어](README.ko.md) · [简体中文](README.zh.md)

Ein kostenloser Onlinekurs, mit dem du NestJS von Grund auf lernst, gebaut mit Astro Starlight.

- **Zum Kurs**: <https://bu7ch.github.io/nestjs-open/de/>
- **Repository mit den Übungen**: <https://github.com/bu7ch/nestjs-open-exercices>

## Die Website lokal starten

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # muss ohne Fehler durchlaufen
npm test        # prüft die Übungen, die Verweise und die Übersetzungen
```

## Aufbau der Inhalte

- `src/content/docs/`: französische Inhalte (Standardsprache, unter `/` ausgeliefert)
- `src/content/docs/{en,es,de,ko,zh}/`: Übersetzungen auf Englisch, Spanisch, Deutsch, Koreanisch und vereinfachtem Chinesisch, ausgeliefert unter `/en/`, `/es/` usw.
- Jede Seite gibt es in allen Sprachen: `npm test` prüft das. Maßgeblich ist die französische Fassung. Regeln und Glossar (auf Französisch): [docs/traduction.md](docs/traduction.md). Liste der Sprachen: `src/langues.mjs`.
- Jeder Teil ist ein Ordner `partie-N/`. Die Reihenfolge der Abschnitte legst du mit `sidebar.order` im Frontmatter fest.
- Einen Teil hinzufügen: Lege den Ordner an und trage ihn in das Array `parties` in `src/parties.mjs` ein.

## Übungen

In einer `.mdx`-Datei:

```mdx
import Exercices from '../../../../components/Exercices.astro';
import Exercice from '../../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="Titel">Aufgabe…</Exercice>
</Exercices>
```
