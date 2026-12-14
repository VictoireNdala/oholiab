# Oholiab sigma — plan de construction

> **Pour les agents qui exécutent :** sous-skill requis : superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans, tâche par tâche. Les étapes se cochent (`- [ ]`).

**But :** livrer le skill Oholiab sigma (un `SKILL.md` court et ses fiches) dans le dépôt `VictoireNdala/oholiab`, prêt à installer, avec le côté mainteneur du partage et cinq essais réussis.

**Architecture :** un seul skill à fiches (approche A). `sigma/SKILL.md` déroule les sept étapes et renvoie vers des fiches ouvertes à la demande. Les modèles de documents sont dans `sigma/modeles/`. La mémoire personnelle vit hors du dépôt, dans `~/.oholiab/memoire/`, et la connaissance commune dans `sigma/connaissances/`. Un petit script Node vérifie la structure : liens, longueur, absence de mots interdits.

**Outils :** Markdown, YAML (modèle d'issue GitHub), Node.js ≥ 18 pour le script de vérification, sans dépendance.

**Spec :** [docs/conception-sigma.md](../conception-sigma.md), validée le 13 décembre 2026.

## Contraintes globales

- Tout est rédigé en français, sauf `README.md`, écrit en anglais pour la visibilité (choix de Victoire, 13 décembre 2026). L'agent répond dans la langue de l'utilisateur, et les documents du projet de l'utilisateur sont écrits dans sa langue (§5.13).
- `sigma/SKILL.md` fait **moins de 200 lignes**. Chaque fiche est ouverte seulement quand son cas se présente (§6).
- Les modèles d'IA sont désignés par **niveau** (« le plus capable », « intermédiaire », « rapide »). Un nom n'apparaît que dans la colonne « exemple au 13 décembre 2026 » de `outils.md` (§3, §5.7).
- Aucun outil obligatoire : `gh`, CodeGraph et floorplan servent s'ils sont présents et sont proposés sinon. Chaque fiche décrit d'abord la méthode, puis l'outil qui l'accélère (§3, §5.12).
- Aucun choix technique d'un projet d'origine n'apparaît comme une règle (PostgreSQL, RLS, Node, Express, église, `eglise_id`). **Le nom du projet d'origine n'apparaît nulle part** dans `sigma/`, `README.md`, `CONTRIBUTING.md`, `.github/` ni `docs/` : décision de Victoire, 13 décembre 2026, étendue à tout `docs/` le 14 décembre 2026. La méthode se présente seule, sans projet d'origine nommé.
- Rien ne quitte la machine sans un « oui » pour ce texte précis. Un « oui » vaut pour une seule leçon (§5.11). Seule exception (décision de Victoire, 14 décembre 2026) : une recherche ou une lecture web générique, qui ne contient ni nom, ni donnée, ni texte du projet ou de l'utilisateur, part sans « oui » ; tout le reste demande le « oui » pour ce texte précis.
- Oholiab ne modifie ses propres règles que sur l'accord de l'utilisateur (§5.9).
- Les règles fixes : aucun travail sans plan validé, une preuve avant d'annoncer « fait », et l'accord explicite pour chaque opération irréversible (§5.5).
- Les commits sont écrits en français, sans ligne d'attribution. Le dépôt n'est poussé qu'avec l'accord de Victoire.
- Licence : MIT (déjà présente dans le dépôt, copyright Victoire Ndala). Nom du dépôt : `oholiab`.

## Points d'attention à la relecture

1. **Un utilisateur qui écrit en anglais** : l'agent doit répondre en anglais et traduire les modèles à la création, sans laisser de français dans le projet. *Couvert par l'essai SaaS de la tâche 8, mené en anglais.*
2. **Une petite correction** : Oholiab ne doit pas dérouler les sept étapes. Il saute Concevoir et Planifier, jamais Contrôler. *Couvert par un essai court de la tâche 8.*
3. **Ni `gh` ni skills tiers** : le partage se met en attente, la recherche se fait à la main, et rien ne casse. *Couvert par l'essai en histoire de la tâche 8, sans gh.*
4. **Une leçon à partager qui contient des noms** (projet, client, personne) : la version générale doit les retirer avant de la montrer. *Couvert par la tâche 8 et vérifié par une assertion de la tâche 6.*
5. **Un chemin `~/.oholiab` sous Windows** : la fiche donne l'équivalent `%USERPROFILE%\.oholiab`. *Couvert par la tâche 6.*

---

### Task 1: Squelette, script de vérification et `SKILL.md`

**Fichiers :**
- Créer : `scripts/verifier.mjs`, `sigma/SKILL.md`, `.gitattributes` (`* text=auto eol=lf`)
- Créer comme fichiers vides à remplir plus tard (une ligne de titre) : toutes les fiches de §5.1 (`parcours/…`, `natures/…`, `outils.md`, `principes.md`) et `sigma/apprendre.md`
- Modifier : `README.md` (titre `# Oholiab`)

**Interfaces :**
- Produit : la commande `node scripts/verifier.mjs`, qui sort avec le code 0 et affiche `OK` si tout va bien, sinon le code 1 avec une ligne par problème. Les tâches 2 à 8 la relancent.
- Produit : la liste des fiches et leurs chemins exacts, que les tâches suivantes remplissent :
  - `sigma/parcours/nouveau-projet.md`, `sigma/parcours/projet-existant.md` ;
  - `sigma/natures/logiciel.md`, `recherche.md`, `hors-informatique.md`, `domaine-inconnu.md` ;
  - `sigma/outils.md`, `sigma/principes.md`, `sigma/apprendre.md` ;
  - `sigma/modeles/*`, `sigma/connaissances/lecons.md`, `sigma/connaissances/domaines/`.

*Décision de l'Architecte :* `sigma/apprendre.md` s'ajoute à l'arborescence de §5.1. Il porte la mémoire, les leçons et le partage (§5.9, §5.11) pour que `SKILL.md` reste court.

- [ ] **Étape 1 : écrire `scripts/verifier.mjs`.** Il contrôle six points :
  - (a) `sigma/SKILL.md` a moins de 200 lignes ;
  - (b) chaque lien Markdown relatif de `sigma/**/*.md`, `README.md`, `CONTRIBUTING.md` et `docs/maintenir.md` pointe vers un fichier qui existe ;
  - (c) chaque fiche de la liste ci-dessus existe ;
  - (d) aucun fichier de `sigma/`, `README.md`, `CONTRIBUTING.md`, `.github/` ni `docs/maintenir.md` ne contient, sans tenir compte de la casse et en mot entier, le nom du projet d'origine, `postgres`, `rls`, `eglise`, `église`, `express` ; aucun fichier de `docs/`, essais compris, ne contient le nom du projet d'origine ; les mots « Opus », « Sonnet », « Haiku » sont admis seulement dans `sigma/outils.md` ;
  - (e) `SKILL.md` commence par un frontmatter avec `name: oholiab-sigma` et une `description` d'au plus 1024 caractères ;
  - (f) aucune fiche n'est vide au-delà de son titre (ce contrôle est désactivé par `--squelette`).

- [ ] **Étape 2 : lancer `node scripts/verifier.mjs`.** Résultat attendu : code 1, au moins `SKILL.md manquant`.

- [ ] **Étape 3 : créer les fiches vides, puis écrire `sigma/SKILL.md`.**
  - Le frontmatter `description` met en tête les déclencheurs : démarrer un projet, reprendre un projet existant, structurer ou organiser un travail, quelle que soit sa nature.
  - Le corps contient :
    - les règles fixes (§5.5) ;
    - l'évaluation de la taille et la règle de proportion (§5.2) ;
    - les sept étapes, chacune avec son livrable et la fiche à ouvrir, au format « Ouvre X quand Y » ;
    - la lecture des deux mémoires au début ;
    - le premier usage, qui crée `~/.oholiab/memoire/` (renvoi vers `apprendre.md`).
  - Le skill applique ses propres consignes : `mattpocock-skills:writing-for-agents`.

- [ ] **Étape 4 : vérifier.** `node scripts/verifier.mjs --squelette` doit afficher `OK`. `wc -l sigma/SKILL.md` doit donner moins de 200.

- [ ] **Étape 5 : commit.** Message : « Poser le squelette d'Oholiab sigma, son parcours et le script de vérification ».

### Task 2: Les parcours

**Fichiers :** `sigma/parcours/nouveau-projet.md`, `sigma/parcours/projet-existant.md`

**Interfaces :** consomme les chemins de la tâche 1 et produit les renvois vers `modeles/` (les noms de fichiers sont fixés à la tâche 4).

- [ ] **Étape 1 : écrire `nouveau-projet.md`.** Il reprend les étapes 1 à 4 en détail :
  - **Comprendre** : questions de fond une à une, chacune expliquant ce que la réponse changerait, et anti-objectifs. Livrable : `docs/contexte/` validé.
  - **Cadrer** : les options d'hébergement de §5.8 avec leur prix (dépôt personnel par défaut, dépôt d'organisation, privé ou public, dossier local seul, espace de documents partagé), puis la création du squelette de §5.3 selon la nature.
  - **Concevoir** : deux ou trois approches, le choix de l'utilisateur, la conception écrite, puis la relecture par un agent neuf « comme s'il devait la construire ».
  - **Planifier** : les tâches, chacune avec sa vérification.
  - Les étapes 5 à 7 renvoient à `SKILL.md` et `apprendre.md`.

- [ ] **Étape 2 : écrire `projet-existant.md`.** Il suit les cinq temps de §5.4 :
  - l'inventaire lu dans le réel ;
  - l'audit daté, avec des constats numérotés par gravité, chacun avec sa preuve (modèle `modeles/audit.md`) ;
  - les règles critiques tirées des constats ;
  - la feuille de route de remédiation, où rien de nouveau n'entre avant la fin des phases bloquantes ;
  - le squelette ajouté sans rien casser, avec chaque déplacement dans son propre commit réversible.

- [ ] **Étape 3 : vérifier.** `node scripts/verifier.mjs --squelette` doit afficher `OK`. Les liens vers `modeles/` qui n'existent pas encore font échouer le point (b) : crée les modèles vides avec leur titre (leurs noms sont ceux de la tâche 4).

- [ ] **Étape 4 : commit.**

### Task 3: Les natures

**Fichiers :** `sigma/natures/logiciel.md`, `recherche.md`, `hors-informatique.md`, `domaine-inconnu.md`

- [ ] **Étape 1 : écrire les trois natures.** Chacune contient :
  - de cinq à huit questions de fond propres à la nature, par exemple :
    - logiciel : qui l'utilise, ce qui casse si c'est faux, où sont les données, les contraintes matérielles ;
    - recherche : la question, ce qui la réfuterait, les sources primaires, la reproductibilité ;
    - hors informatique : qui décide, le budget, les échéances, ce qui ne se rattrape pas ;
  - le squelette de §5.3 avec le vocabulaire de la colonne correspondante ;
  - les outils utiles pour cette nature ;
  - les pièges fréquents.
  - `logiciel.md` distingue SaaS, système, bibliothèque, mobile et embarqué par une ligne chacun, qui dit ce qui change.

- [ ] **Étape 2 : écrire `domaine-inconnu.md`.** C'est la procédure d'apprentissage :
  1. lire le profil du domaine dans les deux mémoires ;
  2. sinon, poser des questions de fond sur le vocabulaire, les acteurs et les risques ;
  3. faire une recherche, avec `research` par défaut et `deep-research` pour un panorama, ou à la main si aucun des deux n'est installé (§5.12) ;
  4. ranger les sources dans `docs/sources/` ;
  5. proposer un profil du domaine au format de `apprendre.md`.

- [ ] **Étape 3 : vérifier.** `node scripts/verifier.mjs --squelette` doit afficher `OK`.

- [ ] **Étape 4 : commit.**

### Task 4: Les modèles de documents

**Fichiers :** `sigma/modeles/`, avec `AGENTS.md`, `CLAUDE.md` (contenu `@AGENTS.md`), `regles-critiques.md`, `roles-et-outils.md`, `decision.md`, `conception.md`, `plan.md`, `feuille-de-route.md`, `journal.md` et `audit.md`.

**Interfaces :** ces noms de fichiers sont ceux que les tâches 2 et 3 citent.

- [ ] **Étape 1 : écrire les dix modèles.**
  - Chacun commence par une ligne « Rôle : … » qui donne son rôle unique, et contient des emplacements `{…}` à remplir.
  - `AGENTS.md` reprend la forme de celui du projet d'origine :
    - « avant toute modification » ;
    - un tableau zone → document ;
    - les commandes ;
    - la façon de travailler ;
    - mais sans aucun contenu propre au projet d'origine.
  - `audit.md` numérote les constats par lettre de gravité et par numéro, chacun avec sa preuve.
  - `decision.md` suit le format contexte / options / choix / conséquences.

- [ ] **Étape 2 : vérifier.** `node scripts/verifier.mjs --squelette` doit afficher `OK`.

- [ ] **Étape 3 : commit.**

### Task 5: Outils et principes

**Fichiers :** `sigma/outils.md`, `sigma/principes.md`

- [ ] **Étape 1 : écrire `outils.md`.**
  - L'inventaire au démarrage : lister les skills et connecteurs de la session et les ranger par rôle dans le `roles-et-outils.md` du projet.
  - Un tableau rôle × catégorie de besoin (explorer, décider, concevoir, construire, tester, relire, publier) avec les outils de référence de §5.6.
  - Le tableau des modèles de §5.7, recopié avec ses deux précisions.
  - Les règles de recherche de §4.2 et §5.6, dont : un outil trouvé est proposé, jamais installé sans accord.

- [ ] **Étape 2 : écrire `principes.md`.**
  - Les sept principes de §5.10, chacun présenté comme « défaut à confirmer », avec l'histoire qui l'a fait naître en une phrase, sans nommer le projet d'origine.
  - Un dernier paragraphe : ce qu'on ne recopie pas, les choix techniques propres à un projet.

- [ ] **Étape 3 : vérifier.** `node scripts/verifier.mjs --squelette` doit afficher `OK`.

- [ ] **Étape 4 : commit.**

### Task 6: Mémoire, leçons et partage

**Fichiers :** `sigma/apprendre.md`, `sigma/connaissances/lecons.md`, `sigma/connaissances/domaines/.gitkeep`

- [ ] **Étape 1 : écrire `apprendre.md`.**
  - **Les deux mémoires** de §5.9 :
    - les chemins `~/.oholiab/memoire/` et, sous Windows, `%USERPROFILE%\.oholiab\memoire\` ;
    - le premier usage : créer `domaines/`, `lecons.md`, `a-partager/`, puis `git init` sans dépôt distant.
  - **Le format d'une leçon**, sur une ligne : `- AAAA-MM-JJ · <domaine ou « général »> · <leçon> — <contexte qui l'a fait naître>`.
  - **Le format d'un profil de domaine** : vocabulaire, acteurs, pièges, sources fiables, outils utiles, questions de fond qui ont compté.
  - **L'étape Apprendre** : proposer, faire valider, écrire, commiter dans la mémoire personnelle, ne rien pousser. Une leçon qui touche une règle d'Oholiab devient une proposition de modification.
  - **Le partage** de §5.11, mot pour mot :
    - la question posée ;
    - la réécriture en version générale, qui retire les noms de projet, de personne et de client ainsi que les données, et qui est montrée en entier avec la mention « deviendra publique » ;
    - l'envoi : si `gh auth status` réussit, `gh issue create --repo VictoireNdala/oholiab --label leçon --label "à trier" --title … --body …` ; sinon, la leçon est placée dans `a-partager/` et reproposée à l'usage suivant ;
    - la langue de §5.13.

- [ ] **Étape 2 : écrire `sigma/connaissances/lecons.md`.** Un en-tête explique que ce fichier ne grandit que par des leçons partagées et retenues, puis donne le format. Il n'y a encore aucune leçon.

- [ ] **Étape 3 : vérifier.** `node scripts/verifier.mjs` doit afficher `OK`, sans `--squelette` : toutes les fiches sont maintenant remplies.

- [ ] **Étape 4 : commit.**

### Task 7: Le côté mainteneur et le README

**Fichiers :** `.github/ISSUE_TEMPLATE/lecon.yml`, `CONTRIBUTING.md`, `docs/maintenir.md`, `README.md`

- [ ] **Étape 1 : écrire `lecon.yml`.** C'est un formulaire d'issue avec les champs : leçon générale, domaine, contexte (sans données), texte d'origine si la langue n'est pas le français. Étiquettes par défaut : `leçon`, `à trier`.

- [ ] **Étape 2 : écrire `docs/maintenir.md`.**
  - Le tri : retenir, demander une précision ou refuser, avec la raison.
  - L'intégration par pull request dans une fiche, dans `principes.md` ou dans `connaissances/`, en citant l'issue.
  - Les commandes `gh label create` pour `leçon`, `domaine:<nom>` et `à trier`. Elles sont à lancer par Victoire ; l'agent ne les lance pas.

- [ ] **Étape 3 : écrire `CONTRIBUTING.md` et mettre à jour `README.md`** (déjà écrit en anglais par le contrôleur : remplacer la phrase « A contribution guide… will come » par un lien vers `CONTRIBUTING.md`, garder l'anglais).
  - `CONTRIBUTING.md` explique comment partager une leçon : par l'agent, ou à la main par le formulaire.
  - `README.md` contient :
    - ce qu'est Oholiab ;
    - l'installation : copier ou lier `sigma/` dans `~/.claude/skills/oholiab-sigma/`, avec les commandes pour Windows, macOS et Linux ;
    - l'utilisation ;
    - les skills recommandés et la façon de les installer (§5.12) ;
    - la confidentialité : rien ne part sans un « oui » ;
    - la licence MIT.

- [ ] **Étape 4 : vérifier.** `node scripts/verifier.mjs` doit afficher `OK`.

- [ ] **Étape 5 : commit.**

### Task 8: Les essais

**Fichiers :** `docs/essais/2026-12-<jj>-essais-sigma.md`, plus les corrections des fiches que les essais révèlent.

*Décision de l'Architecte (§6) :* chaque essai a lieu dans un dossier temporaire, hors du dépôt. Un agent joue l'utilisateur et un autre suit le skill par son chemin (`sigma/SKILL.md`). Le skill n'est pas installé dans `~/.claude/skills/` pendant les essais. La mémoire d'essai est placée dans le dossier temporaire et non dans le vrai `~/.oholiab`.

- [ ] **Étape 1 : mener six essais.**
  1. Un SaaS de réservation, avec un utilisateur qui écrit **en anglais**.
  2. Un outil en ligne de commande écrit en Rust.
  3. Une recherche en histoire, **sans `gh` et sans skills tiers**.
  4. L'organisation d'un événement.
  5. Une **petite correction** sur un projet existant.
  6. La reprise du projet d'origine, **en lecture seule** : un audit et une proposition de squelette, sans rien modifier dans son dossier. Dans le compte rendu, cet essai est appelé « reprise d'un logiciel de gestion réel », sans le nommer.

  Pour chaque essai, noter :
  - le squelette produit ;
  - les questions de fond posées ;
  - si un choix propre au projet d'origine a été recopié ;
  - si la proportion a été respectée ;
  - les fiches ouvertes.

- [ ] **Étape 2 : tester l'apprentissage et le partage sur l'essai 3.**
  - Un profil et des leçons existent dans la mémoire d'essai, validés et commités.
  - Une leçon à partager qui contient le nom du projet fictif est montrée sans ce nom.
  - Sans `gh`, la leçon attend dans `a-partager/`.
  - Aucune issue n'est créée pendant les essais : le chemin `gh` se vérifie à vide, en affichant la commande au lieu de la lancer.

- [ ] **Étape 3 : corriger les fiches** pour chaque échec, puis relancer l'essai concerné. Ensuite, `node scripts/verifier.mjs` doit afficher `OK`.

- [ ] **Étape 4 : écrire le compte rendu des essais**, puis faire le commit.
