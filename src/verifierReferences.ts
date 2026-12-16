// Garde-fou : les renvois d'une page à une autre (« exercice 5.13 », « partie 7, section c »,
// « Section b » dans `prerequis`) doivent pointer vers quelque chose qui existe. Testé par
// tests/references.test.ts, qui l'applique aussi à tout le contenu du cours, dans chaque langue.
import { separerLangue } from './langues.mjs';
import { numerosDExercices, sansBlocsDeCode } from './verifierExercices.ts';

export interface PageReference {
	/** Identifiant de l'entrée docs, par exemple « partie-8/c-les-guards-de-jeu » (« en/partie-8/… » en anglais). */
	id: string;
	/** Source de la page (frontmatter compris ou non : seul le corps est analysé). */
	body: string;
	/** Valeur du champ `prerequis` du frontmatter, s'il existe. */
	prerequis?: string | undefined;
}

const dossier = /^partie-(\d+)\/(?:([a-z])-|index)/;
/** Partie et lettre de section d'une page, quelle que soit sa langue. */
const situation = (id: string) => dossier.exec(separerLangue(id).reste);

interface Formules {
	/** « exercices 5.13 à 5.16 » : les numéros sont les groupes 1 et 2. */
	exercices: RegExp;
	/** « partie 7, section c » : groupes nommés `partie` et `section`. */
	sections: RegExp[];
	/** « Sections a et c » dans `prerequis` : les lettres sont les groupes 1 et 2. */
	prerequis: RegExp;
}

/** Formules de renvoi de chaque langue, décrites dans docs/traduction.md. */
const formules: Record<string, Formules> = {
	fr: {
		exercices: /[Ee]xercices? (\d+\.\d+)(?:(?: (?:à|et)|,) (\d+\.\d+))?/g,
		sections: [/partie (?<partie>\d+),? section (?<section>[a-z])\b/gi, /section (?<section>[a-z]) de la partie (?<partie>\d+)/gi],
		prerequis: /^Sections? ([a-z])\b(?: et ([a-z])\b)?/,
	},
	en: {
		exercices: /[Ee]xercises? (\d+\.\d+)(?:(?: (?:to|and)|,) (\d+\.\d+))?/g,
		sections: [/part (?<partie>\d+),? section (?<section>[a-z])\b/gi, /section (?<section>[a-z]) of part (?<partie>\d+)/gi],
		prerequis: /^Sections? ([a-z])\b(?: and ([a-z])\b)?/,
	},
	es: {
		exercices: /[Ee]jercicios? (\d+\.\d+)(?:(?: (?:a|y)|,) (\d+\.\d+))?/g,
		sections: [/parte (?<partie>\d+),? sección (?<section>[a-z])\b/gi, /sección (?<section>[a-z]) de la parte (?<partie>\d+)/gi],
		prerequis: /^Secci(?:ón|ones) ([a-z])\b(?: y ([a-z])\b)?/,
	},
	de: {
		exercices: /Übung(?:en)? (\d+\.\d+)(?:(?: (?:bis|und)|,) (\d+\.\d+))?/g,
		sections: [/Teil (?<partie>\d+),? Abschnitt (?<section>[a-z])\b/g, /Abschnitt (?<section>[a-z]) (?:von|aus|in) Teil (?<partie>\d+)/g],
		prerequis: /^Abschnitte? ([a-z])\b(?: und ([a-z])\b)?/,
	},
	ko: {
		exercices: /연습 문제 (\d+\.\d+)(?:(?:~|, )(\d+\.\d+))?/g,
		sections: [/파트 (?<partie>\d+),? 섹션 (?<section>[a-z])/g],
		prerequis: /^섹션 ([a-z])(?:, ([a-z])(?![a-z]))?/,
	},
	zh: {
		exercices: /练习 (\d+\.\d+)(?: (?:至|和) (\d+\.\d+))?/g,
		sections: [/第 (?<partie>\d+) 部分 (?<section>[a-z]) 节/g],
		prerequis: /^([a-z]) 节(?:和 ([a-z]) 节)?/,
	},
};

/** Langue de la page : les renvois se vérifient dans une même langue. */
const langueDe = (id: string) => separerLangue(id).code;

/** Erreurs de renvois d'un ensemble de pages (tableau vide si tout va bien). */
export function verifierReferences(pages: PageReference[]): string[] {
	const exercices = new Set<string>();
	const sections = new Set<string>();
	for (const page of pages) {
		const langue = langueDe(page.id);
		for (const numero of numerosDExercices(page.body)) exercices.add(`${langue}:${numero}`);
		const m = situation(page.id);
		if (m?.[2]) sections.add(`${langue}:${m[1]}${m[2]}`);
	}

	const erreurs: string[] = [];
	for (const page of pages) {
		const texte = sansBlocsDeCode(page.body);
		const partie = situation(page.id)?.[1];
		const langue = langueDe(page.id);

		const f = formules[langue];
		if (!f) throw new Error(`Aucune formule de renvoi pour la langue « ${langue} » (src/verifierReferences.ts).`);

		for (const m of texte.matchAll(f.exercices)) {
			for (const numero of [m[1], m[2]]) {
				if (numero && !exercices.has(`${langue}:${numero}`)) erreurs.push(`${page.id} : l'exercice ${numero} n'existe pas.`);
			}
		}
		for (const formule of f.sections) {
			for (const m of texte.matchAll(formule)) {
				const cle = `${langue}:${m.groups?.partie}${m.groups?.section?.toLowerCase()}`;
				if (!sections.has(cle)) erreurs.push(`${page.id} : « ${m[0]} » n'existe pas.`);
			}
		}
		const citees = partie ? f.prerequis.exec((page.prerequis ?? '').replace(/^["']/, '')) : null;
		for (const lettre of [citees?.[1], citees?.[2]]) {
			if (lettre && !sections.has(`${langue}:${partie}${lettre}`)) {
				erreurs.push(`${page.id} : le prérequis cite la section ${lettre}, absente de la partie ${partie}.`);
			}
		}
	}
	return erreurs;
}
