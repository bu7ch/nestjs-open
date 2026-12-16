// Tests du garde-fou « renvois entre pages » (lancer : npm test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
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

/** La même page fautive dans chaque langue : exercices 3.99 et 3.50, sections z et q, prérequis x. */
const fautives: Record<string, [corps: string, prerequis: string]> = {
	es: ['Mira el ejercicio 3.99, los ejercicios 3.1 a 3.50, la parte 3, sección z y la sección q de la parte 3.', 'Secciones a y x.'],
	de: ['Siehe Übung 3.99, Übungen 3.1 bis 3.50, Teil 3, Abschnitt z und Abschnitt q von Teil 3.', 'Abschnitte a und x.'],
	ko: ['연습 문제 3.99, 연습 문제 3.1~3.50, 파트 3, 섹션 z, 파트 3, 섹션 q를 보세요.', '섹션 a, x.'],
	zh: ['参见练习 3.99、练习 3.1 至 3.50、第 3 部分 z 节和第 3 部分 q 节。', 'a 节和 x 节。'],
};
for (const [code, [corps, prerequis]] of Object.entries(fautives)) {
	test(`renvois cassés détectés (${code})`, () => {
		const erreurs = verifierReferences([
			page(`${code}/partie-3/a-installer`, exercice('3.1')),
			page(`${code}/partie-3/e-suite`, corps, prerequis),
		]);
		assert.equal(erreurs.length, 5, erreurs.join('\n'));
	});
}
