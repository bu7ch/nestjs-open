// Garde-fou : le code d'une traduction est le même que dans la page française, car les tests
// du dépôt d'exercices dépendent des identifiants, routes et messages. Seuls les commentaires
// peuvent changer. Testé par tests/langues.test.ts, sur tout le contenu du cours.
const BLOC = /^([ \t]*)(`{3,}|~~~+)([^\n]*)\n([\s\S]*?)^\1\2[ \t]*$/gm;

interface Bloc {
	langage: string;
	lignes: string[];
}

const blocsDe = (source: string): Bloc[] =>
	[...source.matchAll(BLOC)].map((m) => ({
		langage: (m[3] ?? '').trim().split(/[\s{]/)[0] ?? '',
		lignes: (m[4] ?? '').split('\n'),
	}));

/** Schémas et sorties de terminal : du texte à lire, qui peut se traduire. */
const TEXTE = new Set(['', 'text', 'txt', 'http', 'console']);

/** Textes à remplir ou intitulés lisibles, traduits eux aussi : identité Git, étapes d'une CI. */
const sansTexteLibre = (ligne: string) =>
	ligne.replace(/(git config .*user\.(?:name|email)) ".*"$/, '$1').replace(/^(\s*- name:) .*[^\w.-].*$/, '$1');

/** Retire les commentaires (`//`, `#`, blocs étoilés, ligne de bloc JSDoc) et les espaces de fin. */
const sansCommentaire = (ligne: string) =>
	sansTexteLibre(ligne)
		.replace(/\/\*.*?(?:\*\/|$)/g, '')
		.replace(/^\s*\*(?: .*|\/)?$/, '')
		.replace(/(^|\s)(?:\/\/|#).*$/, '')
		.trimEnd();

/** Différences de code entre une page française et sa traduction (tableau vide si tout va bien). */
export function comparerCode(id: string, francais: string, traduction: string): string[] {
	const a = blocsDe(francais);
	const b = blocsDe(traduction);
	if (a.length !== b.length) return [`${id} : ${b.length} blocs de code au lieu de ${a.length}.`];
	return a.flatMap((bloc, i) => {
		const autre = b[i]!;
		if (bloc.langage !== autre.langage || bloc.lignes.length !== autre.lignes.length) {
			return [`${id} : le bloc de code ${i + 1} n'a pas le même langage ou le même nombre de lignes.`];
		}
		if (TEXTE.has(bloc.langage)) return [];
		return bloc.lignes.flatMap((ligne, n) =>
			sansCommentaire(ligne) === sansCommentaire(autre.lignes[n]!)
				? []
				: [`${id} : bloc de code ${i + 1}, ligne ${n + 1} : « ${autre.lignes[n]} » au lieu de « ${ligne} ».`],
		);
	});
}
