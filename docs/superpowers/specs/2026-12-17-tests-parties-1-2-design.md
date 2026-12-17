# Tests des parties 1 et 2

## Pourquoi

Les parties 3 à 11 ont des tests dans le dépôt d'exercices ; les parties 1 et 2 n'en ont pas. L'élève débutant
est celui qui a le plus besoin de savoir si son code est juste.

## Approches envisagées

1. **Tout tester (choisie).** Chaque consigne nomme un fichier et demande d'exporter ce qui est testé ; les
   serveurs de la partie 2 sont lancés tels quels (`node serveur.mjs`) et interrogés sur le port 3000.
2. Comparer seulement ce que les fichiers affichent : fragile (une virgule fait échouer), vérifie peu.
3. Partie 2 seulement : aucune consigne de la partie 1 à changer, mais la partie 1 reste à cocher à la main.

## Où l'élève écrit

Dans le dépôt d'exercices, dès la partie 1 : dossiers `partie-1/` et `partie-2/` à la racine (créés vides avec
un `README.md` d'une ligne). Le code du cours ne change pas, seules les consignes précisent fichier et `export`.

| Exercice | Fichier | Ce qui est testé |
|---|---|---|
| 1.1 | `partie-1/decrire.mjs` | `decrire` exportée : rôle connu et absent ; pas de `var`, une `=>`, un template literal |
| 1.2 | `partie-1/village.mjs`, `partie-1/main.mjs` | `ajouterJoueur` renvoie un nouveau village, l'original intact ; `main.mjs` l'importe et s'exécute |
| 1.3 | `partie-1/votes.mjs` | `compterVotes()` vaut 0 ; comptage correct |
| 1.4 à 1.7 | `partie-1/asynchrone.mjs` | `attendre` (délai, valeur `undefined`) ; `attendreEnParallele()` (nouvelle : 500 et 800 ms, renvoie le temps écoulé, ~800 ms) ; `chargerJoueur` (callback), `chargerJoueurPromesse` (rompue si `id` manque) ; `chargerJoueurAvecRepli` |
| 1.8 à 1.11 | `partie-1/types.ts` | fonctions appelées ; le fichier compile (TypeScript, réglages par défaut comme `npx tsc`) ; `phaseSuivante('matin')` refusé ; `presenterVillage('X')` accepté |
| 1.12 à 1.14 | `partie-1/joueur.ts` | classe `Joueur` (`implements JoueurDonnees`, `estVivant`) ; à l'import, sans instance : `Classe chargée : Joueur` et `Déclarée à …` |
| 2.1 à 2.4 | `partie-2/serveur.mjs` | `GET /` → `Bonjour !` ; liste, 404 `Route inconnue`, `/:id`, `?tri=nom`, `POST` 201 |
| 2.5, 2.7 | `partie-2/projet/package.json` | `"type": "module"`, scripts `start` et `dev` |
| 2.8 à 2.14 | `partie-2/projet/serveur.js` | routes Express, 404 `Village introuvable`, `POST` 201, `?nom=` sans casse, journal (méthode et URL dans la sortie), `x-pseudo` → 400, 404 `Route inconnue` |

Restent à vérifier soi-même : 2.6 (questions), le redémarrage de 2.7.

Consignes à ajuster en conséquence : 2.2 garde `GET /` → `Bonjour !` (sinon 2.1 échouerait après 2.2) ; 2.5
**copie** `serveur.mjs` dans `partie-2/projet/` au lieu de le déplacer (les tests 2.1 à 2.4 en ont encore
besoin) ; 1.5 donne son nom à la fonction parallèle ; 1.6 précise que la promesse est rompue sans `id`.

## Dépôt d'exercices

- Tests dans `exercices/partie-1/` et `exercices/partie-2/`, scripts `test:partie-1` et `test:partie-2`.
- Port 3000 déjà pris : le test le dit (« arrête ton serveur ») au lieu d'échouer au hasard.
- `partie-1/tsconfig.json` avec les réglages par défaut, pour que l'éditeur dise la même chose que `npx tsc`
  (le `tsconfig.json` racine active les décorateurs « NestJS ») ; `partie-1/*.js` ignorés par Git (sorties de `tsc`).
- Solutions sur la branche `solutions` : `partie-1/partie-1/…`, `partie-2/partie-2/…` (même forme que les autres :
  le contenu à copier à la racine). `npm run solution 1` affiche la bonne commande `git diff`.
- `npm run reprendre` : à partir de 4 seulement (reprendre 2 ou 3 supprimerait `src/`).
- README : la ligne de chaque partie dans le tableau, et une courte section.

## Cours (six langues)

- Introductions des parties 1 et 2 : forker/cloner le dépôt d'exercices, `npm install`, travailler dans `partie-1/`.
- Consignes ajustées comme ci-dessus ; `PARTIES_AVEC_TESTS` reçoit 1 et 2.
- Traductions selon `docs/traduction.md`, code identique au français.
