---
title: "파트 10 · 프로덕션 배포"
description: "Docker, GitHub Actions를 이용한 CI/CD, 로그, 헬스 체크, 배포."
sidebar:
  label: 소개
  order: 0
---

Docker, GitHub Actions를 이용한 CI/CD, 로그, 헬스 체크, 배포를 다뤄요.

지금 API는 네 컴퓨터에서 `npm run start:dev`로 돌아가고, 옆에는 `.env`가, 컨테이너 안에는 데이터베이스가 있어요. 프로덕션에는 이 중 아무것도 없어요. `.env` 파일도, 다시 컴파일해 줄 `nest`도, 콘솔을 지켜보는 사람도 없고, 서버는 업데이트 때문에 언제든 멈출 수 있어요. 이 파트에서는 프로젝트를 실제로 **전달할 수 있는** 것으로 바꿔요. 어디서나 똑같이 시작하고, 설정이 잘못되면 시작을 거부하고, 자기 상태를 알려 주고, 기계가 읽을 수 있는 로그를 쓰고, 게임 중인 플레이어의 연결을 끊지 않고 종료되는 이미지예요. 그다음에는 자동화해요. `git push`를 할 때마다 테스트를 돌리고 이미지를 만들어요.

강좌 처음부터 그랬듯이, 여기서 보여 주는 것은 모두 실제로 실행해 본 결과예요. 이미지 크기, 빌드 시간, 오류 메시지, 상태 코드는 직접 측정한 값이에요.

## 이번 파트에서 만드는 것

- **늑대인간 게임(본문)**: 프로덕션용으로 검증된 설정, 관리자 권한 없이 실행되는 가벼운 Docker 이미지, 완전한 `docker-compose.yml`(API, PostgreSQL, Redis, 마이그레이션), 상태 확인 라우트, 요청 식별자가 담긴 JSON 로그, 정상 종료, 그리고 테스트한 뒤 이미지를 게시하는 GitHub Actions 워크플로.
- **마켓플레이스(연습 문제)**: 같은 프로덕션 배포 과정을 환경 변수 검증부터 GitHub 레지스트리에 이미지를 게시하는 데까지 진행하고, 배포 리허설도 해요.

## 이번 파트에서 할 일

- **a.** 프로덕션용 설정: `NODE_ENV`, 시작할 때 검증하는 환경 변수, 코드 어디에도 없는 비밀 값.
- **b.** Docker 이미지: 멀티 스테이지로 만들어 가볍고, `root` 없이 실행되고, 캐시를 잘 활용하는 이미지와 `nest` 없이 실행되는 마이그레이션.
- **c.** 완전한 Docker Compose: API, PostgreSQL, Redis를 올바른 순서로 시작하기.
- **d.** 상태 확인, 로그, 정상 종료: `/sante`, JSON 로그, 처리 중인 요청을 끝까지 마치게 하는 `SIGTERM`.
- **e.** GitHub Actions를 이용한 지속적 통합과 지속적 전달, 그리고 배포의 원리.

:::note[이 파트의 전제 조건]
이 파트는 파트 5에서 9까지 만든 애플리케이션을 바탕으로 해요. `docker-compose.yml`, 마이그레이션, `data-source.ts`(파트 5), Vitest 테스트와 `_test` 데이터베이스(파트 6), 인증, `THROTTLE_ACTIF`, helmet(파트 7), `RequeteIdMiddleware`, `ToutesExceptionsFilter`, `/sante` 라우트(파트 8), Swagger와 `configurerApp`(파트 9)이에요. Docker(또는 Podman, 파트 5 참고)가 필요하고, 섹션 e에는 GitHub 계정도 필요해요.
:::
