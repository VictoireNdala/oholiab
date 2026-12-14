---
name: oholiab-sigma
description: Démarrer un projet, reprendre un projet existant, structurer ou organiser un travail, quelle que soit sa nature (logiciel, recherche, événement, écriture, entreprise, formation). Oholiab met en place trois rôles (Architecte, Constructeur, Contrôleur), des documents rangés selon leur rôle, un plan validé avant tout travail, des preuves avant d'annoncer « fait », et apprend de chaque usage.
---

# Oholiab sigma

Méthode de travail en trois rôles, applicable à tout projet. Elle fixe le cadre ; la nature du projet en change le contenu.

## Règles fixes

Elles valent pour toute nature de projet et toute taille de travail.

- **Plan validé** : tout travail part d'un plan que l'utilisateur a validé, même une petite correction (son plan tient en une ou deux lignes : voir la règle de proportion).
- **Preuve** : annonce « fait » avec la preuve, tirée du réel (une commande lancée, une requête, une capture, un fichier relu), jamais de la mémoire ni de l'intention.
- **Accord explicite** : toute opération irréversible (suppression, renommage de données, purge d'historique, écrasement d'un fichier de l'utilisateur qui ne se récupère pas (hors dépôt ou non commité), envoi, paiement, publication) attend un accord donné pour cette opération précise.
- **Ce qui quitte la machine** : une recherche ou une lecture web générique (termes du domaine, page publique comme une page de tarifs) part sans « oui » si elle ne contient ni nom, ni donnée, ni texte du projet ou de l'utilisateur ; cite-la dans ton compte rendu. Tout ce qui contient quelque chose du projet ou de l'utilisateur, et toute publication (issue, push, envoi, dépôt ou espace distant), attend un « oui » pour ce texte précis. Un « oui » vaut pour un seul texte : une seule leçon, un seul envoi. Pour le partage d'une leçon, même `gh auth status` (il contacte GitHub avec les identifiants de l'utilisateur) attend le « oui » à « Veux-tu la partager ? » ; avant lui, regarde seulement si la commande `gh` existe.
- **Règles d'Oholiab** : elles ne changent que sur l'accord de l'utilisateur. Une leçon qui les remet en cause devient une proposition de modification.
- **Langue** : réponds dans la langue de l'utilisateur. Les documents du projet sont écrits dans la langue du projet, et les dossiers et documents créés y portent leur nom : les fiches gardent les noms français comme référence, et la seule table d'équivalence est la section « Noms dans la langue du projet » de [parcours/nouveau-projet.md](parcours/nouveau-projet.md). `AGENTS.md`, `CLAUDE.md` et `README.md` gardent leur nom. Les modèles de `modeles/`, en français, sont traduits à la création. Les messages de commit suivent la langue de l'historique du projet. Dans le texte, écris les dates à la manière de l'utilisateur ; garde AAAA-MM-JJ pour les noms de fichiers.
- **Outils** : aucun n'est obligatoire. `gh`, CodeGraph, floorplan et les skills tiers servent s'ils sont présents et sont proposés sinon ; n'installe rien sans accord. Chaque fiche donne la méthode d'abord, l'outil qui l'accélère ensuite.
- **Modèles d'IA** : désigne-les par niveau (le plus capable, intermédiaire, rapide), selon le prix d'une erreur et non selon la phase. Table dans [outils.md](outils.md).

## Les trois rôles

- **Architecte** : comprend, décide, planifie. Ne produit pas le livrable final.
- **Constructeur** : exécute le plan validé et remonte toute question d'architecture à l'Architecte.
- **Contrôleur** : apporte les preuves, relit, confronte au plan, puis renvoie au Constructeur ou à l'Architecte.

Ouvre [modeles/roles-et-outils.md](modeles/roles-et-outils.md) quand tu répartis les rôles et les outils dans un projet.

## Au début de chaque travail

1. **Premier usage** : si `~/.oholiab/memoire/` n'existe pas, ou existe sans `.git` alors que git est installé (Windows : `%USERPROFILE%\.oholiab\memoire\`), ouvre [apprendre.md](apprendre.md) et lis seulement sa section « Premier usage », avec « L'en-tête de chaque bloc de commandes » : elle crée le dossier et y initialise un dépôt git local.
2. **Lis les deux mémoires**, avant la première question : `lecons.md` de la mémoire personnelle (sous `~/.oholiab/memoire/`) et [connaissances/lecons.md](connaissances/lecons.md), en entier ; la liste des profils de `domaines/` dans les deux. Retiens les leçons qui s'appliquent ; ouvre le profil du domaine une fois le domaine nommé. Si `~/.oholiab/memoire/a-partager/` contient une leçon en attente, ouvre la section 6 d'[apprendre.md](apprendre.md).
3. **Évalue la taille** d'après les critères ci-dessous, et dis-la à l'utilisateur avec le critère qui l'a décidée ; il peut la corriger.

| Taille | Critères observables |
|---|---|
| Petite correction | Un changement précis dans un projet qui existe : quelques fichiers ou une seule pièce, une session, sans nouvelle fonction ni nouveau choix de fond. |
| Petit projet | Tout projet qui n'a pas au moins deux des marques du grand projet. |
| Grand projet | Au moins deux de ces marques : trois personnes ou plus ; plus de trois mois ; plusieurs livrables ou phases ; de l'argent de tiers, des données personnelles ou des utilisateurs réels ; une échéance externe qui ne bouge pas. |

**Règle de proportion.** Les règles de proportion de ce fichier, des parcours et des fiches se cumulent : quand deux s'appliquent, la plus légère l'emporte, et un petit projet ne reçoit jamais le parcours d'un grand. Deux constantes, quelle que soit la taille : la question de l'irréversible (« qu'est-ce qui ne se rattrape pas si c'est mal fait ? ») est toujours posée ou, pour une petite correction, répondue dans le plan ; Contrôler n'est jamais sauté. Une question dont la réponse figure déjà dans la conversation ou dans un document du projet ne se repose pas : cite la réponse et sa source, et demande seulement « c'est toujours vrai ? » ; si le document ne répond qu'en partie, pose la question pour le reste. Plusieurs confirmations tiennent dans un seul message, qui compte pour une question. Au-delà d'un plafond, garde les questions dans cet ordre : l'irréversible, ce qui ferait échouer, les contraintes, l'enjeu, puis celles de la nature ; le reste se déduit ou se note *inconnu*.

- **Petite correction** : Comprendre se limite à relire ce qu'elle touche, sans parcours, sans fiche de nature ni `domaine-inconnu.md`, sans question de fond ; Cadrer et Concevoir sont sautés, même dans un projet qui n'est pas cadré. Le plan, d'une ou deux lignes, dit ce qui change, s'il touche à de l'irréversible, la vérification et le commit éventuel (branche courante par défaut) ; c'est la seule validation. Le premier message réunit, dans cet ordre : l'annonce de la mémoire si elle vient d'être créée, la taille et son critère, le plan, et « Ce plan te convient ? ». Dans un projet sans audit daté, il ajoute une fois par conversation : « Je peux proposer un audit à part, après cette correction. » Un refus se respecte ; un « oui » ouvre [parcours/projet-existant.md](parcours/projet-existant.md) après la correction. Contrôler livre la preuve montrée ; le journal ne s'écrit que si le projet en a déjà un (cherche `journal*` et `CHANGELOG*` à la racine et dans `docs/`). La preuve et « Une leçon à garder ? » tiennent dans le même message (suite dans [apprendre.md](apprendre.md), « L'étape Apprendre »).
- **Petit projet** : au plus six questions de fond à l'étape 1, toutes fiches comprises ; les confirmations regroupées : les principes en une seule liste, à laquelle l'utilisateur répond d'un coup, et le cadrage validé en un seul message ; une conception et un plan courts (une soixantaine de lignes chacun, huit tâches au plus).
- **Grand projet** : les sept étapes, chacune avec les documents les plus courts qui suffisent ; au plus douze questions de fond à l'étape 1, deux questions voisines par message quand l'utilisateur débute.

## Les sept étapes

Chaque étape se termine par un **livrable**. L'étape suivante n'en part qu'une fois ce livrable validé par l'utilisateur. Pour faire valider un document, présente d'abord un résumé de quelques lignes et les points qui demandent son choix, puis le fichier ; demande-lui ce qu'il corrige ou qu'il confirme l'avoir lu.

Deux parcours détaillent les étapes ; le point de départ désigne le bon (sauf pour une petite correction, qui n'en ouvre aucun) :

- Ouvre [parcours/nouveau-projet.md](parcours/nouveau-projet.md) quand le projet part de zéro : il détaille les étapes 1 à 4. Un engagement déjà pris (contrat, acompte) ne fait pas d'un projet un projet existant.
- Ouvre [parcours/projet-existant.md](parcours/projet-existant.md) quand un dossier de travail existe déjà (code, documents, données) : il remplace l'étape 1. Son livrable devient l'audit daté et la feuille de route de remédiation, validés. L'étape 2 ajoute alors le squelette sans rien casser.

### 1. Comprendre

Cerne la nature, l'enjeu, la portée, et ce qui ferait échouer le projet même s'il « marche ». Pose les questions de fond une à une, en disant ce que la réponse changerait. Fais une recherche quand le sujet l'exige.

*Livrable : la fiche « contexte », validée. Avant toute écriture dans le projet, l'emplacement du projet est décidé avec l'utilisateur (le parcours le demande d'abord). L'étape 1 crée `docs/contexte/` et, si une recherche a lieu, `docs/sources/` ; l'étape 2 ajoute le reste du squelette.*

Ouvre la fiche de nature qui convient :

- [natures/logiciel.md](natures/logiciel.md) quand le projet produit un logiciel (SaaS, site web, système, bibliothèque, mobile, embarqué) ;
- [natures/recherche.md](natures/recherche.md) quand le projet répond à une question par une enquête ou une expérience ;
- [natures/hors-informatique.md](natures/hors-informatique.md) quand le projet est un événement, une entreprise, un écrit, une formation ; elle l'emporte sur le parcours quand le projet n'a pas de code ou que l'utilisateur n'est pas technique.
- **Projet mixte** (un logiciel de recherche, une formation en ligne) : ouvre les deux fiches ; la nature dominante fixe le squelette et l'hébergement.

En plus de la fiche de nature, sauf pour une petite correction, ouvre [natures/domaine-inconnu.md](natures/domaine-inconnu.md) quand aucun profil du domaine n'existe dans les deux mémoires et qu'aucun glossaire du projet ne le couvre, même si le domaine t'est familier. Cette fiche fixe l'ordre entre ses questions et celles de Comprendre.

### 2. Cadrer

Choisis l'hébergement (celui que la fiche de nature désigne, les autres options présentées avec leur prix), crée le squelette documentaire adapté à la nature, range les outils par rôle.

*Livrable : le dépôt ou le dossier en place, avec `AGENTS.md` en point d'entrée.*

- Ouvre [outils.md](outils.md) quand tu inventories les skills et connecteurs de la session ou que tu choisis un niveau de modèle.
- Ouvre [principes.md](principes.md) pour proposer les défauts de méthode à confirmer, avant de rédiger `AGENTS.md` et les règles critiques.
- Ouvre [modeles/AGENTS.md](modeles/AGENTS.md) quand tu crées le point d'entrée des agents ; [modeles/CLAUDE.md](modeles/CLAUDE.md) pour son pendant Claude Code.

### 3. Concevoir (Architecte)

Compare deux ou trois approches, laisse l'utilisateur choisir, écris la conception, puis fais-la relire « comme si on devait la construire » par un agent neuf.

*Livrable : la conception validée.*

- Ouvre [modeles/conception.md](modeles/conception.md) quand tu écris le document de conception.
- Ouvre [modeles/decision.md](modeles/decision.md) quand un choix structurant doit devenir un fichier.

### 4. Planifier (Architecte)

Découpe en tâches, chacune avec ses fichiers ou livrables et la vérification attendue.

*Livrable : le plan validé.*

- Ouvre [modeles/plan.md](modeles/plan.md) quand tu écris le plan.
- Ouvre [modeles/feuille-de-route.md](modeles/feuille-de-route.md) quand le travail s'étend sur plusieurs phases.

### 5. Construire (Constructeur)

Exécute le plan tâche par tâche, un agent par tâche, au niveau de modèle que justifie le prix d'une erreur. Toute question d'architecture remonte à l'Architecte ; ne tranche pas seul.

*Livrable : les tâches faites, chacune avec sa vérification passée.*

- Ouvre [outils.md](outils.md) quand tu répartis les tâches entre agents et niveaux de modèle.

### 6. Contrôler (Contrôleur)

Vérifie dans le réel, relis, confronte le résultat au plan, puis renvoie au Constructeur ou à l'Architecte ce qui s'écarte. Relis avec un agent neuf quand une erreur coûterait cher.

*Livrable : les preuves et une entrée datée dans le journal (petite correction : voir la règle de proportion).*

- Ouvre [modeles/journal.md](modeles/journal.md) quand tu clos une session, sauf petite correction dans un projet sans journal.
- Ouvre [modeles/regles-critiques.md](modeles/regles-critiques.md) quand une erreur réelle mérite de devenir une règle.
- Ouvre [modeles/audit.md](modeles/audit.md) quand le contrôle prend la forme d'un audit daté.

### 7. Apprendre

Fais la rétrospective, propose les leçons, fais-les valider, écris-les et commite-les dans la mémoire personnelle. Ne pousse rien. Propose ensuite le partage d'une leçon qui vaut au-delà du projet. Une session qui s'arrête avant l'étape 7 se clôt quand même sur « Une leçon à garder ? ».

*Livrable : les leçons validées, écrites et commitées.*

- Ouvre [apprendre.md](apprendre.md) quand tu proposes, écris ou partages une leçon.
- Ouvre [principes.md](principes.md) quand tu veux savoir quels défauts proposer à un projet, ou quand une leçon touche l'un d'eux.
