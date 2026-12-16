---
title: "파트 2 · Node.js와 첫 서버"
description: "HTTP 서버를 직접 만들고, 다시 Express로 만들어 봐요. NestJS 같은 프레임워크가 무엇을 해 주는지 이해하게 돼요."
sidebar:
  label: 소개
  order: 0
---

HTTP 서버를 직접 만들고, 다시 Express로 만들어 봐요. NestJS 같은 프레임워크가 무엇을 해 주는지 이해하게 돼요.

같은 작은 서버를 두 번 작성할 거예요. 먼저 Node의 `http` 모듈로 직접, 그다음 Express로요. 단계마다 다음 계층 덕분에 무엇을 직접 쓰지 않아도 되는지 보게 돼요. 파트 3부터는 NestJS가 바로 그 일을 더 잘해 줘요.

## 이 파트에서 할 일

- **a.** 내장 `http` 모듈: 의존성이 하나도 없는 서버.
- **b.** npm과 `package.json`: 스크립트 폴더를 진짜 프로젝트로 바꾸기.
- **c.** Express: 같은 서버를 훨씬 적은 코드로.
- **d.** 미들웨어: Express와 NestJS가 함께 쓰는 구성 요소.
