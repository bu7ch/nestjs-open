// Parties du cours : dossier dans src/content/docs/ + titre dans chaque langue (src/langues.mjs).
// Source unique partagée par la sidebar (astro.config.mjs) et l'accueil.
/** @type {{ dossier: string, titres: Record<string, string> }[]} */
export const parties = [
	{
		dossier: 'partie-0',
		titres: {
			fr: 'Les fondamentaux du web',
			en: 'Web fundamentals',
			es: 'Fundamentos de la web',
			de: 'Grundlagen des Webs',
			ko: '웹의 기초',
			zh: 'Web 基础',
		},
	},
	{
		dossier: 'partie-1',
		titres: {
			fr: 'JavaScript et TypeScript',
			en: 'JavaScript and TypeScript',
			es: 'JavaScript y TypeScript',
			de: 'JavaScript und TypeScript',
			ko: 'JavaScript와 TypeScript',
			zh: 'JavaScript 与 TypeScript',
		},
	},
	{
		dossier: 'partie-2',
		titres: {
			fr: 'Node.js et un premier serveur',
			en: 'Node.js and a first server',
			es: 'Node.js y un primer servidor',
			de: 'Node.js und ein erster Server',
			ko: 'Node.js와 첫 서버',
			zh: 'Node.js 与第一个服务器',
		},
	},
	{
		dossier: 'partie-3',
		titres: {
			fr: 'Premiers pas avec NestJS',
			en: 'First steps with NestJS',
			es: 'Primeros pasos con NestJS',
			de: 'Erste Schritte mit NestJS',
			ko: 'NestJS 첫걸음',
			zh: 'NestJS 入门',
		},
	},
	{
		dossier: 'partie-4',
		titres: {
			fr: 'Valider les données',
			en: 'Validating data',
			es: 'Validar los datos',
			de: 'Daten validieren',
			ko: '데이터 검증하기',
			zh: '校验数据',
		},
	},
	{
		dossier: 'partie-5',
		titres: {
			fr: 'Base de données',
			en: 'Databases',
			es: 'Base de datos',
			de: 'Datenbank',
			ko: '데이터베이스',
			zh: '数据库',
		},
	},
	{
		dossier: 'partie-6',
		titres: {
			fr: 'Tester son API',
			en: 'Testing your API',
			es: 'Probar tu API',
			de: 'Deine API testen',
			ko: 'API 테스트하기',
			zh: '测试你的 API',
		},
	},
	{
		dossier: 'partie-7',
		titres: {
			fr: 'Authentification',
			en: 'Authentication',
			es: 'Autenticación',
			de: 'Authentifizierung',
			ko: '인증',
			zh: '身份认证',
		},
	},
	{
		dossier: 'partie-8',
		titres: {
			fr: "Le cycle de vie d'une requête",
			en: 'The request lifecycle',
			es: 'El ciclo de vida de una petición',
			de: 'Der Lebenszyklus einer Anfrage',
			ko: '요청의 생명 주기',
			zh: '请求的生命周期',
		},
	},
	{
		dossier: 'partie-9',
		titres: {
			fr: 'Concevoir une API propre',
			en: 'Designing a clean API',
			es: 'Diseñar una API limpia',
			de: 'Eine saubere API entwerfen',
			ko: '깔끔한 API 설계하기',
			zh: '设计整洁的 API',
		},
	},
	{
		dossier: 'partie-10',
		titres: {
			fr: 'Mise en production',
			en: 'Going to production',
			es: 'Puesta en producción',
			de: 'Produktivbetrieb',
			ko: '프로덕션 배포',
			zh: '上线部署',
		},
	},
	{
		dossier: 'partie-11',
		titres: {
			fr: 'Aller plus loin',
			en: 'Going further',
			es: 'Para ir más lejos',
			de: 'Zum Vertiefen',
			ko: '더 알아보기',
			zh: '进阶',
		},
	},
	{
		dossier: 'partie-12',
		titres: {
			fr: 'Projets de fin de parcours',
			en: 'Capstone projects',
			es: 'Proyectos finales',
			de: 'Abschlussprojekte',
			ko: '최종 프로젝트',
			zh: '结业项目',
		},
	},
];

// Les trois étapes du parcours (page d'accueil) : indices de début et de fin inclus.
/** @type {{ de: number, a: number, textes: Record<string, { titre: string, resume: string }> }[]} */
export const etapes = [
	{
		de: 0,
		a: 2,
		textes: {
			fr: { titre: 'Les bases', resume: 'Avant NestJS : le web, le langage, Node.' },
			en: { titre: 'The basics', resume: 'Before NestJS: the web, the language, Node.' },
			es: { titre: 'Las bases', resume: 'Antes de NestJS: la web, el lenguaje, Node.' },
			de: { titre: 'Die Grundlagen', resume: 'Vor NestJS: das Web, die Sprache, Node.' },
			ko: { titre: '기초', resume: 'NestJS에 앞서: 웹, 언어, Node.' },
			zh: { titre: '基础', resume: '在 NestJS 之前：Web、语言、Node。' },
		},
	},
	{
		de: 3,
		a: 9,
		textes: {
			fr: { titre: 'NestJS', resume: 'Le cœur du cours, avec le Loup-Garou.' },
			en: { titre: 'NestJS', resume: 'The heart of the course, with the Werewolf game.' },
			es: { titre: 'NestJS', resume: 'El corazón del curso, con el juego de los Hombres Lobo.' },
			de: { titre: 'NestJS', resume: 'Das Herzstück des Kurses, mit dem Werwolf-Spiel.' },
			ko: { titre: 'NestJS', resume: '늑대인간 게임과 함께하는 강좌의 핵심.' },
			zh: { titre: 'NestJS', resume: '课程的核心，以狼人杀为例。' },
		},
	},
	{
		de: 10,
		a: 12,
		textes: {
			fr: { titre: 'En production', resume: 'Déployer, puis passer à l’échelle.' },
			en: { titre: 'In production', resume: 'Deploy, then scale up.' },
			es: { titre: 'En producción', resume: 'Desplegar y después escalar.' },
			de: { titre: 'In Produktion', resume: 'Deployen, dann skalieren.' },
			ko: { titre: '프로덕션', resume: '배포하고, 그다음 확장하기.' },
			zh: { titre: '上线', resume: '先部署，再扩展。' },
		},
	},
];
