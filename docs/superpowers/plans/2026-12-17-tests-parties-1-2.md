# Tests des parties 1 et 2 — plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** tester automatiquement les exercices des parties 1 et 2 dans le dépôt d'exercices.
**Architecture:** fichiers de l'élève dans `partie-1/` et `partie-2/` ; Vitest importe les modules (partie 1),
lance les serveurs comme des processus et les interroge sur le port 3000 (partie 2) ; l'API TypeScript
vérifie la compilation. Solutions sur la branche `solutions`.
**Tech Stack:** Vitest, TypeScript 6 (API), Node `child_process`, `fetch`.
**Spec:** `docs/superpowers/specs/2026-12-17-tests-parties-1-2-design.md`

## Global Constraints

- Noms de fichiers, d'exports et chaînes exactement ceux de la spec (`Route inconnue`, `Village introuvable`,
  `En-tête x-pseudo manquant`, `Bonjour !`, `Classe chargée : Joueur`, `Déclarée à`).
- Titres de tests au format `N.M · …` (lu par `npm run exo`).
- Cours : six langues, code identique, `npm test` et `npm run build` verts.

## Review Focus

- Port 3000 occupé par le serveur de l'élève : message clair, pas d'échec obscur (test dans la tâche 2).
- Fichier absent : l'erreur nomme le fichier à créer et l'exercice (tâches 1 et 2).
- Serveur qui plante au démarrage : sa sortie d'erreur est montrée (tâche 2).
- Processus serveur jamais orphelin après les tests, même en échec (tâche 2, `afterAll`).
- `reprendre 2` / `reprendre 3` ne suppriment pas `src/` (tâche 3).

---

### Task 1: partie 1 — tests et solution
**Files:** Create `exercices/partie-1/aide.ts` (charger un fichier de `partie-1/` avec message, compiler avec l'API TS),
`exercices/partie-1/javascript.spec.ts` (1.1–1.7), `exercices/partie-1/typescript.spec.ts` (1.8–1.14),
`partie-1/README.md`, `partie-1/tsconfig.json` ; solution `solutions/partie-1/partie-1/*`.
- [ ] Écrire les tests (assertions de la spec), les voir échouer sur `partie-1/` vide avec un message utile.
- [ ] Écrire la solution, `npm run verifier:solutions 1` vert.

### Task 2: partie 2 — tests et solution
**Files:** `exercices/partie-2/aide.ts` (`lancerServeur(fichier, cwd)` → `{ url, sortie(), arreter() }`, vérifie le port libre),
`exercices/partie-2/http.spec.ts` (2.1–2.4), `exercices/partie-2/express.spec.ts` (2.5, 2.7–2.14) ; solution `solutions/partie-2/partie-2/*`.
- [ ] Tests, échec propre sans fichier, port occupé testé à la main.
- [ ] Solution, `npm run verifier:solutions 2` vert.

### Task 3: scripts, configuration, README du dépôt d'exercices
`package.json` (`test:partie-1`, `test:partie-2`), `.gitignore` (`/partie-1/*.js`), `tsconfig.build.json` inchangé (src seul),
`scripts/reprendre.mjs` (à partir de 4), `scripts/solution.mjs` (commande `git diff` selon la partie), `README.md`.
- [ ] `npm run exo 1.3`, `npm run solution 1`, `npm run reprendre 3` (refus) vérifiés. Commit sur les deux branches.

### Task 4: cours
Consignes des parties 1 et 2, introductions, `PARTIES_AVEC_TESTS`, cinq traductions (`docs/traduction.md`).
- [ ] `npm test`, `npm run build`. Commit.
