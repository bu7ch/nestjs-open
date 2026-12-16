# NestJS Open

Cours en ligne gratuit pour apprendre NestJS de zéro, construit avec Astro Starlight.

## Lancer le site en local

    npm install
    npm run dev        # http://localhost:4321

## Organisation du contenu

- `src/content/docs/` : contenu français (langue par défaut, servi à la racine `/`)
- `src/content/docs/{en,es,de,ko,zh}/` : traductions anglaise, espagnole, allemande, coréenne et chinoise (simplifié), servies sous `/en/`, `/es/`, etc.
- Chaque page existe dans toutes les langues : `npm test` le vérifie. Règles et lexique : `docs/traduction.md`. Liste des langues : `src/langues.mjs`.
- Chaque partie est un dossier `partie-N/`. L'ordre des sections se règle avec `sidebar.order` dans le frontmatter.
- Pour ajouter une partie : créer le dossier et l'ajouter au tableau `parties` dans `src/parties.mjs`.

## Exercices

Dans un fichier `.mdx` :

    import Exercices from '../../../components/Exercices.astro';

    <Exercices partie={3} de={1} a={4}>
    #### 3.1 : ...
    </Exercices>
