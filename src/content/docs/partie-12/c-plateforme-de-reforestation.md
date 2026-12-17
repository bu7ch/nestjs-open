---
title: "c · API de reforestation"
description: "Cahier des charges d'une plateforme où un appel d'API fait planter un vrai arbre."
sidebar:
  order: 3
---

## Le concept

Des entreprises et des particuliers « plantent » ou « adoptent » des arbres en appelant un endpoint. Une boutique en ligne peut, par exemple, planter un arbre à chaque commande, avec une ligne de code.

Chaque client a sa clé API, ses limites de débit et ses webhooks. Ce qui rend le projet original : ton backend devient un outil d'impact écologique. Un appel d'API déclenche une action réelle, une plantation.

## Objectifs

| Objectif | Cible |
|---|---|
| Clients (entreprises et particuliers) | 2 000 |
| Demandes de plantation par jour | 50 000 |
| Réponse à une demande | < 300 ms (la plantation, elle, se fait plus tard) |
| Doublons | Aucun : un arbre payé est planté une fois, et une seule |
| Webhooks | Réessayés pendant 24 h en cas d'échec |

## Périmètre

**Inclus** : comptes clients, clés API (création, rotation, révocation), limites de débit par client et par offre, API GraphQL pour planter, adopter et suivre ses arbres, suivi en temps réel par WebSocket, file d'attente des plantations, webhooks signés, tableau des impacts (arbres plantés, CO₂ estimé).

**Exclus** : interface web ou mobile, paiement réel (facturation simulée), vraie intégration avec des pépinières.

Les pépinières partenaires sont **simulées** : un petit service répond après un délai, accepte ou refuse la plantation, puis envoie une photo et des coordonnées GPS. Tu n'as besoin d'aucun partenaire réel pour faire le projet.

## Le cycle d'une plantation

Une plantation suit une state machine :

```
DEMANDÉE → EN FILE → CONFIÉE AU PARTENAIRE → PLANTÉE → VÉRIFIÉE
                              ↓
                           REFUSÉE → EN FILE (autre partenaire)
```

L'API répond tout de suite à la demande, avec l'état `DEMANDÉE`. La suite se passe dans une file de tâches. À chaque changement d'état, le client reçoit un webhook et un événement WebSocket.

La règle centrale : **un arbre payé = un arbre planté, une seule fois**. Un client peut renvoyer la même requête après une coupure réseau. Grâce à une clé d'idempotence, la deuxième requête renvoie la plantation déjà créée au lieu d'en créer une autre. Sans cette garantie, le compteur d'arbres affiché aux clients devient faux.

## Ce que tu réutilises du cours

Ce projet n'existe pas en version simple dans le cours, mais toutes ses briques y sont.

| Brique | Où la revoir |
|---|---|
| API GraphQL | Partie 5, section g |
| Limites de débit | Partie 7, section f |
| Clés API vérifiées par un guard | Partie 7, section c |
| Temps réel par WebSocket | Partie 11, section a |
| Canaux privés (un client ne voit que ses arbres) | Partie 11, section b |
| File de tâches pour les plantations | Partie 11, section d |
| Webhooks et idempotence | Partie 11, section e |

## Stack

NestJS 12, GraphQL (Apollo), PostgreSQL 16, Redis 7 pour les limites de débit et la file de tâches (BullMQ), Socket.io, Docker Compose.

## Planning indicatif

Environ 10 semaines : comptes et clés API, limites de débit, API GraphQL, file de plantation et partenaire simulé, webhooks signés et réessais, suivi en temps réel, tableau des impacts, tests de charge, déploiement.
