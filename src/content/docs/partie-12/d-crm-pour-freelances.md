---
title: "d · CRM pour freelances"
description: "Cahier des charges d'un CRM léger, pensé pour une personne qui travaille seule."
sidebar:
  order: 4
---

## Le concept

Un CRM (outil de gestion de la relation client) léger et opinionné, fait pour les freelances : clients, pipeline de prospects, factures en PDF, tableau de bord et objectifs de revenus.

Les CRM classiques sont pensés pour des équipes commerciales : trop de champs, trop d'écrans, trop de réglages pour une personne seule. Ici, on choisit un flux de travail minimal et on l'assume. Le projet t'entraîne à prendre des décisions d'architecture, et à les justifier.

## Objectifs

| Objectif | Cible |
|---|---|
| Utilisateurs | 1 compte = 1 freelance, aucun partage de données entre comptes |
| Génération d'une facture PDF | < 2 s |
| Numérotation des factures | Continue, sans trou ni doublon |
| Emails transactionnels | Envoyés en arrière-plan, jamais pendant la requête |
| Tableau de bord | < 300 ms, même avec 5 ans de factures |

## Périmètre

**Inclus** : inscription et connexion, fiches clients, pipeline de prospects (lead → devis envoyé → gagné ou perdu), devis et factures avec génération de PDF, envoi par email, relances des factures impayées, tableau de bord (chiffre d'affaires, factures en retard, taux de conversion) et objectif de revenus mensuel.

**Exclus** : interface web ou mobile, travail en équipe et rôles, paiement en ligne, comptabilité (export CSV seulement).

## Le flux de travail

```
PROSPECT → DEVIS ENVOYÉ → GAGNÉ → FACTURE ÉMISE → PAYÉE
                ↓                       ↓
              PERDU                 EN RETARD → RELANCE
```

Un prospect gagné devient un client. Son devis se transforme en facture en un appel. Une facture émise ne se modifie plus : pour corriger une erreur, on émet un avoir. C'est une obligation légale dans beaucoup de pays, et une bonne occasion de protéger tes données avec des règles métier.

## Les décisions assumées

Un produit opinionné fait des choix à la place de l'utilisateur. Écris chaque décision et sa raison dans un fichier `DECISIONS.md` du dépôt. Par exemple :

- un seul utilisateur par compte : pas de rôles, donc pas de guard de rôles à maintenir ;
- un pipeline à étapes fixes, non configurables ;
- une seule devise par compte ;
- des modules par domaine (`auth`, `clients`, `leads`, `facturation`, `statistiques`), qui ne lisent jamais directement les tables d'un autre module.

## Ce que tu réutilises du cours

| Brique | Où la revoir |
|---|---|
| Modules par domaine | Partie 3, section c |
| Prisma | Partie 5, section f |
| Connexion et jetons | Partie 7, section b |
| Guards qui valident les jetons | Partie 7, section c |
| Chaque freelance ne voit que ses données | Partie 7, section d |
| Pagination des listes | Partie 9, section c |
| Envoi des emails en file de tâches | Partie 11, section d |

Deux notions sont nouvelles : générer un PDF côté serveur (avec une bibliothèque comme PDFKit, ou un navigateur sans interface comme Playwright), et envoyer des emails transactionnels avec un service spécialisé (Resend, Postmark, Brevo…).

## Stack

NestJS 12, Prisma, PostgreSQL hébergé sur NeonDB, PDFKit ou Playwright, un service d'emails transactionnels, Redis 7 et BullMQ pour l'envoi en arrière-plan.

## Planning indicatif

Environ 8 semaines : authentification, clients, pipeline de prospects, devis et factures, génération de PDF, emails et relances, tableau de bord et objectifs, déploiement.
