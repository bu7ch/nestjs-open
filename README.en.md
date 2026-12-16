# NestJS Open

[Français](README.md) · **English** · [Español](README.es.md) · [Deutsch](README.de.md) · [한국어](README.ko.md) · [简体中文](README.zh.md)

A free online course to learn NestJS from scratch, built with Astro Starlight.

- **Read the course**: <https://bu7ch.github.io/nestjs-open/en/>
- **Exercises repository**: <https://github.com/bu7ch/nestjs-open-exercices>

## Run the site locally

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # must finish without errors
npm test        # checks the exercises, cross-references and translations
```

## How the content is organized

- `src/content/docs/`: French content (the default language, served at the root `/`)
- `src/content/docs/{en,es,de,ko,zh}/`: English, Spanish, German, Korean and Simplified Chinese translations, served under `/en/`, `/es/`, etc.
- Every page exists in every language, and `npm test` checks it. French is the reference. Rules and glossary (in French): [docs/traduction.md](docs/traduction.md). List of languages: `src/langues.mjs`.
- Each part is a `partie-N/` folder. Set the order of the sections with `sidebar.order` in the frontmatter.
- To add a part: create the folder and add it to the `parties` array in `src/parties.mjs`.

## Exercises

In an `.mdx` file:

```mdx
import Exercices from '../../../../components/Exercices.astro';
import Exercice from '../../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="Title">Instructions…</Exercice>
</Exercices>
```
