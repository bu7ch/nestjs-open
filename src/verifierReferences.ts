// Garde-fou : les renvois d'une page à une autre (« exercice 5.13 », « partie 7, section c »,
// « Section b » dans `prerequis`) doivent pointer vers quelque chose qui existe. Testé par
// tests/references.test.ts, qui l'applique aussi à tout le contenu français du cours.
import { numerosDExercices, sansBlocsDeCode } from './verifierExercices.ts';

export interface PageReference {
	/** Identifiant de l'entrée docs, par exemple « partie-8/c-les-guards-de-jeu » (« en/partie-8/… » en anglais). */
	id: string;
	/** Source de la page (frontmatter compris ou non : seul le corps est analysé). */
	body: string;
	/** Valeur du champ `prerequis` du frontmatter, s'il existe. */
	prerequis?: string | undefined;
}

const dossier = /^(?:en\/)?partie-(\d+)\/(?:([a-z])-|index)/;

/** Langue d'après l'identifiant : « en/… » → « en », sinon le français. Les renvois se vérifient dans une langue. */
const langueDe = (id: string) => (id.startsWith('en/') ? 'en' : 'fr');

/** Erreurs de renvois d'un ensemble de pages (tableau vide si tout va bien). */
export function verifierReferences(pages: PageReference[]): string[] {
	const exercices = new Set<string>();
	const sections = new Set<string>();
	for (const page of pages) {
		const langue = langueDe(page.id);
		for (const numero of numerosDExercices(page.body)) exercices.add(`${langue}:${numero}`);
		const m = dossier.exec(page.id);
		if (m?.[2]) sections.add(`${langue}:${m[1]}${m[2]}`);
	}

	const erreurs: string[] = [];
	for (const page of pages) {
		const texte = sansBlocsDeCode(page.body);
		const partie = dossier.exec(page.id)?.[1];
		const langue = langueDe(page.id);

		// Formules françaises (« exercices 5.13 à 5.16 », « partie 7, section c ») et anglaises
		// (« exercises 5.13 to 5.16 », « part 7, section c »).
		for (const m of texte.matchAll(/[Ee]xerc(?:ices?|ises?) (\d+\.\d+)(?: (?:à|et|to|and|,) (\d+\.\d+))?/g)) {
			for (const numero of [m[1], m[2]]) {
				if (numero && !exercices.has(`${langue}:${numero}`)) erreurs.push(`${page.id} : l'exercice ${numero} n'existe pas.`);
			}
		}
		for (const m of texte.matchAll(/(?:partie|part) (\d+),? section ([a-z])/g)) {
			if (!sections.has(`${langue}:${m[1]}${m[2]}`)) erreurs.push(`${page.id} : « ${m[0]} » n'existe pas.`);
		}
		for (const m of texte.matchAll(/section ([a-z]) (?:de la partie|of part) (\d+)/g)) {
			if (!sections.has(`${langue}:${m[2]}${m[1]}`)) erreurs.push(`${page.id} : « ${m[0]} » n'existe pas.`);
		}
		if (page.prerequis && partie) {
			for (const m of page.prerequis.matchAll(/Sections? ([a-z])(?: (?:et|and) ([a-z]))?/g)) {
				for (const lettre of [m[1], m[2]]) {
					if (lettre && !sections.has(`${langue}:${partie}${lettre}`)) {
						erreurs.push(`${page.id} : le prérequis cite la section ${lettre}, absente de la partie ${partie}.`);
					}
				}
			}
		}
	}
	return erreurs;
}
