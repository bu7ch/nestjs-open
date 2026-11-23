// Tests du garde-fou « renvois entre pages » (lancer : npm test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { numerosDExercices } from '../src/verifierExercices.ts';
import { verifierReferences, type PageReference } from '../src/verifierReferences.ts';

const exercice = (n: string) => `<Exercice numero="${n}" titre="T">x</Exercice>`;
const page = (id: string, body: string, prerequis?: string): PageReference => ({ id, body, prerequis });

const base = [
	page('partie-3/a-installer', exercice('3.1')),
	page('partie-3/d-injection', `${exercice('3.12')}`),
];

test('renvois valides : aucune erreur', () => {
	const pages = [...base, page('partie-4/a-dto', 'Voir l\'exercice 3.12 et la partie 3, section d.', 'Section a.')];
	assert.deepEqual(verifierReferences(pages), []);
});

test('exercice cité qui n\'existe pas', () => {
	const erreurs = verifierReferences([...base, page('partie-4/a-dto', 'Reprends l\'exercice 3.99.')]);
	assert.deepEqual(erreurs, ['partie-4/a-dto : l\'exercice 3.99 n\'existe pas.']);
});

test('plage d\'exercices : les deux bornes sont vérifiées', () => {
	const erreurs = verifierReferences([...base, page('partie-4/a-dto', 'Les exercices 3.1 à 3.50.')]);
	assert.equal(erreurs.length, 1);
	assert.match(erreurs[0]!, /3\.50/);
});

test('section citée qui n\'existe pas, dans les deux formulations', () => {
	const erreurs = verifierReferences([
		...base,
		page('partie-4/a-dto', 'Comme en partie 3, section z, puis la section q de la partie 3.'),
	]);
	assert.equal(erreurs.length, 2);
});

test('prérequis qui cite une section absente de la partie', () => {
	const erreurs = verifierReferences([...base, page('partie-4/a-dto', 'Texte', 'Sections a et c.')]);
	assert.deepEqual(erreurs, ['partie-4/a-dto : le prérequis cite la section c, absente de la partie 4.']);
});

test('les exemples dans des blocs de code sont ignorés', () => {
	const body = 'Texte\n\n```mdx\nVoir l\'exercice 9.9 et la partie 9, section z.\n```';
	assert.deepEqual(verifierReferences([...base, page('partie-4/a-dto', body)]), []);
});

test('renvois en anglais : formules anglaises vérifiées dans la langue de la page', () => {
	const baseEn = [
		page('en/partie-3/a-installer', exercice('3.1')),
		page('en/partie-3/d-injection', exercice('3.12')),
	];
	const valides = [
		...baseEn,
		page('en/partie-3/e-suite', 'See exercises 3.1 and 3.12, part 3, section d, and section a of part 3.', 'Sections a and d.'),
	];
	assert.deepEqual(verifierReferences(valides), []);
	const erreurs = verifierReferences([
		...baseEn,
		page('en/partie-4/a-dto', 'See exercise 3.99, exercises 3.1 to 3.50 and part 3, section z.', 'Section q.'),
	]);
	assert.equal(erreurs.length, 4);
});

test('les renvois ne passent pas d\'une langue à l\'autre', () => {
	const erreurs = verifierReferences([
		page('partie-3/a-installer', exercice('3.1')),
		page('en/partie-4/a-dto', 'See exercise 3.1.'),
	]);
	assert.deepEqual(erreurs, ['en/partie-4/a-dto : l\'exercice 3.1 n\'existe pas.']);
});

/** Pages d'une langue : le français à la racine de `docs`, l'anglais sous `docs/en`. */
function pagesDuCours(langue: 'fr' | 'en'): PageReference[] {
	const racine = join(import.meta.dirname, '..', 'src', 'content', 'docs', langue === 'en' ? 'en' : '.');
	const prefixe = langue === 'en' ? 'en/' : '';
	const pages: PageReference[] = [];
	for (const nom of readdirSync(racine).filter((n) => /^partie-\d+$/.test(n))) {
		for (const fichier of readdirSync(join(racine, nom)).filter((f) => /\.mdx?$/.test(f))) {
			const source = readFileSync(join(racine, nom, fichier), 'utf8');
			const prerequis = /^prerequis: (.*)$/m.exec(source)?.[1];
			pages.push({ id: `${prefixe}${nom}/${fichier.replace(/\.mdx?$/, '')}`, body: source, prerequis });
		}
	}
	return pages;
}

test('tout le contenu français du cours a des renvois valides', () => {
	const pages = pagesDuCours('fr');
	assert.ok(pages.length > 50, 'le contenu du cours doit être trouvé');
	assert.deepEqual(verifierReferences(pages), []);
});

test('tout le contenu anglais du cours a des renvois valides', () => {
	const pages = pagesDuCours('en');
	assert.ok(pages.length > 50, 'le contenu anglais du cours doit être trouvé');
	assert.deepEqual(verifierReferences(pages), []);
});

test('le cours anglais couvre les mêmes pages et les mêmes exercices que le français', () => {
	const cle = (p: PageReference) => p.id.replace(/^en\//, '');
	const fr = new Map(pagesDuCours('fr').map((p) => [cle(p), p]));
	const en = new Map(pagesDuCours('en').map((p) => [cle(p), p]));
	assert.deepEqual([...fr.keys()].filter((k) => !en.has(k)), [], 'pages françaises sans version anglaise');
	assert.deepEqual([...en.keys()].filter((k) => !fr.has(k)), [], 'pages anglaises sans version française');
	for (const [id, page] of fr) {
		assert.deepEqual(numerosDExercices(en.get(id)!.body), numerosDExercices(page.body), `exercices différents dans ${id}`);
	}
});
