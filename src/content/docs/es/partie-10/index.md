---
title: "Parte 10 · Puesta en producción"
description: "Docker, CI/CD con GitHub Actions, logs, health checks y despliegue."
sidebar:
  label: Introducción
  order: 0
---

Docker, CI/CD con GitHub Actions, logs, health checks y despliegue.

Tu API funciona en tu máquina, con `npm run start:dev`, un `.env` al lado y una base de datos en un contenedor. En producción ya no existe nada de eso: no hay archivo `.env`, no hay `nest` para recompilar, nadie mira la consola y el servidor puede detenerse en cualquier momento para una actualización. Esta parte transforma tu proyecto en algo que se puede **entregar**: una imagen que arranca igual en todas partes, que se niega a arrancar si está mal configurada, que dice si está bien, que escribe logs que una máquina sabe leer y que se detiene sin dejar tirados a los jugadores en plena partida. Después lo automatizamos: cada `git push` lanza los tests y construye la imagen.

Como desde el principio del curso, todo lo que se muestra aquí se ha ejecutado: los tamaños de las imágenes, los tiempos de construcción, los mensajes de error y los códigos de estado son los que hemos medido.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: una configuración validada para producción, una imagen Docker ligera que se ejecuta sin permisos de administrador, un `docker-compose.yml` completo (API, PostgreSQL, Redis, migraciones), rutas de salud, logs en JSON con el identificador de la petición, una parada limpia y un workflow de GitHub Actions que prueba y luego publica la imagen.
- **Marketplace (en tus ejercicios)**: la misma puesta en producción, desde la validación del entorno hasta la imagen publicada en el registro de GitHub, y un ensayo de despliegue.

## Lo que vas a hacer

- **a.** Configurar para producción: `NODE_ENV`, un entorno validado al arrancar y secretos que no aparecen en ninguna parte del código.
- **b.** Una imagen Docker: multietapa, ligera, sin `root`, con una caché eficaz y migraciones que se ejecutan sin `nest`.
- **c.** Docker Compose al completo: la API, PostgreSQL y Redis, arrancados en el orden correcto.
- **d.** Salud, logs y parada limpia: `/sante` («salud»), logs en JSON y un `SIGTERM` que deja terminar las peticiones en curso.
- **e.** Integración y entrega continuas con GitHub Actions, y el principio de un despliegue.

:::note[Lo que esta parte da por hecho]
Se apoya en la aplicación de las partes 5 a 9: `docker-compose.yml`, migraciones y `data-source.ts` (parte 5), tests con Vitest y base de datos `_test` (parte 6), autenticación, `THROTTLE_ACTIF` y helmet (parte 7), `RequeteIdMiddleware`, `ToutesExceptionsFilter` y la ruta `/sante` (parte 8), Swagger y `configurerApp` (parte 9). Necesitas Docker (o Podman, consulta la parte 5) y una cuenta de GitHub para la sección e.
:::
