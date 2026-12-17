---
title: "Part 2 · Node.js and a first server"
description: "An HTTP server written by hand, then with Express, to understand what a framework like NestJS will bring you."
sidebar:
  label: Introduction
  order: 0
---

An HTTP server written by hand, then with Express, to understand what a framework like NestJS will bring you.

You will write the same small server twice: by hand with Node's `http` module, then with Express. At each step, you will see what the next layer saves you from writing yourself. This is exactly what NestJS will do even better, starting in part 3.

## What you will do

- **a.** The built-in `http` module: a server with no dependencies at all.
- **b.** npm and `package.json`: turn a folder of scripts into a real project.
- **c.** Express: the same server, with a lot less code.
- **d.** Middlewares: the building block Express shares with NestJS.

## Your exercises

As in part 1, in the exercises repository, this time in the `partie-2/` folder. The tests start your server themselves, on port 3000: stop yours (Ctrl+C) before `npm run test:partie-2`.
