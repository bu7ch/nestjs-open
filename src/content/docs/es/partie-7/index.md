---
title: "Parte 7 · Autenticación"
description: "Hash de contraseñas, JWT, guards, roles, refresh token, límite de intentos y dos alternativas: Passport y Clerk."
sidebar:
  label: Introducción
  order: 0
---

Hash de contraseñas, JWT, guards, roles, refresh token, límite de intentos y dos alternativas: Passport y Clerk.

Hasta ahora, tu API le responde a cualquiera. Cualquier visitante puede crear una aldea, listar los jugadores o modificar un producto. En esta parte vas a plantearte dos preguntas distintas, que no hay que confundir:

- **¿Quién eres?** Es la **autenticación**: demostrar tu identidad, con una contraseña.
- **¿Qué tienes permitido hacer?** Es la **autorización**: un jugador no puede eliminar una aldea, un vendedor no modifica los productos de otro.

## Lo que vas a construir

- **Hombres Lobo (en el texto)**: el registro y el inicio de sesión de los jugadores, los tokens JWT y su renovación, los roles `joueur` («jugador») y `admin`, y la regla de que cada uno solo puede unirse a una aldea en su propio nombre.
- **Marketplace (en tus ejercicios)**: las cuentas de comprador, vendedor y admin, con un vendedor que solo puede modificar sus propios productos.

## Lo que vas a hacer

- **a.** Hashear las contraseñas: no guardar nunca una contraseña, solo su hash.
- **b.** Registro e inicio de sesión: emitir un token JWT y entender qué contiene.
- **c.** Proteger las rutas: un guard que verifica el token en toda la aplicación.
- **d.** Los roles y la propiedad: autorizar según quién eres y según lo que te pertenece.
- **e.** El refresh token: tokens cortos, renovables y revocables.
- **f.** Protegerse de los abusos: limitar los intentos de inicio de sesión, cabeceras de seguridad y CORS.
- **g. (extra)** Passport, la biblioteca de autenticación más extendida en torno a NestJS.
- **h. (extra)** Clerk, un servicio que se encarga de la autenticación por ti.

:::caution[La seguridad no se arregla después]
Esta parte te enseña los mecanismos, no te convierte en experto en seguridad. En un proyecto real, apóyate en bibliotecas probadas (como aquí) en lugar de reinventar un mecanismo, y pide que alguien revise todo lo que tenga que ver con la autenticación.
:::
