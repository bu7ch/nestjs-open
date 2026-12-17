# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Public principal : des débutants backend, sans autre prérequis que les bases de la programmation (variables, conditions, boucles, fonctions), dans n'importe quel langage. Ils apprennent en autoformation, sans accompagnement humain, en lisant puis en codant sur leur propre machine — pas de vidéo, pas de salle de classe.

Le cours suppose des sessions étalées sur des semaines ou des mois (13 parties, environ 150 pages), pas une lecture d'une traite : un apprenant part, revient, reprend.

## Product Purpose

NestJS Open est un cours en ligne gratuit pour apprendre le développement backend avec NestJS, en partant de zéro, sur le modèle pédagogique de Full Stack Open (Université d'Helsinki). Le succès se mesure à ce que l'apprenant sache, en sortie, concevoir et construire une API NestJS complète et testée, jusqu'à la mise en production.

## Positioning

Ce qu'un tutoriel NestJS gratuit voisin (documentation officielle, blog, autre cours) ne peut pas revendiquer aussi honnêtement :

- **Tout est vérifié avant d'être écrit.** Chaque exemple du cours a réellement tourné (sandbox, tests, parfois Docker/PostgreSQL/Redis) avant publication. Les exercices ont leurs propres tests, vérifiés par CI dans un dépôt séparé (`nestjs-open-exercices`).
- **Deux histoires jamais mélangées.** Le fil rouge Loup-Garou (dans le texte du cours) et la marketplace B2B (dans les exercices) utilisent les mêmes notions sur des domaines différents : impossible de copier-coller la solution, il faut comprendre pour transposer.
- **Gratuit et en français, sans compromis de contenu.** Contenu complet, de la partie 0 à la partie 12 (mise en production incluse), en français d'abord (traduit en anglais, espagnol, allemand, coréen et chinois simplifié), sans paywall ni partie tronquée réservée à une version payante.

## Operating Context

- Site statique Astro/Starlight, français à la racine (`/`), les cinq traductions sous `/en/`, `/es/`, `/de/`, `/ko/` et `/zh/` (liste dans `src/langues.mjs`).
- Chaque partie est un dossier `partie-N/`, divisé en sections (a, b, c…) qui se terminent le plus souvent par des exercices numérotés (ex. 8.5, 8.6).
- Deux projets fil rouge avancent en parallèle de la partie 3 à la partie 11 : le Loup-Garou (texte) et la marketplace B2B (exercices). La partie 12 contient leurs versions complètes (microservices, Kafka, Kubernetes…), puis deux projets nouveaux et plus courts : une API de reforestation et un CRM pour freelances.
- Un second dépôt public, `nestjs-open-exercices`, fournit un projet NestJS vide et des tests par partie (`npm run test:partie-N`) que l'apprenant fork et vérifie lui-même, avec des solutions de référence validées par CI.
- Aucun compte, aucun backend applicatif pour le cours lui-même : la progression de l'apprenant est suivie côté client (localStorage), sans synchronisation serveur à ce jour — un point identifié comme ouvert, pas comme une contrainte définitive (voir Capabilities and Constraints).

## Capabilities and Constraints

- NestJS 12 dans tous les exemples et exercices.
- Progression stockée en `localStorage`, une clé par numéro d'exercice ; lecture/écriture protégées (`try/catch`), le site reste fonctionnel sans stockage disponible.
- Structure de données existante à réutiliser pour tout nouveau modèle de progression : `data-totaux` (total d'exercices requis par partie, bonus exclus) et `faitsParPartie()` (exercices cochés par partie) dans `src/scripts/progression.ts` / `src/components/Sidebar.astro`.
- Sections marquées `bonus: true` en frontmatter : leurs exercices comptent dans le total validé mais pas dans la complétion d'une partie.
- Toute chaîne d'interface existe dans les six langues (fichiers `src/content/i18n/*.json`).
- Accessibilité déjà engagée : cibles tactiles ≥ 44px, contraste texte ≥ 4.5:1, vrais éléments sémantiques (`<button>`, `<a>`, `<label>`).
- Jamais le nom « Thiercelieux » ni les illustrations du jeu commercial d'Asmodee : le Loup-Garou du cours reste le jeu traditionnel, générique.

## Brand Commitments

- Nom : NestJS Open.
- Ton : tutoiement, phrases courtes, aucun jargon non expliqué.
- Identité visuelle actuelle (palette sombre navy/rose/menthe, typographies, composants Starlight personnalisés) : confirmée comme un acquis à préserver pour ce chantier de conception ; on retravaille le modèle d'information et son affichage, pas l'habillage visuel.

## Evidence on Hand

- Site en production : https://bu7ch.github.io/nestjs-open/
- Dépôt du cours : https://github.com/bu7ch/nestjs-open (public)
- Dépôt d'exercices, avec CI publique vérifiant les solutions de référence : https://github.com/bu7ch/nestjs-open-exercices
- Audit UX du 30/09/2026 (`/impeccable critique`) sur le parcours d'apprentissage (sidebar, progression, pagination, exercices) : score 21/40, rapport persisté dans `.impeccable/critique/`. Constat central, vérifié dans le code : la partie 12 n'ayant aucun exercice, le compteur de parties terminées plafonne structurellement à 12/13.

## Product Principles

1. Rien n'est écrit sans avoir été exécuté : le code des leçons est vérifié en conditions réelles avant publication.
2. Les deux fils rouges (Loup-Garou / marketplace) restent strictement séparés, jamais mélangés dans un même exemple.
3. Le cours reste gratuit et complet ; aucune fonctionnalité pédagogique n'est réservée à une offre payante.
4. La complétion d'un exercice reste une déclaration volontaire de l'apprenant (case cochée), pas une conséquence automatique d'un test qui passe — simplicité et absence de dépendance à une exécution côté élève priment sur l'exactitude parfaite de l'indicateur.
5. Le suivi de progression doit servir la tâche réelle de l'apprenant (savoir où il en est, quoi faire ensuite) au même niveau d'exigence que le contenu pédagogique lui-même.

## Accessibility & Inclusion

Cibles tactiles ≥ 44px, contraste de texte ≥ 4.5:1, navigation clavier complète avec focus visible, vrais éléments sémantiques plutôt que des `<div>` cliquables. Ces engagements s'appliquent à tout nouvel élément de progression (compteurs, indicateurs de reprise, badges bonus).
