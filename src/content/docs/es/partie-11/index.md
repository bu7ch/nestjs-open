---
title: "Parte 11 · Para ir más lejos"
description: "Tiempo real con WebSockets, temporizadores que sobreviven a un reinicio, colas de tareas y webhooks."
sidebar:
  label: Introducción
  order: 0
---

Tiempo real con WebSockets, temporizadores que sobreviven a un reinicio, colas de tareas y webhooks.

Hasta ahora, tu API solo hablaba cuando le hacían una pregunta: llega una petición, sale una respuesta. Un juego de Hombres Lobo en línea necesita más. El servidor debe **avisar** a los jugadores cuando cae la noche, sin esperar a que lo pregunten. Debe contar el tiempo de una fase, aunque lo reiniciemos a mitad. Y debe aceptar mensajes enviados por servicios que no son tus clientes. Cada una de estas capacidades abre una nueva forma de dejar pasar información a quien no debería verla: ese es el hilo conductor de esta parte.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: un chat de la aldea durante el día y un chat privado de los lobos por la noche, donde los muertos callan y del que no se filtra ningún secreto; una reconexión que recupera lo que te has perdido; fases que cambian solas a su hora, incluso después de un reinicio; el envío en segundo plano del resumen de fin de partida; y un webhook de «pase premium» firmado y tratado una sola vez.
- **Marketplace (en tus ejercicios)**: los pedidos notificados en tiempo real al vendedor, por un WebSocket autenticado, la cancelación automática de los pedidos sin pagar, la importación de un catálogo CSV en una cola de tareas, y un webhook de pago firmado e idempotente.

## Lo que vas a hacer

- **a.** El tiempo real con WebSockets: un gateway, salas por aldea y eventos tipados.
- **b.** Canales privados y autenticados: el token verificado al conectarse, el chat de los lobos, los muertos y la reconexión.
- **c.** Las fases y los temporizadores: jobs diferidos en Redis con BullMQ, que se cancelan, se reprograman y sobreviven a un reinicio.
- **d.** Las colas de tareas en general: productor y consumidor, reintentos, fallo definitivo, duplicados. *Bonus.*
- **e.** Webhooks e idempotencia: verificar una firma, eliminar duplicados, repetir. *Bonus.*

Las secciones **d** y **e** son un **bonus**: sus ejercicios no se exigen para terminar la parte. La sección c ya te enseña suficiente BullMQ para el resto del curso.

:::note[Lo que esta parte da por hecho]
Se apoya en la aplicación de las partes 5 a 10: aldeas y participaciones en base de datos (parte 5), tests con Vitest y base de datos de test (parte 6), autenticación con JWT y guard global `AuthGuard` (parte 7), filtro de excepciones y reglas del juego (parte 8), y el servicio **Redis** de tu `docker-compose.yml` (parte 10), que necesitan las secciones c y d. Los tests de extremo a extremo reutilizan `configurerApp` y la base de datos `_test`, y necesitan Redis, como desde la parte 10.
:::
