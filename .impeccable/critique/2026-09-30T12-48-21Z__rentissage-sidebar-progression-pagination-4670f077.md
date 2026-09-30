---
target: parcours pedagogique (sidebar, progression, pagination, exercices)
total_score: 21
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 2
target_identity: "file:/Users/rodolphe/code/dev/projects/nestjs-open/src/content/docs/partie-3/b-ton-premier-controller.mdx (parcours d apprentissage : sidebar, progression, pagination)"
timestamp: 2026-09-30T12-48-21Z
slug: rentissage-sidebar-progression-pagination-4670f077
---
Method: dual-agent (Assessment A: design review · Assessment B: detector + browser evidence)

## Design Health Score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | Progress is part-grained only ; le suivi de section/exercice n'a aucun état visible, et la barre (piste à 1,27:1 de contraste) reste plate pendant des heures. |
| 2 | Match System / Real World | 3 | Vocabulaire français chaleureux et clair (Partie/Section/Exercice), mais « Section suivante » désigne aussi bien la section suivante qu'une nouvelle partie. |
| 3 | User Control and Freedom | 2 | On peut décocher, mais aucune remise à zéro, export, ni avertissement que tout est local au navigateur. |
| 4 | Consistency and Standards | 2 | Quatre unités de comptage différentes (parties, total du cours, page courante, aucune) ; les bonus sont invisibles dans la sidebar/badges/bloc d'exercices. |
| 5 | Error Prevention | 2 | Aucune protection contre un clic accidentel sur la ligne entière (label englobant le titre), aucun avertissement de perte de données de navigateur. |
| 6 | Recognition Rather Than Recall | 2 | La sidebar ne montre pas les sections déjà faites ; sur mobile, le titre de la section suivante est masqué (confirmé : `text-overflow`, ellipse sur les noms de fichiers de code aussi). |
| 7 | Flexibility and Efficiency | 1 | Aucune reprise, aucun « prochain exercice », le CTA d'accueil est statique quelle que soit la progression. |
| 8 | Aesthetic and Minimalist Design | 3 | Visuellement propre et confirmé par le détecteur (la quasi-totalité de ses signalements sont des faux positifs) ; défauts mineurs réels : piste de la barre à faible contraste, zéro qui ressemble à un 8 à 12px. |
| 9 | Error Recovery | 2 | Le bandeau de repli anglais arrive après le titre en français, sans lien de retour au français. |
| 10 | Help and Documentation | 2 | `/a-propos/` explique bien le vocabulaire, mais rien sur le stockage local, la partie 12 non finissable, ou ce que "terminée" veut dire ; la page est nichée sous un groupe repliable. |
| **Total** | | **21/40** | **Acceptable** |

## Design Specificity Verdict

**Évaluation directe.** L'habillage Starlight est personnalisé (pastilles, fil d'Ariane « Partie 7 · Section c », en-tête mobile « Partie 7, section c », bloc d'exercices à bordure accent avec badge de projet et commande de vérification). Mais le modèle de progression sous-jacent reste générique : une seule unité affichée (la partie entière, 13 fois dans tout le cours) pour un contenu qui se consomme en ~100 sections et centaines d'exercices. La barre, le résumé, les badges de page et le bloc d'exercices comptent chacun quelque chose de différent, sans jamais s'accorder. Rien ne dit « tu es à 2/20 en partie 7, prochain arrêt : 7.10 ». Le vocabulaire est authentique ; le système de suivi, lui, est un docs-site générique avec une barre de progression greffée dessus.

**Vérifié par le code** (indépendamment de l'agent A) : `Sidebar.astro` ne marque une partie « terminée » que si `total > 0 && nbFaits >= total` ; la partie 12 n'a aucun frontmatter `exercices:` sur ses trois pages, donc `total` y vaut 0 et cette partie ne peut jamais être comptée. `nbParties = parties.length` = 13. Le maximum atteignable est donc structurellement 12/13 : **confirmé, ce n'est pas une impression.**

**Scan déterministé.** `impeccable detect` remonte 2 findings sur l'accueil et 23 sur une page de leçon (mêmes résultats en desktop et mobile), mais la quasi-totalité sont des faux positifs une fois vérifiés contre le code source : le style "cramped-padding" du CTA hero et de la bande "parcours" vient de techniques légitimes (`min-height` + flex centré ; fond plein-écran par `box-shadow`) ; 20 des 23 findings de la page de leçon viennent du style natif d'Expressive Code (bibliothèque tierce de blocs de code), pas du code du projet ; le `flat-type-hierarchy` signalé sur le scan de fichiers `dist/` est un artefact du scan (feuilles de style non résolues à cause du chemin de base `/nestjs-open/`), contredit par la mesure réelle en navigateur (h1 48px, h2 35px). Deux findings réels et mineurs subsistent : `transition: width` sur la barre de progression (elle respecte déjà `prefers-reduced-motion`, la vraie correction serait `transform: scaleX()`), et la troncature par ellipse des noms de fichiers longs dans les blocs de code sur mobile.

**Preuves visuelles (superposition du détecteur).** Confirmées sur une copie locale du build (l'injection directe sur le site en production a été bloquée par le navigateur) : les mêmes 2 signalements sur l'accueil et 23 sur la leçon, avec les mêmes vérifications de faux positifs. Le détecteur ne voit donc pas de désordre visuel généralisé ; le problème n'est pas dans le rendu, il est dans le modèle d'information que ce rendu affiche.

## Overall Impression

Le site est visuellement soigné et le vocabulaire pédagogique est authentique ; le détecteur automatique ne trouve presque rien à redire sur le rendu. Mais le système censé répondre à « où en suis-je, et que dois-je faire ensuite ? » — la seule vraie question d'un cours en 13 parties et ~150 pages en autoformation — est sous-dimensionné : il ne suit que la partie entière (13 jalons sur des mois), jamais la section ni l'exercice, il ne peut structurellement jamais atteindre 100%, et il n'existe aucune reprise ni proposition de « prochaine étape ». La plus grande opportunité : construire, sur la base de données déjà présente (`data-totaux`, `faitsParPartie`), un système de progression à grain fin (section, exercice) avec un vrai point de reprise — sans quoi la barre de progression est un gadget plutôt qu'un outil pédagogique.

## What's Working

1. **Le contexte mobile est bien pensé.** `SiteTitle.astro` + `situer()` remplacent le nom du site par « Partie 7, section c », avec une barre de lecture 4px sous l'en-tête (`LectureProgression.astro`). Le fil d'Ariane desktop répète la même information proprement.
2. **Le bloc d'exercices est un vrai point de repère.** Bordure accent 2px, titre « Exercices 7.8 à 7.11 », badge de projet, cases à cocher natives en zone de 44px avec un `:focus-visible` rose confirmé au clavier (`outline: rgb(255,107,134) solid 2px`), et une commande de vérification en pied de bloc. C'est la seule partie de l'UI qui distingue clairement « lire » de « faire ».
3. **La mécanique de progression est solide où elle est utilisée**, et confirmée en direct : les pastilles se mettent à jour en temps réel via l'événement `nj:progression` plus `storage`/`pageshow` (synchro entre onglets et cache retour), le contraste des pastilles « terminée » atteint 9,76:1, la barre porte `aria-valuetext` correct, et le stockage a un repli `try/catch` propre. La fondation technique est prête pour un modèle plus fin, sans nouvelle infrastructure.

## Priority Issues

**[P0] Le cours ne peut structurellement jamais être marqué terminé**
- **Why it matters** : la partie 12 n'a aucun `exercices:` en frontmatter, donc `total` y vaut 0, et le code exige `total > 0` pour compter une partie comme faite. Le maximum est 12/13 (confirmé dans le code, pas une supposition). La ligne d'arrivée d'un cours en 13 parties est structurellement hors d'atteinte, ce qui mine la confiance dans tout l'indicateur.
- **Fix** : soit exclure du dénominateur les parties à `total = 0` (recalculer `nbParties`, `aria-valuemax` et la largeur de la barre sur `Object.values(totaux).filter(n => n > 0).length`), soit donner à la partie 12 un critère de complétion réel (un `<Exercice>` cochable « projet terminé » par capstone). Distinguer visuellement sa pastille (par exemple contour pointillé) si elle reste volontairement non notée.
- **Suggested command**: /impeccable shape

**[P1] La progression est trop grossière : aucun compte par partie ni par bloc d'exercices**
- **Why it matters** : la barre et les pastilles ne bougent qu'à la fin complète d'une partie. Sur une partie de 20 exercices (partie 7), rien ne bouge pendant des heures de travail réel — la piste de la barre elle-même est à peine visible (contraste mesuré 1,27:1 contre son fond). Les données existent déjà (`data-totaux`, `faitsParPartie()`) mais ne sont jamais affichées à un grain utile.
- **Fix** : ajouter un compteur « n/total » par partie dans la sidebar (à côté de chaque résumé de partie, tiré de `data-totaux`/`faitsParPartie`), faire mesurer la barre principale sur le total d'exercices requis plutôt que sur les parties, et ajouter un compteur live « 2/4 faits » dans l'en-tête de chaque bloc `Exercices.astro`, avec un changement d'état (bordure, libellé « Section validée ») une fois complet.
- **Suggested command**: /impeccable shape, puis /impeccable layout pour l'intégration visuelle

**[P1] Aucune reprise, aucun « prochain exercice »**
- **Why it matters** : revenir après une pause est l'action la plus fréquente d'un cours en autoformation. Le CTA d'accueil affiche toujours « Commencer la partie 0 », même avec des dizaines d'exercices déjà validés, et la sidebar ne pointe jamais vers l'exercice suivant.
- **Fix** : mémoriser la dernière page visitée (`nestjs-open:derniere-page`) et faire réécrire le CTA principal en « Reprendre : Partie 7 · c Protéger les routes » quand cette clé existe ; ajouter un lien « Prochain exercice : 7.10 → » dans le bloc de progression de la sidebar, à partir du premier exercice non bonus non coché.
- **Suggested command**: /impeccable shape

**[P2] Les sections bonus sont visuellement identiques aux sections obligatoires**
- **Why it matters** : rien dans la sidebar, les badges de page ou le bloc d'exercices ne signale qu'une section est bonus (seule la prose de l'encadré « Avant de commencer » le mentionne). Un débutant fait tout et s'épuise ; tout le monde ne comprend pas pourquoi 26 exercices validés ne suffisent pas à terminer la partie.
- **Fix** : ajouter un badge « bonus » dans la sidebar (`SidebarListe.astro`) et dans les badges de page (`PageTitle.astro`), et une mention explicite « ne compte pas pour terminer la partie » dans `Exercices.astro` quand le prop `bonus` est vrai.
- **Suggested command**: /impeccable clarify

**[P2] La pagination masque les changements de partie et tronque ses cibles sur mobile**
- **Why it matters** : passer de la dernière section d'une partie à l'introduction de la suivante s'affiche comme un simple « Section suivante », sans annoncer le changement de partie ; sur mobile, le titre de la section suivante est en `sr-only` (confirmé par le détecteur : `text-overflow`, et par du texte de bloc de code tronqué par ellipse dans le même gabarit). L'apprenant change de partie sans le savoir, et ne voit jamais où mène « suivant » sur mobile.
- **Fix** : quand la partie change, remplacer le libellé par « Partie 8 : Le cycle de vie d'une requête » plutôt que « Section suivante » ; afficher un titre tronqué en une ligne sous « Section suivante » sur mobile au lieu de le masquer.
- **Suggested command**: /impeccable clarify, /impeccable adapt

## Persona Red Flags

**Jordan (débutant, jamais suivi ce type de cours)** : voit « 0 partie terminée sur 13 » avec une barre invisible dès la première page, et après avoir coché deux exercices la barre ne bouge toujours pas — elle peut croire que c'est cassé. Ne peut pas distinguer les sections bonus (g/h en partie 7) des sections obligatoires : même style dans la sidebar. Ne sait pas que sa progression est propre à ce navigateur (rien sur `/a-propos/` ne le dit) : un changement d'appareil repart de zéro. Sur mobile, « Section suivante » en fin de partie 7 l'amène silencieusement à l'introduction de la partie 8. La page qui explique le vocabulaire est nichée sous un groupe repliable « Le cours », facile à manquer.

**Alex (utilisateur pressé, veut naviguer et suivre vite)** : aucune reprise, aucun « prochain exercice non fait » ; le CTA d'accueil reste « Commencer la partie 0 » quel que soit l'état. Ne peut pas voir en un coup d'œil quelle partie a des exercices en attente (aucun compte n/total visible). Aucune action groupée, aucune remise à zéro, aucun export. Les lignes de section n'ont aucun état « fait », donc reconnaître « j'ai fini c et d » est impossible sans rouvrir chaque page.

## Minor Observations

- Sur une pastille terminée, la coche remplace le numéro de partie (`display:none`) : une colonne de pastilles vertes perd ses repères numériques.
- Le résumé « Ta progression » est en texte discret 14px sur deux lignes de prose ; des chiffres en gras ou en police mono scanneraient plus vite.
- Le groupe repliable « Le cours » ne contient qu'un seul lien (« À propos ») : une ligne et un chevron gaspillés.
- Le motif « Introduction » (sans lettre) contre « a · … » (avec lettre) est incohérent, et le fil d'Ariane ne s'affiche pas du tout sur les pages d'introduction.
- Le zéro en police mono JetBrains dans les pastilles à 12px a été confondu avec un 8 sur plusieurs captures desktop (lisible en mobile à 2×) : vérifier la lisibilité à cette taille.
- L'anneau de focus visible au clavier sur les `<summary>` de la sidebar est le style par défaut du navigateur (bleu clair), différent du rose utilisé sur les cases d'exercices : deux styles de focus cohabitent.
- L'anneau de focus rose des cases à cocher est exactement la même couleur que la bordure de la carte d'exercices : les deux accents se font concurrence visuellement.
- Confirmé en direct : cocher un exercice ne change que la case elle-même (aucun style de ligne, pas de barré ni d'étiquette « fait »).
- `transition: width` sur la barre de progression (déjà protégée par `prefers-reduced-motion`) gagnerait à devenir `transform: scaleX()`, plus performant.
- Sur mobile, les noms de fichiers longs dans les blocs de code sont tronqués par ellipse (`auth/utilisateur-courant.decorator.ts`, etc.) : comportement par défaut d'Expressive Code, coût UX réel mais mineur.

## Questions to Consider

1. L'unité réelle de progression est-elle la partie (13 jalons sur des mois) ou la section (une centaine de jalons) ? Si les apprenants vivent au niveau section, pourquoi rien ne les suit ?
2. La complétion doit-elle être définie par le site ou par les tests ? `npm run test:partie-7` connaît déjà la vérité : la case à cocher devrait-elle en être le miroir plutôt qu'une déclaration indépendante ?
3. Que devrait-il se passer à l'instant précis où le dernier exercice d'une partie est coché ? Aujourd'hui, la réponse est « un cercle de la sidebar que tu ne regardes pas devient vert » — qu'est-ce qui donnerait envie de revenir demain ?
