#!/usr/bin/env node
// Vérifie la structure d'Oholiab sigma : longueur de SKILL.md, liens, fiches, mots interdits, frontmatter.
// Usage : node scripts/verifier.mjs [--squelette]   (--squelette : tolère les fiches réduites à leur titre)
//         node scripts/verifier.mjs --auto-test     (prouve que le script lui-même détecte ce qu'il doit détecter)
// Sans dépendance ; code 0 et « OK » si tout va bien, sinon code 1 et une ligne par problème.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL = 'sigma/SKILL.md';
const MODELES = ['AGENTS', 'CLAUDE', 'regles-critiques', 'roles-et-outils', 'decision', 'conception', 'plan', 'feuille-de-route', 'journal', 'audit', 'registre-engagements', 'budget'];
const FICHES = [
  'sigma/parcours/nouveau-projet.md',
  'sigma/parcours/projet-existant.md',
  'sigma/natures/logiciel.md',
  'sigma/natures/recherche.md',
  'sigma/natures/hors-informatique.md',
  'sigma/natures/domaine-inconnu.md',
  'sigma/outils.md',
  'sigma/principes.md',
  'sigma/apprendre.md',
  ...MODELES.map((m) => `sigma/modeles/${m}.md`),
  'sigma/connaissances/lecons.md',
];
const DOSSIERS = ['sigma/connaissances/domaines'];
const DOCS_RACINE = ['README.md', 'CONTRIBUTING.md', 'docs/maintenir.md'];
const PAGE_DES_MODELES = 'sigma/outils.md';

// Mot entier, sans tenir compte de la casse ; « _ » sépare, donc `eglise_id` est repéré et « expression » ne l'est pas pour « express ».
const motEntier = (mots) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${mots.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
const NOM_ORIGINE = 'Coh' + 'anim'; // composé, pour que le dépôt public ne l'écrive nulle part en clair, ce fichier compris
const ORIGINE = motEntier([NOM_ORIGINE.toLowerCase()]); // le nom du projet d'origine, interdit dans tout le dépôt public, docs/ compris
const INTERDITS = motEntier(['postgres', 'postgresql', 'rls', 'eglise', 'église', 'express']);
const NOMS_DE_MODELES = motEntier(['opus', 'sonnet', 'haiku']);

const lister = (dossier) =>
  existsSync(dossier)
    ? readdirSync(dossier, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? lister(join(dossier, e.name)) : [join(dossier, e.name)]))
    : [];

function verifier(racine, { squelette = false } = {}) {
  const problemes = [];
  const probleme = (texte) => problemes.push(texte);
  const existe = (p) => existsSync(join(racine, p));
  const lire = (p) => readFileSync(join(racine, p), 'utf8');
  const sous = (dossier) => lister(join(racine, dossier)).map((p) => relative(racine, p).replaceAll('\\', '/'));

  const sigma = sous('sigma');
  const docs = DOCS_RACINE.filter(existe);
  const aScanner = [...sigma, ...sous('.github'), ...docs];
  const aLier = [...sigma.filter((p) => p.endsWith('.md')), ...docs];
  const aOrigine = [...new Set([...aScanner, ...sous('docs')])];

  // (a) longueur et (e) frontmatter de SKILL.md
  if (!existe(SKILL)) probleme(`${SKILL} manquant`);
  else {
    const texte = lire(SKILL);
    const lignes = texte.split(/\r?\n/).length - (/\n$/.test(texte) ? 1 : 0);
    if (lignes >= 200) probleme(`${SKILL} : ${lignes} lignes, moins de 200 attendues`);
    const fm = texte.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!fm) probleme(`${SKILL} : frontmatter absent en tête de fichier`);
    else {
      if (!/^name:\s*oholiab-sigma\s*$/m.test(fm[1])) probleme(`${SKILL} : « name: oholiab-sigma » absent du frontmatter`);
      const desc = fm[1].match(/^description:([\s\S]*?)(?=^[\w-]+:|(?![\s\S]))/m);
      const longueur = desc ? desc[1].replace(/\s+/g, ' ').trim().length : 0;
      if (!longueur) probleme(`${SKILL} : description absente du frontmatter`);
      else if (longueur > 1024) probleme(`${SKILL} : description de ${longueur} caractères, 1024 au plus`);
    }
  }

  // (c) fiches et dossiers attendus, (f) fiches remplies au-delà du titre
  for (const f of FICHES) {
    if (!existe(f)) probleme(`fiche manquante : ${f}`);
    else if (!squelette && !lire(f).replace(/^\s*#.*$/m, '').trim()) probleme(`${f} : fiche vide au-delà de son titre`);
  }
  for (const d of DOSSIERS) if (!existe(d)) probleme(`dossier manquant : ${d}`);

  // (b) liens relatifs : on ignore le code, les adresses absolues, les ancres seules et les emplacements `{…}` des modèles
  for (const p of aLier) {
    const sansCode = lire(p).replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
    for (const [, brut] of sansCode.matchAll(/\]\(\s*<?([^)\s>]+)>?[^)]*\)/g)) {
      if (/^[a-z][a-z0-9+.-]*:/i.test(brut) || brut.startsWith('#') || brut.includes('{')) continue;
      const cible = brut.replace(/[#?].*$/, '');
      if (!existsSync(resolve(dirname(join(racine, p)), cible))) probleme(`${p} : lien cassé vers ${brut}`);
    }
  }

  // (d) le nom du projet d'origine est interdit partout, docs/ en entier compris ; les autres mots interdits et les noms de modèles, seulement hors des conceptions, plans et essais de docs/
  for (const p of aOrigine) {
    const strict = aScanner.includes(p);
    lire(p).normalize('NFC').split(/\r?\n/).forEach((ligne, i) => {
      for (const [mot] of ligne.matchAll(ORIGINE)) probleme(`${p}:${i + 1} : mot interdit « ${mot} »`);
      if (!strict) return;
      for (const [mot] of ligne.matchAll(INTERDITS)) probleme(`${p}:${i + 1} : mot interdit « ${mot} »`);
      if (p !== PAGE_DES_MODELES) for (const [mot] of ligne.matchAll(NOMS_DE_MODELES)) probleme(`${p}:${i + 1} : nom de modèle « ${mot} » hors de ${PAGE_DES_MODELES}`);
    });
  }
  return problemes;
}

// Dans un dossier temporaire : faux fichiers avec mots interdits, « expression » et lien cassé.
function autoTest() {
  const racine = mkdtempSync(join(tmpdir(), 'oholiab-auto-test-'));
  try {
    const ecrire = (p, texte) => {
      mkdirSync(dirname(join(racine, p)), { recursive: true });
      writeFileSync(join(racine, p), texte);
    };
    ecrire('sigma/natures/logiciel.md', `# Logiciel\n\nLe projet ${NOM_ORIGINE.toUpperCase()}, une base Postgres, un PostgreSQL, une API express, des RLS, une Église, eglise_id.\n`);
    ecrire('sigma/natures/recherche.md', '# Recherche\n\nUne expression régulière, une impression, Opus.\n');
    ecrire('sigma/outils.md', '# Outils\n\nOpus, Sonnet, Haiku.\n');
    ecrire('README.md', '# Oholiab\n\n[absent](docs/absent.md) [en ligne](https://exemple.org) [ancre](#haut)\n');
    ecrire('docs/essais/essai.md', `# Essai\n\nReprise de ${NOM_ORIGINE} avec Opus et PostgreSQL.\n`);
    ecrire('sigma/SKILL.md', `# Sans frontmatter\n${'ligne\n'.repeat(200)}`);
    ecrire('docs/plans/plan.md', '# Plan\n\nsans rien d\'interdit, avec Opus.\n');
    const problemes = verifier(racine);
    const de = (fichier) => problemes.filter((l) => l.startsWith(`${fichier}:`) || l.startsWith(`${fichier} :`));
    assert.equal(de('sigma/natures/logiciel.md').length, 7, 'les sept mots interdits du faux fichier doivent être repérés');
    assert.deepEqual(de('sigma/natures/recherche.md').map((l) => l.match(/« (.*) »/)[1]), ['Opus'], '« expression » passe, un nom de modèle hors de outils.md est repéré');
    assert.deepEqual(de('sigma/outils.md'), [], 'outils.md admet les noms de modèles');
    assert.deepEqual(de('README.md'), ['README.md : lien cassé vers docs/absent.md'], 'seul le lien relatif cassé est repéré');
    assert.deepEqual(de('docs/essais/essai.md'), [`docs/essais/essai.md:3 : mot interdit « ${NOM_ORIGINE} »`], 'docs/ en entier, essais compris, interdit le nom du projet d\'origine et lui seul');
    assert.deepEqual(de('docs/plans/plan.md'), [], 'docs/ n\'interdit pas le reste');
    assert.equal(de('sigma/SKILL.md').filter((l) => /lignes, moins de 200|frontmatter absent/.test(l)).length, 2, 'SKILL.md trop long et sans frontmatter est repéré');
    assert.ok(problemes.includes('fiche manquante : sigma/principes.md'), 'une fiche manquante est repérée');
    console.log('OK (auto-test)');
  } finally {
    rmSync(racine, { recursive: true, force: true });
  }
}

const args = process.argv.slice(2);
if (args.includes('--auto-test')) autoTest();
else {
  const problemes = verifier(resolve(dirname(fileURLToPath(import.meta.url)), '..'), { squelette: args.includes('--squelette') });
  if (problemes.length) {
    console.log(problemes.join('\n'));
    process.exitCode = 1;
  } else console.log('OK');
}
