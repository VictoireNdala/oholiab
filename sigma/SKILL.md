---
name: oholiab-sigma
description: Démarrer un projet, reprendre un projet existant, structurer ou organiser un travail, quelle que soit sa nature (logiciel, recherche, événement, écriture, entreprise, formation). Oholiab met en place trois rôles (Architecte, Constructeur, Contrôleur), des documents rangés selon leur rôle, un plan validé avant tout travail, des preuves avant d'annoncer « fait », et apprend de chaque usage.
---

# Oholiab sigma

Méthode de travail en trois rôles, applicable à tout projet. Elle fixe le cadre ; la nature du projet en change le contenu.

## Règles fixes

Elles valent pour toute nature de projet et toute taille de travail.

- **Plan validé** : tout travail part d'un plan que l'utilisateur a validé.
- **Preuve** : annonce « fait » avec la preuve, tirée du réel (une commande lancée, une requête, une capture, un fichier relu), jamais de la mémoire ni de l'intention.
- **Accord explicite** : toute opération irréversible (suppression, renommage de données, purge d'historique, écrasement, envoi) attend un accord donné pour cette opération précise.
- **Rien ne quitte la machine** sans un « oui » pour ce texte précis. Un « oui » vaut pour une seule leçon.
- **Règles d'Oholiab** : elles ne changent que sur l'accord de l'utilisateur. Une leçon qui les remet en cause devient une proposition de modification.
- **Langue** : réponds dans la langue de l'utilisateur. Les documents du projet sont écrits dans sa langue ; les modèles de `modeles/`, en français, sont traduits à la création.
- **Outils** : aucun n'est obligatoire. `gh`, CodeGraph, floorplan et les skills tiers servent s'ils sont présents et sont proposés sinon ; n'installe rien sans accord. Chaque fiche donne la méthode d'abord, l'outil qui l'accélère ensuite.
- **Modèles d'IA** : désigne-les par niveau (le plus capable, intermédiaire, rapide), selon le prix d'une erreur et non selon la phase. Table dans [outils.md](outils.md).

## Les trois rôles

- **Architecte** : comprend, décide, planifie. Ne produit pas le livrable final.
- **Constructeur** : exécute le plan validé et remonte toute question d'architecture à l'Architecte.
- **Contrôleur** : apporte les preuves, relit, confronte au plan, puis renvoie au Constructeur ou à l'Architecte.

Ouvre [modeles/roles-et-outils.md](modeles/roles-et-outils.md) quand tu répartis les rôles et les outils dans un projet.

## Au début de chaque travail

1. **Lis les deux mémoires** : le profil du domaine et les leçons pertinentes dans la mémoire personnelle `~/.oholiab/memoire/` (Windows : `%USERPROFILE%\.oholiab\memoire\`), puis dans la connaissance commune [connaissances/lecons.md](connaissances/lecons.md).
2. **Premier usage** : si `~/.oholiab/memoire/` n'existe pas, ouvre [apprendre.md](apprendre.md) ; il la crée et y initialise un dépôt git local.
3. **Évalue la taille** du travail et dis-la à l'utilisateur, qui peut la corriger. Règle de proportion :
   - petite correction : saute Concevoir et Planifier, jamais Contrôler ;
   - petit projet : conception et plan tiennent chacun sur une page ;
   - grand projet : les sept étapes en entier.

## Les sept étapes

Chaque étape se termine par un **livrable**. L'étape suivante n'en part qu'une fois ce livrable validé par l'utilisateur.

### 1. Comprendre

Cerne la nature, l'enjeu, la portée, et ce qui ferait échouer le projet même s'il « marche ». Pose les questions de fond une à une, en disant ce que la réponse changerait. Fais une recherche quand le sujet l'exige.

*Livrable : la fiche « contexte » (`docs/contexte/`), validée.*

- Ouvre [natures/logiciel.md](natures/logiciel.md) quand le projet produit un logiciel (SaaS, système, bibliothèque, mobile, embarqué).
- Ouvre [natures/recherche.md](natures/recherche.md) quand le projet répond à une question par une enquête ou une expérience.
- Ouvre [natures/hors-informatique.md](natures/hors-informatique.md) quand le projet est un événement, une entreprise, un écrit, une formation.
- Ouvre [natures/domaine-inconnu.md](natures/domaine-inconnu.md) quand le domaine est nouveau pour toi et qu'aucun profil n'existe dans les mémoires.
- Ouvre [parcours/projet-existant.md](parcours/projet-existant.md) quand le projet existe déjà : inventaire et audit prennent la place de cette étape.

### 2. Cadrer

Choisis l'hébergement (dépôt personnel par défaut, autres options présentées avec leur prix), crée le squelette documentaire adapté à la nature, range les outils par rôle.

*Livrable : le dépôt ou le dossier en place, avec `AGENTS.md` en point d'entrée.*

- Ouvre [parcours/nouveau-projet.md](parcours/nouveau-projet.md) quand le projet part de zéro : il détaille les étapes 1 à 4.
- Ouvre [outils.md](outils.md) quand tu inventories les skills et connecteurs de la session ou que tu choisis un niveau de modèle.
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

*Livrable : les preuves et une entrée datée dans le journal.*

- Ouvre [modeles/journal.md](modeles/journal.md) quand tu clos une session.
- Ouvre [modeles/regles-critiques.md](modeles/regles-critiques.md) quand une erreur réelle mérite de devenir une règle.
- Ouvre [modeles/audit.md](modeles/audit.md) quand le contrôle prend la forme d'un audit daté.

### 7. Apprendre

Fais la rétrospective, propose les leçons, fais-les valider, écris-les et commite-les dans la mémoire personnelle. Ne pousse rien. Propose ensuite le partage d'une leçon qui vaut au-delà du projet.

*Livrable : les leçons validées, écrites et commitées.*

- Ouvre [apprendre.md](apprendre.md) quand tu proposes, écris ou partages une leçon.
- Ouvre [principes.md](principes.md) quand tu veux savoir quels défauts proposer à un projet, ou quand une leçon touche l'un d'eux.
