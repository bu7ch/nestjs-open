// Langues du site : source unique pour la config Starlight, le menu de langue, les titres
// de parties et les contrôles (`npm test`). Le français est à la racine, les autres langues
// sous /<code>/. Ajouter une langue = une ligne ici, ses titres dans parties.mjs, son fichier
// src/content/i18n/<lang>.json, ses formules de renvoi dans verifierReferences.ts et ses pages.
export const langues = [
	{ code: 'fr', lang: 'fr', nom: 'Français', court: 'FR' },
	{ code: 'en', lang: 'en', nom: 'English', court: 'EN' },
	{ code: 'es', lang: 'es', nom: 'Español', court: 'ES' },
	{ code: 'de', lang: 'de', nom: 'Deutsch', court: 'DE' },
	{ code: 'ko', lang: 'ko', nom: '한국어', court: '한국어' },
	{ code: 'zh', lang: 'zh-CN', nom: '简体中文', court: '中文' },
];

const traduites = langues.filter((l) => l.code !== 'fr').map((l) => l.code);

/** Code de langue d'après `Astro.currentLocale` (« zh » ou « zh-CN » → « zh ») ; français par défaut.
 * @param {string | undefined} locale */
export const codeDe = (locale) => {
	const code = (locale ?? '').toLowerCase().split('-')[0] ?? '';
	return traduites.includes(code) ? code : 'fr';
};

/** Préfixe d'URL d'une langue : « /en », ou rien pour le français.
 * @param {string} code */
export const prefixeDe = (code) => (code === 'fr' ? '' : `/${code}`);

/** Sépare un chemin ou un identifiant de page (« en/partie-1/… », « /en/… ») de sa langue.
 * @param {string} chemin
 * @returns {{ code: string, reste: string }} */
export const separerLangue = (chemin) => {
	const m = new RegExp(`^(/?)(${traduites.join('|')})(?:/|$)`).exec(chemin);
	return m ? { code: m[2] ?? 'fr', reste: (m[1] ?? '') + chemin.slice(m[0].length) } : { code: 'fr', reste: chemin };
};
