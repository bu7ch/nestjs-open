# NestJS Open

[Français](README.md) · [English](README.en.md) · **Español** · [Deutsch](README.de.md) · [한국어](README.ko.md) · [简体中文](README.zh.md)

Un curso en línea gratuito para aprender NestJS desde cero, hecho con Astro Starlight.

- **Leer el curso**: <https://bu7ch.github.io/nestjs-open/es/>
- **Repositorio de ejercicios**: <https://github.com/bu7ch/nestjs-open-exercices>

## Ejecutar el sitio en local

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # debe terminar sin errores
npm test        # comprueba los ejercicios, las referencias y las traducciones
```

## Organización del contenido

- `src/content/docs/`: contenido en francés (idioma por defecto, servido en la raíz `/`)
- `src/content/docs/{en,es,de,ko,zh}/`: traducciones al inglés, español, alemán, coreano y chino simplificado, servidas en `/en/`, `/es/`, etc.
- Cada página existe en todos los idiomas: `npm test` lo comprueba. El francés es la referencia. Reglas y glosario (en francés): [docs/traduction.md](docs/traduction.md). Lista de idiomas: `src/langues.mjs`.
- Cada parte es una carpeta `partie-N/`. El orden de las secciones se define con `sidebar.order` en el frontmatter.
- Para añadir una parte: crea la carpeta y añádela al array `parties` de `src/parties.mjs`.

## Ejercicios

En un archivo `.mdx`:

```mdx
import Exercices from '../../../../components/Exercices.astro';
import Exercice from '../../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="Título">Enunciado…</Exercice>
</Exercices>
```
