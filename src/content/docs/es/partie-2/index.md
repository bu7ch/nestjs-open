---
title: "Parte 2 · Node.js y un primer servidor"
description: "Un servidor HTTP escrito a mano y luego con Express, para entender lo que te va a aportar un framework como NestJS."
sidebar:
  label: Introducción
  order: 0
---

Un servidor HTTP escrito a mano y luego con Express, para entender lo que te va a aportar un framework como NestJS.

Vas a escribir varias veces el mismo pequeño servidor: primero a mano con el módulo `http` de Node y luego con Express. En cada etapa verás lo que la capa siguiente te ahorra escribir; es exactamente lo que NestJS hará todavía mejor, a partir de la parte 3.

## Lo que vas a hacer

- **a.** El módulo `http` nativo: un servidor sin ninguna dependencia.
- **b.** npm y `package.json`: convertir una carpeta de scripts en un proyecto de verdad.
- **c.** Express: el mismo servidor, con mucho menos código.
- **d.** Los middlewares: la pieza que Express comparte con NestJS.

## Tus ejercicios

Como en la parte 1, en el repositorio de ejercicios, esta vez en la carpeta `partie-2/`. Los tests arrancan ellos mismos tu servidor, en el puerto 3000: detén el tuyo (Ctrl+C) antes de `npm run test:partie-2`.
