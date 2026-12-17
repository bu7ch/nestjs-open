# NestJS Open

Cours en ligne gratuit pour apprendre NestJS en partant de zéro, sur le modèle pédagogique de Full Stack Open (Université d'Helsinki). Site statique Astro Starlight.

## Principes du cours

- Public : débutants backend. Prérequis : bases de la programmation (variables, conditions, boucles, fonctions).
- Du texte, pas de vidéo. Chaque partie est découpée en sections (a, b, c…), la plupart se terminent par des exercices numérotés (8.5, 8.6…).
- Deux projets fil rouge, de la partie 3 à la partie 11 :
  - dans le texte du cours : le backend d'un **Loup-Garou** en ligne (villages, rôles, jour/nuit, votes, chat) ;
  - dans les exercices : une **marketplace B2B** (vendeurs, catalogue, panier, commandes).
- La partie 12 contient les versions complètes des deux projets (microservices, Kafka, Kubernetes…), puis deux projets nouveaux et plus courts : une API de reforestation et un CRM pour freelances.
- Ne jamais utiliser le nom « Thiercelieux » ni les illustrations du jeu commercial d'Asmodee : on parle du Loup-Garou traditionnel.
- NestJS 12.

## Site

- Six langues, déclarées dans `src/langues.mjs` : français par défaut à la racine (`src/content/docs/`), puis anglais, espagnol, allemand, coréen et chinois simplifié sous `src/content/docs/{en,es,de,ko,zh}/` (mêmes noms de fichiers, donc mêmes slugs : le menu de langue `LangueBascule` en dépend). Le français fait foi. Attention : le dossier du chinois est `zh`, son attribut `lang` (et son fichier i18n) `zh-CN`.
- **Toute modification d'une page française se reporte dans les cinq traductions**, selon les règles, formules de renvoi et lexique de `docs/traduction.md`. Le code reste identique au français (identifiants, routes, chaînes : les tests du dépôt d'exercices en dépendent), seuls le texte et les commentaires sont traduits. `npm test` échoue si une page manque, si les exercices ou le code diffèrent, si un renvoi est cassé ou si une chaîne d'interface manque.
- Les parties sont déclarées dans le tableau `parties` de `src/parties.mjs` (partagé par la sidebar et l'accueil, avec le regroupement en étapes).
- URL du dépôt GitHub (lien d'en-tête, « Modifier cette page ») : `GITHUB` dans `src/site.mjs`.
- Composant d'exercices : `src/components/Exercices.astro` + `Exercice.astro` (une case à cocher par exercice, état dans `localStorage`, clé `nestjs-open:exercice:<numéro>`) :

      <Exercices partie={8} de={5} a={7}>
        <Exercice numero="8.5" titre="Cacher les prix négociés">Consigne…</Exercice>
      </Exercices>

- Schémas : un composant par schéma dans `src/components/schemas/` (vrai texte HTML et couleurs du thème, pas d'image), ses textes dans les six langues dans `textes.mjs`. Le cadre, la légende et les flèches viennent de `Schema.astro` ; un échange entre acteurs (client, API, base) se décrit avec `Echange.astro`. L'insérer (`<CycleDeVie />`) dans la page française et ses cinq traductions : `npm test` vérifie les deux.
- Frontmatter des leçons (badges et encadré sous le titre) : `projet` (`loup-garou` | `marketplace`), `duree` (minutes), `prerequis` (texte court), `exercices` (nombre), `bonus` (`true` pour une section facultative : ses exercices ne sont pas exigés pour terminer la partie dans la progression). **`exercices` doit correspondre au nombre de `<Exercice>` de la page** : la sidebar s'en sert pour savoir quand une partie est terminée. Un garde-fou (`src/verifierExercices.ts`, appelé par `src/routeData.ts`) fait échouer le build si ce nombre, la numérotation (`<Exercices de a>` et `numero`) ou l'unicité des numéros dans une langue ne sont pas respectés.
- Dépôt d'exercices : `../nestjs-open-exercices` (dépôt séparé : projet NestJS, tests `exercices/partie-N/*.spec.ts`, `npm run verifier:solutions` ; les solutions sont sur sa branche `solutions`, dans `partie-N/src`, à ouvrir avec `git worktree add solutions solutions`). Les parties couvertes sont listées dans `PARTIES_AVEC_TESTS` (`src/site.mjs`) : seules celles-là affichent `npm run test:partie-N` sous leurs exercices. Ajouter une partie = tests + solution dans le dépôt d'exercices, puis son numéro dans cette liste.
- Maquettes validées : `design/*.dc.html`. Ce sont des exports d'un outil de maquette : lire le HTML et les styles inline comme référence visuelle, ignorer `support.js`, la syntaxe `{{…}}`, `<sc-for>`, `<sc-if>` et le bloc `<script type="text/x-dc">` (qui contient seulement les données d'exemple).
- Tâche en cours : voir `HANDOFF.md`.

## Commandes

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # doit passer sans erreur avant de considérer une tâche terminée
    npm test         # tests des garde-fous : exercices, renvois, traductions (node --test, sans dépendance)

## Conventions

- README : `README.md` (français, fait foi) et `README.{en,es,de,ko,zh}.md`, à modifier ensemble ; chacun commence par les liens vers les autres.
- Textes du site en français, tutoiement, phrases courtes, pas de jargon non expliqué.
- Toute chaîne d'interface existe dans les six langues (`src/content/i18n/*.json`).
- Accessibilité : cibles tactiles ≥ 44 px, contraste texte ≥ 4.5:1, vrais `<button>` / `<a>` / `<label>`.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
