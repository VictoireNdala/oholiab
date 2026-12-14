# Oholiab sigma — conception

- Statut : **validé** par Victoire NDALA le 13 décembre 2026
- Date : 13 décembre 2026
- Source : session du 13 décembre 2026 ; méthode éprouvée sur le projet d'origine (6 au 13 décembre 2026)

## 1. Intention

Oholiab est un skill d'architecture de projet. Il met en place, sur **n'importe quel projet**, la façon de travailler mise au point sur le projet d'origine : documents rangés selon leur rôle, trois rôles (Architecte, Constructeur, Contrôleur), aucun travail sans plan validé, preuves dans le réel, journal et décisions écrites. Le projet peut être un SaaS, un logiciel système en Rust, une bibliothèque, une recherche, ou un travail hors informatique.

Oholiab ne reprend **pas** les choix techniques du projet d'origine (PostgreSQL, sécurité par ligne, Node) : ceux-là lui appartiennent. Il reprend la **méthode** qui a produit ces choix.

Il **apprend** : devant un domaine nouveau, il pose des questions de fond, fait des recherches, se constitue un profil du domaine, et garde les leçons de chaque usage. Il est publié en open source ; ses utilisateurs peuvent partager volontairement leurs leçons pour l'améliorer.

Le nom vient d'Oholiab, l'artisan qui construisit le tabernacle avec Betsaleel (Exode 31:6) : celui qui sait bâtir avec méthode ce qu'un autre a conçu. **Sigma** est la version complète ; **beta** et **alpha**, plus légères, viendront ensuite.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**

1. Démarrer un projet neuf **ou reprendre un projet existant** (audit, puis mise en ordre).
2. S'adapter à la **nature** du projet : le cadre reste le même, son contenu change.
3. Comprendre en profondeur un sujet nouveau : questions de fond, recherche, profil du domaine.
4. Répartir le travail entre agents et **modèles** selon le prix d'une erreur.
5. Proposer le bon **hébergement** (dépôt personnel par défaut) et les autres options.
6. **Apprendre** de chaque usage, avec la validation de l'utilisateur.
7. Permettre de **partager une leçon** avec le projet Oholiab, envoyée par l'agent après validation.

**Non-objectifs (pour sigma)**

- La boîte de dépôt pour les utilisateurs sans GitHub (projet séparé, plus tard).
- Les versions beta et alpha.
- Imposer une pile technique, un langage ou un hébergeur.

**Anti-objectifs (échecs même si « ça marche »)**

- Recopier sur un autre projet les choix propres au projet d'origine.
- Envoyer quoi que ce soit hors de la machine sans validation explicite, pour ce texte précis (seule exception : la recherche web générique, voir §6, critère « Partage »).
- Modifier ses propres règles sans l'accord de l'utilisateur.
- Noyer un petit projet sous une procédure de grand projet.
- Un skill si long que l'agent en saute la moitié.

## 3. Contraintes

- Format de skill Claude Code : un `SKILL.md` court (déclencheurs et parcours), le reste dans des fiches ouvertes à la demande.
- Fonctionne sous Windows, macOS et Linux ; aucun outil obligatoire (`gh`, CodeGraph, floorplan sont utilisés s'ils sont présents, proposés sinon).
- Rédigé en français ; l'agent répond dans la langue de l'utilisateur.
- Les modèles sont désignés par **niveau**, jamais par nom figé.
- Publié en open source sur le compte GitHub de Victoire ; licence à choisir (voir §7).
- Le skill, le README et les fichiers de contribution ne nomment jamais le projet dont la méthode est issue *(choix de Victoire, 13 décembre 2026)*.

## 4. Approches étudiées

### 4.1 Forme — **retenue : A, un seul skill à fiches**

| | Principe | Pour | Contre |
|---|---|---|---|
| **A** | Un skill, des fiches ouvertes au besoin, une mémoire personnelle à part et une connaissance commune | Court à charger ; se décline en beta et alpha ; apprentissage sous contrôle | Les fiches doivent être bien pointées |
| B | Une famille de skills (comprendre, cadrer, apprendre…) | Appel d'une seule partie | L'utilisateur doit savoir lequel appeler |
| C | Extension avec déclencheurs automatiques | Apprend sans qu'on le demande | Lourd ; écrit sans validation |

Choix de Victoire (13 décembre 2026) : **A**, dans **son propre dépôt git** pour que chaque leçon soit un commit réversible, **publié en open source**.

### 4.2 Recherche — **research par défaut, deep-research en complément**

`mattpocock-skills:research` enquête sur des sources primaires et range ses conclusions, sources citées, dans un fichier du projet : la connaissance reste et nourrit les décisions. `anthropic-skills:deep-research` sert quand il faut comparer largement. Choix de Victoire.

### 4.3 Partage des leçons — **contribution volontaire, envoyée par l'agent**

Écartée : la collecte automatique (atteinte à la vie privée, RGPD, perte de confiance). Retenue : après validation d'une leçon rendue générale, l'agent l'envoie lui-même. Canaux de sigma : `gh` connecté (création d'une issue), sinon mise en attente et nouvel essai à l'usage suivant. Choix de Victoire.

## 5. Conception

### 5.1 Arborescence

```text
oholiab/
├── sigma/                         le skill (copié ou lié dans ~/.claude/skills/oholiab-sigma/)
│   ├── SKILL.md                   déclencheurs, parcours, renvois vers les fiches
│   ├── parcours/
│   │   ├── nouveau-projet.md
│   │   └── projet-existant.md     audit puis remise en ordre
│   ├── natures/
│   │   ├── logiciel.md            SaaS, système, bibliothèque, mobile, embarqué
│   │   ├── recherche.md
│   │   ├── hors-informatique.md   événement, entreprise, écriture, formation…
│   │   └── domaine-inconnu.md     procédure d'apprentissage
│   ├── modeles/                   AGENTS.md, rôles, décision, conception, plan, journal, feuille de route, audit
│   ├── outils.md                  skills et connecteurs par rôle, modèles par niveau, recherche
│   ├── principes.md               principes transférables, issus du projet d'origine (§5.10)
│   └── connaissances/             connaissance COMMUNE, publique : leçons partagées puis retenues
│       ├── domaines/              profils de domaine communs
│       └── lecons.md
├── docs/                          conception, décisions du projet Oholiab lui-même
├── README.md                      installer, utiliser, contribuer
└── LICENSE
```

### 5.2 Le parcours

`SKILL.md` déroule sept étapes ; chacune se termine par un **livrable** et l'étape suivante n'en part qu'une fois celui-ci validé.

1. **Comprendre** : nature, enjeu, portée, ce qui ferait échouer le projet même s'il « marche ». Questions de fond une à une ; recherche (§5.6) ; profil du domaine s'il est nouveau. *Livrable : fiche « contexte » validée.*
2. **Cadrer** : hébergement (§5.8), squelette documentaire (§5.3) adapté à la nature, outils par rôle (§5.6). *Livrable : dépôt ou dossier en place.*
3. **Concevoir** (Architecte) : approches comparées, choix de l'utilisateur, document de conception, relecture « comme si on devait le construire » par un agent neuf. *Livrable : conception validée.*
4. **Planifier** (Architecte) : tâches avec fichiers ou livrables, vérification attendue. *Livrable : plan validé.*
5. **Construire** (Constructeur) : exécution du plan, agents par tâche selon le niveau de modèle (§5.7).
6. **Contrôler** (Contrôleur) : preuve dans le réel, relecture, confrontation au plan. *Livrable : preuves + journal.*
7. **Apprendre** : rétrospective, leçons proposées, validées, écrites et commitées (§5.9), partage proposé (§5.11).

**Proportion** : Oholiab évalue la taille dès l'étape 1. Une petite correction saute Concevoir et Planifier, jamais Contrôler ; un petit projet a une conception courte. C'est la règle du projet d'origine, généralisée.

### 5.3 Squelette documentaire par rôle

Chaque document a **un rôle et un seul**. La forme vient du projet d'origine, le contenu dépend de la nature :

| Document | Rôle | Logiciel | Recherche | Hors informatique |
|---|---|---|---|---|
| `AGENTS.md` (+ `CLAUDE.md` = `@AGENTS.md`) | Point d'entrée des agents : quoi lire avant d'agir | oui | oui | oui |
| `docs/contexte/` | Le projet, son glossaire | oui | oui | oui |
| `docs/conventions/regles-critiques.md` | Règles nées d'erreurs réelles | bugs | erreurs de méthode | incidents |
| `docs/conventions/roles-et-outils.md` | Rôles, outils, modèles | oui | oui | oui |
| `docs/decisions/` | Un fichier par choix structurant, numéroté | oui | oui | oui |
| `docs/conception/` | Conceptions validées avant tout travail | oui | protocoles | dossiers de conception |
| `docs/plans/` | Plans tâche par tâche | oui | plans d'expérience | plans d'action |
| `docs/feuille-de-route.md` | Phases et état | oui | oui | oui |
| `docs/historique/journal.md` | Entrée datée en fin de session | oui | carnet de laboratoire | oui |
| `docs/audits/` | Audits datés, constats numérotés | oui | revues | bilans |
| `docs/guides/` | Contribuer, lancer, publier | oui | reproduire | selon besoin |
| `docs/architecture/`, `docs/modules/` | État du système | oui | — | — |
| `docs/sources/` | Recherches et sources citées (research) | oui | central | oui |

### 5.4 Reprise d'un projet existant

1. **Inventaire** : ce qui existe (code, données, documents, outils), lu dans le réel.
2. **Audit** daté : constats numérotés par gravité, chacun avec sa preuve.
3. **Règles critiques** tirées des constats.
4. **Feuille de route de remédiation** par phases ; rien de nouveau tant que les phases bloquantes ne sont pas closes.
5. Mise en place du squelette **sans casser l'existant** : ajout de documents, déplacements en commits séparés et réversibles.

### 5.5 Rôles

Architecte (comprendre, décider, planifier ; ne produit pas le livrable final), Constructeur (exécute le plan validé, remonte toute question d'architecture), Contrôleur (preuves, relecture ; renvoie au Constructeur ou à l'Architecte). Ce qui reste fixe quelle que soit la nature : **aucun travail sans plan validé par l'utilisateur**, **preuve avant d'annoncer « fait »**, **opérations irréversibles sur accord explicite pour cette opération**.

### 5.6 Outils

- Au démarrage, Oholiab **inventorie** les skills et connecteurs disponibles dans la session et les range par rôle dans `roles-et-outils.md`, sur le modèle du tableau du projet d'origine (besoin → skill).
- `outils.md` donne pour chaque rôle les **catégories** de besoins (explorer, décider, concevoir, construire, tester, relire, publier) et les outils de référence connus, dont : brainstorming, grilling, writing-plans, subagent-driven-development, test-driven-development, verification-before-completion, revues de code ; CodeGraph et floorplan pour un logiciel.
- **Recherche** : `research` par défaut, `deep-research` pour un panorama. Elle sert à approfondir le sujet **et** à trouver les skills et connecteurs qui manquent ; un outil trouvé est proposé, jamais installé sans accord.

### 5.7 Modèles par niveau

Règle : **choisir selon le prix d'une erreur et le jugement requis, pas selon la phase.**

| Niveau | Pour | Exemple au 13 décembre 2026 |
|---|---|---|
| Le plus capable | Comprendre, concevoir, trancher ; relecture finale ; tout ce qui touche à la sécurité, aux droits, à l'argent, aux données personnelles | Opus |
| Intermédiaire | Construire d'après un plan clair ; relecture d'une tâche ; rédaction | Sonnet |
| Rapide | Recherche de fichier, extraction, mise en forme, revérification d'une petite correction | Haiku |

Deux précisions : un modèle rapide fait souvent plus d'allers-retours sur une tâche en plusieurs étapes et peut coûter plus au total ; on monte d'un niveau après deux échecs sur la même tâche. Hors informatique, même règle : comprendre et trancher au plus capable, collecter et mettre en forme au plus rapide.

### 5.8 Hébergement

Par défaut, un **dépôt git personnel**. Oholiab présente les autres options et leur prix : dépôt d'organisation, privé ou public, dossier local seul, espace de documents partagé pour un travail sans code. Pour un dépôt : une branche courte par changement, une pull request, la CI quand elle a un sens. Les secrets restent hors du dépôt.

### 5.9 Mémoire et apprentissage

Deux mémoires, séparées *(choix de Victoire, 13 décembre 2026)* :

- **Mémoire personnelle**, sur chaque machine, hors du dossier du skill : `~/.oholiab/memoire/`, avec son propre dépôt git **local et privé** (jamais de dépôt distant créé par Oholiab). Elle contient :
  - `domaines/<domaine>.md` : vocabulaire, acteurs, pièges, sources fiables, outils utiles, questions de fond qui ont compté ;
  - `lecons.md` : leçons datées, une par ligne, avec le contexte qui les a fait naître ;
  - `a-partager/` : leçons validées pour le partage, en attente d'envoi.
- **Connaissance commune**, dans le dépôt public : `sigma/connaissances/`. Elle ne grandit que par des leçons **partagées volontairement** puis retenues par les mainteneurs (§5.14). Tous les utilisateurs la reçoivent en mettant le skill à jour. Victoire passe par le même partage ; comme mainteneuse, elle peut retenir sa leçon aussitôt.

Fonctionnement :

- Au premier usage, Oholiab crée `~/.oholiab/memoire/` et y initialise git.
- Au début d'un travail, il lit le profil du domaine et les leçons pertinentes, dans la mémoire personnelle **et** dans la connaissance commune.
- À l'étape Apprendre : il **propose** les leçons ; l'utilisateur **valide** ; il les **écrit** et les **commite** dans la mémoire personnelle. Rien n'est poussé nulle part.
- Une leçon qui remettrait en cause une règle de `SKILL.md` ou d'une fiche devient une **proposition de modification**, appliquée seulement sur accord.
- Rien de propre au projet de l'utilisateur (noms, clients, données) n'entre dans la mémoire partagée du skill : la mémoire du projet reste dans le projet.

### 5.10 Principes transférables

Issus du projet d'origine, présentés comme des **défauts à confirmer**, non comme des lois : vérifier dans le réel ; une règle critique naît d'une erreur réelle ; rien en dur que l'utilisateur doit pouvoir configurer, mais proposer un modèle ; la source de vérité contrôle (le serveur pour les droits, la base pour les invariants) ; une décision structurante devient un fichier ; un journal daté en fin de session ; le plus petit changement complet.

### 5.11 Partage d'une leçon

1. À l'étape Apprendre, pour une leçon qui vaut au-delà du projet : « Cette leçon pourrait servir aux autres. Veux-tu la partager ? » Avant ce « oui », l'agent ne contacte pas GitHub (pas même `gh auth status`) : il regarde seulement si `gh` existe sur la machine.
2. L'agent la **réécrit en version générale** (aucun nom de projet, de personne, de client, aucune donnée) et la **montre en entier**, en précisant qu'elle deviendra **publique**.
3. Sur un « oui » pour **ce texte précis** : si `gh` est connecté, l'agent crée une issue sur le dépôt Oholiab ; sinon il la place dans `~/.oholiab/memoire/a-partager/` et la propose à nouveau à l'usage suivant.
4. Un « oui » ne vaut que pour une leçon.

### 5.12 Sans les skills tiers *(décision de l'Architecte)*

Oholiab fonctionne sans aucun skill tiers. Chaque fiche décrit d'abord la méthode, puis l'outil qui l'accélère s'il est installé : sans `research`, l'agent cherche lui-même sur le web (recherche, lecture des pages) et range les sources dans `docs/sources/` ; sans `writing-plans`, il écrit le plan au format des modèles. Le README liste les skills recommandés et la façon de les installer.

### 5.13 Langue *(décision de l'Architecte)*

Les documents du projet de l'utilisateur sont écrits dans **sa** langue ; les modèles, en français, sont traduits à la création. Une leçon partagée part **en français** (langue des mainteneurs), avec le texte d'origine s'il est dans une autre langue.

### 5.14 L'autre bout du partage *(décision de l'Architecte)*

Le dépôt Oholiab contient un modèle d'issue « leçon », des étiquettes (`leçon`, `domaine:<nom>`, `à trier`), un `CONTRIBUTING.md` et une fiche `docs/maintenir.md` : le mainteneur trie, puis intègre une leçon retenue dans une fiche, dans `principes.md` ou dans un profil de domaine commun, par pull request. Chaque intégration cite l'issue d'origine.

## 6. Comment on saura que c'est réussi

- **Essais sur quatre projets fictifs** *(décision de l'Architecte : dans un dossier temporaire, un agent joue l'utilisateur ; l'essai de reprise sur le projet d'origine se fait en lecture seule, il produit un audit et une proposition de squelette sans rien modifier)* (un SaaS, un outil en Rust, une recherche en histoire, l'organisation d'un événement) et **une reprise** (le projet d'origine) : chaque essai produit un squelette cohérent avec sa nature, des questions de fond pertinentes, et aucun choix propre au projet d'origine n'est recopié.
- **Apprentissage** : après un essai sur un domaine nouveau, un profil et des leçons existent, validés, commités.
- **Partage** : une leçon validée crée une issue quand `gh` est connecté, et attend sinon ; rien ne part sans validation. Seule exception (décision de Victoire, 14 décembre 2026) : une recherche ou une lecture web générique, qui ne contient ni nom, ni donnée, ni texte du projet ou de l'utilisateur, part sans « oui » ; tout le reste demande le « oui » pour ce texte précis.
- **Longueur** : `SKILL.md` tient en moins de 200 lignes ; chaque fiche est ouverte seulement quand son cas se présente.

## 7. Ce qui reste au constructeur

- La rédaction des fiches et des modèles, dans l'esprit des documents du projet d'origine.
- Le format exact des profils de domaine et des leçons.
- Le texte exact des questions de fond par nature.
- La licence open source (proposition : MIT, à confirmer par Victoire avant publication).
- Le nom du dépôt public (proposition : `oholiab`).

## 8. Suite

- **Boîte de dépôt** pour les utilisateurs sans GitHub : petit service séparé, ajouté comme deuxième canal.
- **Oholiab beta**, puis **alpha** : versions allégées, dérivées de sigma.
