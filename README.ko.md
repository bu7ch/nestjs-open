# NestJS Open

[Français](README.md) · [English](README.en.md) · [Español](README.es.md) · [Deutsch](README.de.md) · **한국어** · [简体中文](README.zh.md)

NestJS를 기초부터 배우는 무료 온라인 강좌예요. Astro Starlight로 만들었어요.

- **강좌 읽기**: <https://bu7ch.github.io/nestjs-open/ko/>
- **연습 문제 저장소**: <https://github.com/bu7ch/nestjs-open-exercices>

## 로컬에서 사이트 실행하기

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # 오류 없이 끝나야 해요
npm test        # 연습 문제, 참조, 번역을 확인해요
```

## 콘텐츠 구성

- `src/content/docs/`: 프랑스어 콘텐츠(기본 언어이고 루트 `/`에서 제공돼요)
- `src/content/docs/{en,es,de,ko,zh}/`: 영어, 스페인어, 독일어, 한국어, 중국어(간체) 번역. `/en/`, `/es/` 등에서 제공돼요.
- 모든 페이지는 모든 언어로 있어야 하고, `npm test`가 이를 확인해요. 기준은 프랑스어예요. 규칙과 용어집(프랑스어): [docs/traduction.md](docs/traduction.md). 언어 목록: `src/langues.mjs`.
- 각 파트는 `partie-N/` 폴더예요. 섹션 순서는 frontmatter의 `sidebar.order`로 정해요.
- 파트를 추가하려면 폴더를 만들고 `src/parties.mjs`의 `parties` 배열에 추가하세요.

## 연습 문제

`.mdx` 파일에서 이렇게 써요.

```mdx
import Exercices from '../../../../components/Exercices.astro';
import Exercice from '../../../../components/Exercice.astro';

<Exercices partie={3} de={1} a={1}>
  <Exercice numero="3.1" titre="제목">문제 설명…</Exercice>
</Exercices>
```
