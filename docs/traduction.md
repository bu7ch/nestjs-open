# Guide de traduction

Le cours est écrit en français, puis traduit en anglais (`en`), espagnol (`es`), allemand (`de`), coréen (`ko`) et chinois simplifié (`zh`). Le français fait foi.

## Règles

- Traduire tout le sens, sans résumer ni ajouter. Écrire une langue naturelle, pas un calque du français : phrases courtes, ton direct, aucun jargon non expliqué. Le lecteur débute en backend.
- Adresse au lecteur : es « tú » (espagnol neutre, compris partout), de « du » (minuscule), ko 해요체, zh « 你 ».
- Le code ne change jamais : identifiants, routes, chaînes, messages d'erreur, commandes, noms de fichiers restent en français, car les tests du dépôt d'exercices en dépendent. Seuls les commentaires se traduisent.
- Tout `code en ligne` du français reste tel quel. Quand le lecteur a besoin de comprendre un mot français, ajouter la traduction entre parenthèses à la première occurrence de la page : `trouverSansParticipants` (« trouver sans les participants », dans la langue cible).
- Ne pas traduire les termes que les développeurs de la langue gardent en anglais (guard, pipe, middleware, DTO, token…), mais les expliquer comme le fait le français.
- Le nom « Thiercelieux » et ses équivalents commerciaux (Castronegro, Düsterwald) sont interdits : c'est le jeu traditionnel.
- Les durées, numéros, titres de même niveau, listes, liens et composants restent identiques.
- Coréen et chinois : `**gras**` ne s'affiche pas si une ponctuation (parenthèse, guillemet, accent grave) touche les `**` à l'intérieur et qu'une lettre les touche à l'extérieur. Sortir la ponctuation du gras, ou mettre une espace.
- Deux `~` dans un même paragraphe barrent le texte entre eux : écrire `\~` dès la deuxième plage (« 1\~9 »).
- Guillemets : es «…», de „…“, ko "…" (ou '…'), zh “…”. Ponctuation pleine chasse en chinois (，。：；？！（）).

## Renvois entre pages

Ces formules sont vérifiées par `npm test` : les écrire exactement ainsi.

| | exercices | section d'une autre partie | `prerequis` et même partie |
|---|---|---|---|
| es | ejercicio 5.13 ; ejercicios 5.13 a 5.16 ; ejercicios 5.13 y 5.16 | parte 7, sección c ; sección c de la parte 7 | Sección b ; Secciones a y c |
| de | Übung 5.13 ; Übungen 5.13 bis 5.16 ; Übungen 5.13 und 5.16 | Teil 7, Abschnitt c ; Abschnitt c von Teil 7 | Abschnitt b ; Abschnitte a und c |
| ko | 연습 문제 5.13 ; 연습 문제 5.13~5.16 ; 연습 문제 5.13, 5.16 | 파트 7, 섹션 c | 섹션 b ; 섹션 a, c |
| zh | 练习 5.13 ; 练习 5.13 至 5.16 ; 练习 5.13 和 5.16 | 第 7 部分 c 节 | b 节 ; a 节和 c 节 |

## Lexique

| français | es | de | ko | zh |
|---|---|---|---|---|
| partie (du cours) | parte | Teil | 파트 | 部分 |
| section | sección | Abschnitt | 섹션 | 节 |
| exercice | ejercicio | Übung | 연습 문제 | 练习 |
| cours | curso | Kurs | 강좌 | 课程 |
| aller plus loin | para ir más lejos | Zum Vertiefen | 더 알아보기 | 进阶 |
| point d'étape | punto de control | Zwischenstand | 중간 점검 | 阶段小结 |
| Loup-Garou (jeu) | Hombres Lobo | Werwolf | 늑대인간 게임 | 狼人杀 |
| loup-garou / loup | hombre lobo / lobo | Werwolf | 늑대인간 | 狼人 |
| villageois | aldeano | Dorfbewohner | 마을 주민 | 村民 |
| voyante | vidente | Seherin | 예언자 | 预言家 |
| sorcière | bruja | Hexe | 마녀 | 女巫 |
| village | aldea | Dorf | 마을 | 村庄 |
| partie (de jeu) | partida | Spielrunde | 게임 | 对局 |
| tour | ronda | Runde | 라운드 | 回合 |
| joueur / pseudo | jugador / apodo | Spieler / Spitzname | 플레이어 / 닉네임 | 玩家 / 昵称 |
| jour / nuit | día / noche | Tag / Nacht | 낮 / 밤 | 白天 / 夜晚 |
| marketplace B2B | marketplace B2B | B2B-Marktplatz | B2B 마켓플레이스 | B2B 交易平台 |
| vendeur / acheteur | vendedor / comprador | Verkäufer / Käufer | 판매자 / 구매자 | 卖家 / 买家 |
| catalogue / panier / commande | catálogo / carrito / pedido | Katalog / Warenkorb / Bestellung | 카탈로그 / 장바구니 / 주문 | 商品目录 / 购物车 / 订单 |
| requête / réponse HTTP | petición / respuesta | Anfrage / Antwort | 요청 / 응답 | 请求 / 响应 |
| requête SQL | consulta | Abfrage | 쿼리 | 查询 |
| serveur / client | servidor / cliente | Server / Client | 서버 / 클라이언트 | 服务器 / 客户端 |
| contrôleur | controlador | Controller | 컨트롤러 | 控制器 |
| service / module | servicio / módulo | Service / Modul | 서비스 / 모듈 | 服务 / 模块 |
| injection de dépendances | inyección de dependencias | Dependency Injection | 의존성 주입 | 依赖注入 |
| décorateur | decorador | Decorator | 데코레이터 | 装饰器 |
| middleware / guard / pipe / interceptor | idem (anglais) | Middleware / Guard / Pipe / Interceptor | 미들웨어 / 가드 / 파이프 / 인터셉터 | 中间件 / 守卫 / 管道 / 拦截器 |
| filtre d'exceptions | filtro de excepciones | Exception-Filter | 예외 필터 | 异常过滤器 |
| base de données / migration / entité | base de datos / migración / entidad | Datenbank / Migration / Entity | 데이터베이스 / 마이그레이션 / 엔티티 | 数据库 / 迁移 / 实体 |
| repository | repositorio | Repository | 리포지토리 | Repository（仓库） |
| jeton | token | Token | 토큰 | 令牌 |
| mot de passe / hacher | contraseña / hashear | Passwort / hashen | 비밀번호 / 해시하다 | 密码 / 哈希 |
| test unitaire / de bout en bout | test unitario / de extremo a extremo | Unit-Test / End-to-End-Test | 단위 테스트 / E2E 테스트 | 单元测试 / 端到端测试 |
| doublure (de test) | doble de prueba | Test-Double | 테스트 더블 | 测试替身 |
| couverture | cobertura | Testabdeckung | 커버리지 | 覆盖率 |
| file de tâches / job | cola de tareas / job | Job-Queue / Job | 작업 큐 / 작업 | 任务队列 / 任务 |
| temps réel / canal | tiempo real / canal | Echtzeit / Kanal | 실시간 / 채널 | 实时 / 频道 |
| mise en production | puesta en producción | Produktivbetrieb | 프로덕션 배포 | 上线部署 |
| dépôt (Git) | repositorio | Repository | 저장소 | 仓库 |
