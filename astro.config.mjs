// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { parties } from './src/parties.mjs';
import { langues } from './src/langues.mjs';
import { GITHUB } from './src/site.mjs';

export default defineConfig({
	// GitHub Pages : https://bu7ch.github.io/nestjs-open/
	site: 'https://bu7ch.github.io',
	base: '/nestjs-open',
	integrations: [
		starlight({
			title: 'NestJS Open',
			description: 'Apprendre le développement backend avec NestJS, de zéro.',
			// Croissant de lune : accent jour sur fond clair, accent nuit sur fond sombre.
			logo: { light: './src/assets/logo.svg', dark: './src/assets/logo-nuit.svg', alt: '' },
			// Français à la racine (/), les autres langues sous /<code>/ (src/langues.mjs).
			defaultLocale: 'root',
			locales: Object.fromEntries(
				langues.map(({ code, lang, nom }) => [code === 'fr' ? 'root' : code, { label: nom, lang }]),
			),
			social: [{ icon: 'github', label: 'GitHub', href: GITHUB }],
			editLink: { baseUrl: `${GITHUB}/edit/main/` },
			customCss: [
				'@fontsource-variable/bricolage-grotesque',
				'@fontsource/atkinson-hyperlegible/400.css',
				'@fontsource/atkinson-hyperlegible/700.css',
				'@fontsource/jetbrains-mono/400.css',
				'@fontsource/jetbrains-mono/600.css',
				'./src/styles/custom.css',
			],
			// Ajoute « Exercices N.x à N.y » au sommaire « Sur cette page ».
			routeMiddleware: './src/routeData.ts',
			components: {
				// Bascule jour/nuit au lieu du <select> Clair/Sombre/Auto.
				ThemeSelect: './src/components/ThemeSelect.astro',
				// Hero de l'accueil à deux colonnes (texte + panneau de réponse d'API).
				Hero: './src/components/accueil/Hero.astro',
				// Leçons : badges et prérequis sous le titre, barre de lecture sur mobile.
				PageTitle: './src/components/PageTitle.astro',
				// Progression et pastilles par partie.
				Sidebar: './src/components/Sidebar.astro',
				// Précédent / Suivant : cartes, ou barre fixe en bas sur mobile.
				Pagination: './src/components/Pagination.astro',
				// Sur mobile, « Partie 8, section c » à côté du logo.
				SiteTitle: './src/components/SiteTitle.astro',
				// En-tête des maquettes (liens sur l'accueil, menu de langue, pas de <select>).
				Header: './src/components/Header.astro',
				MobileMenuFooter: './src/components/MobileMenuFooter.astro',
			},
			sidebar: [
				{
					label: 'Le cours',
					translations: { en: 'The course', es: 'El curso', de: 'Der Kurs', ko: '강좌', 'zh-CN': '课程' },
					items: [{ slug: 'a-propos' }],
				},
				// Le numéro de partie est affiché dans une pastille (src/components/SidebarListe.astro).
				...parties.map(({ dossier, titres }) => ({
					label: titres.fr ?? dossier,
					// Clés attendues par Starlight : l'attribut `lang` (« zh-CN »), pas le dossier (« zh »).
					translations: Object.fromEntries(langues.map(({ code, lang }) => [lang, titres[code] ?? dossier])),
					collapsed: true,
					items: [{ autogenerate: { directory: dossier } }],
				})),
			],
		}),
	],
});
