# NestJS Open

**Français** · [English](README.en.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [한국어](README.ko.md) · [简体中文](README.zh.md)

Cours en ligne gratuit pour apprendre NestJS de zéro, construit avec Astro Starlight.

- **Lire le cours** : <https://bu7ch.github.io/nestjs-open/>
- **Dépôt d’exercices** : <https://github.com/bu7ch/nestjs-open-exercices>

## Lancer le site en local

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # doit passer sans erreur
npm test        # vérifie les exercices, les renvois et les traductions
```

## Organisation du contenu

- `src/content/docs/` : contenu français (langue par défaut, servi à la racine `/`)
- `src/content/docs/{en,es,de,ko,zh}/` : traductions anglaise, espagnole, allemande, coréenne et chinoise (simplifié), servies sous `/en/`, `/es/`, etc.
- Chaque page existe dans toutes les langues : `npm test` le vérifie. Règles et lexique : [docs/traduction.md](docs/traduction.md). Liste des langues : `src/langues.mjs`.
- Chaque partie est un dossier `partie-N/`. L'ordre des sections se règle avec `sidebar.order` dans le frontmatter.
- Pour ajouter une partie : créer le dossier et l'ajouter au tableau `parties` dans `src/parties.mjs`.

## Exercices

Dans un fichier `.mdx` :

```mdx
import Exercices from '../../../components/Exercices.astro';
import Exercice from '../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="Titre">Consigne…</Exercice>
</Exercices>
```
