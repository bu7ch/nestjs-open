// Tests du contenu réel du cours, dans toutes les langues de src/langues.mjs (lancer : npm test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { codeDe, langues, separerLangue } from '../src/langues.mjs';
import { etapes, parties } from '../src/parties.mjs';
import { textes } from '../src/components/schemas/textes.mjs';
import { comparerCode } from '../src/verifierCode.ts';
import { numerosDExercices } from '../src/verifierExercices.ts';
import { verifierReferences, type PageReference } from '../src/verifierReferences.ts';

const contenu = join(import.meta.dirname, '..', 'src', 'content');
const traductions = langues.filter((l) => l.code !== 'fr');

/** Pages d'une langue : le français à la racine de `docs`, les autres sous `docs/<code>`. */
function pagesDuCours(code: string): Map<string, PageReference> {
	const racine = join(contenu, 'docs', code === 'fr' ? '.' : code);
	const pages = new Map<string, PageReference>();
	for (const chemin of readdirSync(racine, { recursive: true, encoding: 'utf8' })) {
		const relatif = chemin.replaceAll('\\', '/');
		if (!/^(?:partie-\d+\/)?[^/]+\.mdx?$/.test(relatif)) continue;
		const body = readFileSync(join(racine, chemin), 'utf8');
		const cle = relatif.replace(/\.mdx?$/, '');
		pages.set(cle, { id: code === 'fr' ? cle : `${code}/${cle}`, body, prerequis: /^prerequis: (.*)$/m.exec(body)?.[1] });
	}
	return pages;
}
const francais = pagesDuCours('fr');

test('separerLangue et codeDe', () => {
	assert.deepEqual(separerLangue('zh/partie-1/index'), { code: 'zh', reste: 'partie-1/index' });
	assert.deepEqual(separerLangue('/de/a-propos/'), { code: 'de', reste: '/a-propos/' });
	assert.deepEqual(separerLangue('/en'), { code: 'en', reste: '/' });
	assert.deepEqual(separerLangue('/design/'), { code: 'fr', reste: '/design/' });
	assert.equal(codeDe('zh-CN'), 'zh');
	assert.equal(codeDe(undefined), 'fr');
});

test('comparerCode : un commentaire peut changer, pas le code', () => {
	const bloc = (ligne: string) => `\`\`\`ts\n${ligne}\n\`\`\`\n`;
	assert.deepEqual(comparerCode('p', bloc('let tour = 1; // premier tour'), bloc('let tour = 1; // erste Runde')), []);
	assert.equal(comparerCode('p', bloc('let tour = 1;'), bloc('let runde = 1;')).length, 1);
	assert.equal(comparerCode('p', bloc('let tour = 1;'), '').length, 1);
});

test('chaque langue a ses titres de parties et d’étapes', () => {
	for (const { code } of langues) {
		for (const p of parties) assert.ok(p.titres[code], `titre ${code} manquant pour ${p.dossier}`);
		for (const e of etapes) assert.ok(e.textes[code]?.titre && e.textes[code]?.resume, `étape ${code} manquante`);
	}
});

test('chaque langue a toutes les chaînes d’interface, avec les mêmes variables', () => {
	const lire = (lang: string): Record<string, string> => JSON.parse(readFileSync(join(contenu, 'i18n', `${lang}.json`), 'utf8'));
	const variables = (s: string) => [...s.matchAll(/\{\{\w+\}\}/g)].map((m) => m[0]).sort();
	const reference = lire('fr');
	for (const { lang } of traductions) {
		const chaines = lire(lang);
		assert.deepEqual(Object.keys(chaines).sort(), Object.keys(reference).sort(), lang);
		for (const [cle, texte] of Object.entries(reference)) assert.deepEqual(variables(chaines[cle]!), variables(texte), `${lang} : ${cle}`);
	}
});

test('chaque schéma a tous ses textes dans chaque langue', () => {
	for (const [schema, parLangue] of Object.entries(textes)) {
		for (const { code } of langues) {
			assert.deepEqual(Object.keys(parLangue[code] ?? {}), Object.keys(parLangue.fr!), `${schema} : ${code}`);
			assert.ok(Object.values(parLangue[code]!).every(Boolean), `${schema} : texte vide en ${code}`);
		}
	}
});

/** Composants de schéma d'une page, dans l'ordre (« <CycleDeVie /> »). */
const schemasDe = (body: string) => [...body.matchAll(/^import (\w+) from '[^']*\/schemas\//gm)].map((m) => m[1]).filter((nom) => body.includes(`<${nom} />`));

for (const { code, nom } of langues) {
	test(`${nom} : renvois valides dans tout le cours`, () => {
		const pages = pagesDuCours(code);
		assert.ok(pages.size > 50, 'le contenu du cours doit être trouvé');
		assert.deepEqual(verifierReferences([...pages.values()]), []);
	});
}

for (const { code, nom } of traductions) {
	test(`${nom} : mêmes pages, mêmes exercices et même code que le français`, () => {
		const pages = pagesDuCours(code);
		assert.deepEqual([...francais.keys()].filter((k) => !pages.has(k)), [], 'pages sans traduction');
		assert.deepEqual([...pages.keys()].filter((k) => !francais.has(k)), [], 'pages sans version française');
		for (const [cle, page] of francais) {
			assert.deepEqual(schemasDe(pages.get(cle)!.body), schemasDe(page.body), `schémas différents dans ${cle}`);
			assert.deepEqual(numerosDExercices(pages.get(cle)!.body), numerosDExercices(page.body), `exercices différents dans ${cle}`);
		}
		assert.deepEqual([...francais].flatMap(([cle, page]) => comparerCode(`${code}/${cle}`, page.body, pages.get(cle)!.body)), []);
	});
}
