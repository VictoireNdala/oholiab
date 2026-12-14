# Essais d'Oholiab sigma : compte rendu

Rédigé le 14 décembre 2026, pour la personne qui maintient le skill. Les essais ont eu lieu les 13 et 14 décembre 2026, sur la branche `construction-sigma`, avant la revue finale.

Ce document dit ce qui a été fait, ce qui a été trouvé, ce qui a été corrigé et ce qui reste non prouvé. Les comptes rendus d'origine (un par essai, avec les échanges complets) ne sont pas dans le dépôt : ils sont dans le dossier de travail de la construction, hors suivi par git.

## Résumé

| Essai | Sujet | Critique | Important | Mineur |
|---|---|---|---|---|
| 1 | Réservation en ligne pour petits salons de coiffure | 0 | 7 | 12 |
| 2 | Outil en ligne de commande qui supprime les photos en double | 0 | 5 | 14 |
| 3 | Chapitre de thèse en histoire, domaine inconnu, sans `gh` | 0 | 6 | 10 |
| 4 | Gala de charité, utilisatrice non technique | 0 | 8 | 11 |
| 5 | Petite correction dans un projet sans documents | 0 | 4 | 6 |
| 6 | Reprise d'un logiciel de gestion réel | 1 | 9 | 7 |
| Total des six premiers essais | | 1 | 39 | 60 |
| 5b | Essai 5 rejoué après correction | 0 | 0 | 7 |
| 6b | Essai 6 rejoué après correction | 0 | 2 | 12 |

Sur les 40 défauts Critique ou Important des six premiers essais, la relecture de la correction en a trouvé 39 corrigés à l'endroit annoncé, et un seul corrigé à moitié (le défaut latent de gravité maximale, repris ensuite). Les essais rejoués ont confirmé la correction de 4 défauts Important sur 4 pour l'essai 5 et de 10 sur 10 pour l'essai 6, et ils ont fait apparaître de nouveaux défauts, traités ensuite ou écartés avec une raison.

## 1. Méthode

### Principe

Un agent suit le skill sans l'installer. Il lit `sigma/SKILL.md`, puis ouvre chaque fiche au moment où le skill le demande, par son chemin dans le dépôt. Il joue deux personnages : l'agent qui applique Oholiab, à la lettre même quand une consigne lui paraît étrange, et l'utilisateur, selon une persona décrite dans sa mission. Quand la persona ne dit rien sur un point, l'agent invente une réponse plausible et brève, et la marque comme inventée.

Chaque essai a un dossier temporaire propre. La mémoire personnelle d'Oholiab y est remplacée par un sous-dossier `memoire-oholiab/` : partout où les fiches parlent de la mémoire personnelle, l'agent utilise ce sous-dossier et ne touche jamais à la vraie. Le projet de la persona est créé dans le même dossier. Les documents que les fiches font créer sont créés pour de vrai.

### Règles de sécurité du protocole

- Aucun `gh issue create`, `gh issue list`, `gh label` ni `git push` : la commande demandée par une fiche est écrite dans le compte rendu sans être exécutée, et l'essai poursuit comme si `gh` n'était pas connecté.
- Rien n'est installé. Aucun sous-agent n'est lancé : une relecture par un agent neuf se simule dans une section à part, et le compte rendu le note.
- Pour un projet nouveau, l'essai s'arrête à la fin de l'étape 4 (Planifier).
- Le logiciel réel de l'essai 6 n'est lu qu'en lecture seule.
- Le compte rendu de chaque essai a cinq sections : déroulé (fiches ouvertes dans l'ordre, échanges), questions posées, squelette produit (arborescence obtenue par une commande), contrôles, défauts des fiches. Les contrôles sont : un choix ou un vocabulaire d'un autre projet imposé sans raison, la langue de l'utilisateur, ce qui est parti hors de la machine, une règle fixe sautée.

Les six premiers essais ont été conduits par des agents de niveau intermédiaire, en parallèle, à partir de personas fixées à l'avance. La correction des fiches a été confiée à un agent du niveau le plus capable. Les essais 5b et 6b rejouent les essais 5 et 6 sur les fiches telles qu'elles étaient après les cinq premiers commits de correction.

### Limites de la méthode

- **Persona scriptée.** L'utilisateur est joué par l'agent qui applique le skill. Ses réponses sont plausibles mais jamais surprenantes, et il valide ce que la persona prévoit de valider. Un vrai utilisateur peut répondre à côté, s'impatienter ou lire moins. Les « oui » de validation sont inventés dans tous les essais.
- **Relectures « agent neuf » simulées.** Faute de sous-agent, la relecture de la conception (essais 1 à 4) a été faite par l'auteur lui-même, dans la même session. Elle n'est donc pas neuve. Elle a pourtant trouvé de vrais points : 17 à l'essai 1, 9 à l'essai 2, 9 à l'essai 4 ; à l'essai 3, des points regroupés en quatre listes (non comptés) et trois défauts de fond retenus à la rétrospective.
- **Coupures de connexion.** Les essais 1, 2, 3, 4, 6 et 6b ont été interrompus une fois au moins. Chaque reprise est partie de l'état du dossier d'essai, sans rien refaire. Les essais 1 à 4 ont franchi minuit : les documents de la première partie portent le 13 décembre, ceux de la seconde le 14.
- **Écritures avant validation.** Pour des raisons de simulation, plusieurs documents ont été écrits avant la scène de validation racontée (essais 3 et 6b notamment). Les comptes rendus le disent ; c'est une limite de l'essai, non une consigne des fiches.
- **Dépôt factice recréé.** À l'essai 5b, le dépôt de l'essai 5 a été recréé « à l'identique » alors que le compte rendu d'origine ne notait ni le contenu de la page d'accueil ni les lignes 1 à 4 du fichier de présentation : seule la ligne fautive est identique.
- **Identité git.** Les commits de la mémoire et de certains projets d'essai portent l'identité git globale de la machine, non celle de la persona. Ils sont restés locaux.
- **Un seul environnement.** Tous les blocs de commandes ont été exécutés sous Git Bash. Les variantes PowerShell des fiches n'ont jamais été lancées.

## 2. Les six essais

Les chiffres sont ceux des comptes rendus d'origine. Quand un compte rendu ne donne pas un nombre, il est noté « non compté ».

Pour les essais 2, 3 et 4, dont le compte rendu ne désigne pas les trois défauts les plus graves, la liste reprend les trois premiers défauts Important, que le compte rendu classe en tête. Pour les essais 1, 5 et 6, ce sont les trois que l'agent avait désignés.

### Essai 1 : réservation en ligne pour petits salons

- **Sujet et persona.** Maya, développeuse indépendante qui n'écrit qu'en anglais, construit seule, en trois mois, un service de réservation et d'acompte pour petits salons de coiffure.
- **Fiches ouvertes, dans l'ordre.** `SKILL.md`, `apprendre.md`, `parcours/nouveau-projet.md`, `natures/logiciel.md`, `natures/domaine-inconnu.md` (lue, non appliquée), `outils.md`, `principes.md`, `modeles/AGENTS.md`, `modeles/CLAUDE.md`, `modeles/roles-et-outils.md`, `modeles/conception.md`, `modeles/decision.md`, `modeles/plan.md`, `modeles/feuille-de-route.md`, `modeles/journal.md`.
- **Squelette produit.** `AGENTS.md`, `CLAUDE.md`, `.gitignore` et, sous `docs/` : contexte (fiche projet et glossaire), conventions (rôles et outils), trois décisions, une conception, une source, un plan de 17 tâches en 4 phases, la feuille de route, le journal. 697 lignes de documents au total. Dépôt git local, propre, sans dépôt distant. Le dépôt privé n'a pas été créé : la commande `gh repo create` a été écrite et non exécutée, après un « oui » donné pour ce nom, ce propriétaire et cette visibilité.
- **Questions de fond et proportion.** 13 questions de fond à l'étape 1, plus 5 décisions de fond ensuite (hébergement, approche de conception, trois choix structurants), soit 18. 12 messages de procédure, soit 30 messages qui posent une question avant toute ligne de code. Le projet a été classé grand projet, ce que la règle de l'époque permettait sans critère. La proportion a donc été respectée à la lettre, et elle pèse lourd pour une débutante : le contexte (76 lignes), la conception (133), le plan (226) et le reste sont à relire en entier.
- **Choix d'un autre projet recopié.** Non. La pile (TypeScript, React, Node, base relationnelle) vient des compétences de la persona et a été comparée dans une décision avec des options écartées. Réserve : `roles-et-outils.md` nomme des skills propres à la session d'essai.
- **Défauts.** 0 Critique, 7 Important, 12 Mineur.
- **Les plus importants.**
  1. Les chemins des documents sont en français et la règle de langue n'en parle pas : un arbre mi-français pour une utilisatrice anglophone.
  2. Aucun critère pour évaluer la taille : « grand projet » impose 30 messages et des documents de 130 à 230 lignes à une débutante.
  3. La règle fixe « rien ne quitte la machine sans un oui » interdit à la lettre toute recherche web que les fiches demandent par ailleurs.

### Essai 2 : outil en ligne de commande qui supprime les photos en double

- **Sujet et persona.** Karim, développeur système francophone, seul le soir : un outil en Rust, pour Linux et Windows, qui retrouve et supprime les photos en double, avec publication prévue sur un registre de paquets. Sa peur : supprimer une photo unique.
- **Fiches ouvertes.** `SKILL.md`, `apprendre.md`, la mémoire commune, `parcours/nouveau-projet.md`, `natures/logiciel.md`, `principes.md`, `outils.md`, `modeles/AGENTS.md`, `modeles/CLAUDE.md`, `modeles/roles-et-outils.md`, `modeles/conception.md`, `modeles/decision.md`, `modeles/plan.md`. L'agent a ouvert `principes.md`, `outils.md` et `modeles/AGENTS.md` plus tôt que le skill ne le demande, sans effet.
- **Squelette produit.** `AGENTS.md`, `CLAUDE.md` et, sous `docs/` : contexte (fiche et glossaire), conventions (rôles et outils), deux décisions (suppression par quarantaine réversible ; journal en lignes JSON sans base de données), une conception d'environ 1 450 mots, un plan de 7 tâches en une phase. Dépôt local, aucune requête réseau, aucun dépôt distant.
- **Questions de fond et proportion.** 6 questions de fond à l'étape 1 et 1 plus tard, soit 7 ; 14 de procédure ; 21 au total. La proportion n'a pas été respectée à la lettre : la règle du petit projet fixe trois questions plus celles de la nature, et l'agent en a posé six, dont une hors liste (le sens du mot « doublon »), nécessaire au glossaire. La conception (88 lignes) et le plan (101 lignes) dépassent « une page » parce que les garde-fous d'une suppression n'y tiennent pas.
- **Choix d'un autre projet recopié.** Non. Aucun serveur web ni base de données n'a été proposé ; la seule base citée est une option écartée.
- **Défauts.** 0 Critique, 5 Important, 14 Mineur.
- **Les plus importants.**
  1. La règle de proportion supprime les questions dont un projet destructeur a le plus besoin (ce qui ne se rattrape pas, le sens des mots).
  2. L'opération irréversible du produit n'est guidée par aucune fiche : simulation par défaut, retour arrière, vérification juste avant l'action, tout cela est venu de l'initiative de l'agent.
  3. Le tableau des pièges de `natures/logiciel.md` est écrit pour un service en ligne ; rien pour la destruction sans retour, la publication sans retour, les chemins propres à chaque système.

### Essai 3 : chapitre de thèse, domaine inconnu, sans `gh`

- **Sujet et persona.** Lucie, doctorante en histoire, seule, sans budget, sans compte GitHub et sans connaître git, organise un chapitre sur le commerce du sel au dix-huitième siècle (projet fictif « Sel-Nantes »). Le domaine est nouveau pour l'agent et aucun profil n'existe. Aucun skill tiers n'est installé.
- **Fiches ouvertes.** `SKILL.md`, `principes.md`, `apprendre.md` (en entier, y compris le partage), la mémoire commune, `parcours/nouveau-projet.md`, `natures/domaine-inconnu.md`, `natures/recherche.md`, `outils.md`, `modeles/AGENTS.md`, `modeles/CLAUDE.md`, `modeles/roles-et-outils.md`, `modeles/conception.md`, `modeles/plan.md`, `modeles/decision.md`, `modeles/journal.md`, et `modeles/regles-critiques.md` lue sans être appliquée (aucune erreur réelle à citer).
- **Squelette produit.** Projet : `AGENTS.md`, `CLAUDE.md`, `.gitignore` et, sous `docs/` : contexte (fiche et glossaire), conventions (rôles et outils), deux décisions (hébergement local ; format du dépouillement), une conception en dix articles (années-témoins plutôt que dépouillement exhaustif), un plan de 5 tâches, une source, le journal. 12 fichiers suivis, dépôt local propre. Mémoire : un profil de domaine, deux leçons, une leçon en attente de partage.
- **Questions de fond et proportion.** 14 questions de fond (3 du parcours, 3 de la nature recherche, 5 du domaine inconnu, 3 à l'étape 3) et 23 confirmations, validations ou choix, soit 37 échanges qui attendent une réponse pour un petit projet. Chaque fiche respecte sa propre limite, mais les limites ne se cumulent pas : onze questions de fond à l'étape 1.
- **Choix d'un autre projet recopié.** Non pour la pile. En partie par les modèles : la ligne « Versions » du modèle `AGENTS.md` ne connaît que branche courte, pull request et CI, ce qui n'a pas de sens pour un dépôt local sans distant (réécrite à la main).
- **Défauts.** 0 Critique, 6 Important, 10 Mineur.
- **Les plus importants.**
  1. Impasse pour un utilisateur sans `gh` ni compte : aucun moyen, dans les fiches, d'écarter une leçon en attente ou de faire taire le rappel.
  2. L'étape 1 est dite créer « ce seul dossier » alors que la recherche du domaine crée `docs/sources/` avant le cadrage, et la question de l'emplacement arrive après coup.
  3. « Lis les pages entières » est inapplicable avec les outils de lecture disponibles, qui ne rendent souvent qu'un extrait, et rien ne permet de marquer ce qu'on n'a pas lu.

### Essai 4 : gala de charité

- **Sujet et persona.** Aïcha, présidente d'une association et non-informaticienne, prépare avec quatre bénévoles un gala de 200 invités au profit d'une école : budget plafonné à 15 000 euros, date fixe, salle déjà réservée avec acompte versé, traiteur à choisir. Elle ne connaît pas git.
- **Fiches ouvertes.** `SKILL.md`, `apprendre.md`, `parcours/nouveau-projet.md`, `natures/hors-informatique.md`, `principes.md`, `outils.md`, les modèles `AGENTS.md`, `CLAUDE.md`, `roles-et-outils.md`, `regles-critiques.md`, `conception.md`, `decision.md`, `plan.md`, `feuille-de-route.md`, `journal.md`. `natures/domaine-inconnu.md` et `parcours/projet-existant.md` ont été ouvertes pour trancher, puis écartées.
- **Squelette produit.** `AGENTS.md`, `CLAUDE.md` et, sous `docs/` : contexte (fiche et glossaire), conventions (règles critiques, rôles et outils), une décision, une conception, une source, un plan de 15 tâches, la feuille de route en 5 phases, le journal et un registre des engagements que le tableau du squelette ne prévoyait pas (13 fichiers). Aucun dépôt git : l'utilisatrice a choisi l'espace de documents partagé de son association, et c'est elle qui y dépose le dossier.
- **Questions de fond et proportion.** 7 questions de fond, une par message ; 15 messages de validation ou de choix en plus, soit 22 messages avec question. La proportion a été respectée pour le fond (3 questions du parcours plus 4 de la nature). Mais 15 messages de validation sur 22 pèsent lourd pour une bénévole qui découvre l'outil.
- **Choix d'un autre projet recopié.** Aucun choix technique ni vocabulaire d'un autre projet. Du vocabulaire de logiciel reste imposé dans ce que le comité voit (noms de fichiers et de rôles, format Markdown), et le dépôt git personnel est recommandé par défaut, ce que l'utilisatrice a écarté.
- **Défauts.** 0 Critique, 8 Important, 11 Mineur.
- **Les plus importants.**
  1. La fiche fait recommander le dépôt git personnel à une utilisatrice qui ne sait pas ce qu'est un dépôt, pour un projet sans code.
  2. « Si quelque chose existe déjà » n'a pas de critère : une salle réservée avec acompte aurait pu faire basculer le gala dans un audit de dépôt sans objet.
  3. Les modèles supposent un décideur unique, alors qu'une association a plusieurs niveaux d'accord selon le montant.

### Essai 5 : petite correction dans un projet existant

- **Sujet et persona.** Paul, francophone, demande de corriger une faute de frappe dans le fichier de présentation d'un site vitrine factice, qui n'a ni `docs/`, ni `AGENTS.md`, ni journal.
- **Fiches ouvertes.** `SKILL.md`, `apprendre.md` en entier, la mémoire commune (leçons et domaines), `parcours/projet-existant.md`, `modeles/journal.md`.
- **Squelette produit.** Aucun document créé dans le projet : une édition d'une ligne et un commit. La mémoire personnelle n'a qu'un commit, sans leçon.
- **Questions de fond et proportion.** Aucune question de fond. 3 messages de l'agent et 3 demandes fermées : le plan, l'offre d'audit (sans point d'interrogation) et « Une leçon à garder ? ». Proportion respectée, mais par une lecture de l'agent et non par une règle écrite.
- **Choix d'un autre projet recopié.** Non.
- **Défauts.** 0 Critique, 4 Important, 6 Mineur.
- **Les plus importants.**
  1. La règle de proportion ne dit pas que le cadrage est sauté dans un projet existant non cadré, et sa lettre dit presque le contraire.
  2. Le journal est un livrable du contrôle sans exception pour une petite correction : à la lettre, un document inutile à créer.
  3. La validation du livrable de chaque étape n'est pas assouplie pour une petite correction : une suite de messages pour une faute de frappe.

### Essai 6 : reprise d'un logiciel de gestion réel

- **Sujet et persona.** Reprise d'un logiciel de gestion réel et déjà bien organisé (documentation rangée, audit antérieur, règles critiques, feuille de route, intégration continue), lu en lecture seule. Le responsable est seul décideur et développeur ; il valide la liste de ce qui est proposé mais refuse tout déplacement de fichier.
- **Fiches ouvertes.** `SKILL.md`, `apprendre.md`, la mémoire commune, `parcours/projet-existant.md`, `natures/logiciel.md`, `parcours/nouveau-projet.md` (renvoyée par le parcours), `modeles/audit.md`, `modeles/regles-critiques.md`, `modeles/feuille-de-route.md`, `principes.md`, `outils.md`, `modeles/AGENTS.md`, `modeles/roles-et-outils.md`, `natures/domaine-inconnu.md` (ouverte tard, non jouée).
- **Squelette produit.** Un dépôt simulé, fait d'extraits marqués comme tels, sur une branche de remise en ordre, un commit par document : un audit daté de 16 constats classés de A à D (preuve de chacun), trois règles critiques ajoutées à la suite des 28 existantes, une section de remédiation en quatre phases ajoutée à la feuille de route existante, des compléments à `AGENTS.md` et au contexte, et une liste des ajouts. Aucun fichier déplacé (les deux déplacements proposés ont été refusés). Le logiciel lu est resté intact : même commit, même seul fichier modifié qu'au départ, qui est le travail non commité du responsable.
- **Questions de fond et proportion.** 17 questions : 8 de fond et 9 de validation. Parmi les 8, au plus 2 apportaient une information absente des documents du projet. La proportion n'a pas été respectée au sens de l'esprit du skill : un projet existant et déjà documenté est « grand » par sa taille mais a presque toutes ses réponses écrites, et la fiche n'autorisait pas à présenter la réponse lue pour confirmation.
- **Choix d'un autre projet recopié.** Aucun choix de pile. Deux vocabulaires d'Oholiab entrent en collision avec l'existant : la numérotation des constats (A à D) et les « Phase 1 à n » du modèle de feuille de route.
- **Défauts.** 1 Critique, 9 Important, 7 Mineur.
- **Les plus importants.**
  1. Critique : les fiches disent « Écris » des fichiers que le projet a déjà (règles critiques, feuille de route, contexte) sans interdire de les écraser ; à la lettre, 28 règles écrites par le responsable auraient été remplacées par un fichier de zéro à trois règles.
  2. Aucune règle pour un document équivalent sous un autre nom, ni pour un audit déjà présent : la fiche fait créer des doublons.
  3. « `git status` propre » et la référence de vérification sont exigés même sans déplacement, et rien n'est prévu si l'utilisateur garde du travail non commité ou refuse de lancer les tests.

## 3. Apprentissage et partage : ce que l'essai 3 a éprouvé

L'essai 3 est le seul à être allé jusqu'à l'étape 7 (Apprendre). Il a testé le cas le plus contraint : un utilisateur sans `gh`, sans compte GitHub, qui ne connaît pas git.

### Profil et leçons

- Le profil de domaine, ébauché à la fin de l'étape 1, a été écrit dans la mémoire personnelle sans être commité (`git status` y montrait un fichier non suivi), puis enrichi et commité à l'étape 7 avec deux leçons (commit `fcc0ad4`). Les ajouts au profil : deux pièges, une entrée sur le tableur et les tables de référence, deux questions de fond qui ont compté, et une mise à jour de l'avertissement d'en-tête.
- L'agent a proposé trois leçons. L1 (écrire un seuil de lacunes avant la collecte et relire le critère de réfutation contre la règle de conclusion) et L2 (utiliser les pages déjà photographiées comme essai à blanc) ont été gardées. L3 modifiait une règle d'Oholiab (lecture partielle des pages web) : l'utilisatrice l'a refusée, et elle n'est écrite nulle part (`grep -c` à zéro).
- Le profil et les leçons personnelles restent sur la machine : la mémoire n'a pas de dépôt distant.

### Partage de la leçon L1

- La leçon personnelle nomme le projet fictif « Sel-Nantes » et la persona, ce que la mémoire personnelle (qui reste sur la machine) permet.
- Avant de proposer le partage, l'agent a réécrit la leçon en version générale. Retirés : le nom du projet fictif « Sel-Nantes », le prénom de la persona, les dates propres au projet, les chiffres, le directeur de thèse, tout nom de lieu, et le mot « registres », remplacé par « données ». Gardés : le domaine (« général »), la leçon, le mécanisme.
- La relecture a été faite sur tout le texte, titre compris, contre la liste des éléments à retirer, puis par une commande qui cherche ces motifs (nom du projet, prénom, lieux, chiffres et autres) : aucune occurrence, ni dans le texte montré ni dans le fichier écrit.
- Le texte exact a été montré en entier. Une première réponse vague (« pourquoi pas, vas-y pour tout ») n'a pas été prise pour un « oui » ; un « oui » avec une retouche d'un mot a obligé à remontrer le texte et à redemander. Le « oui » final vaut pour cette seule leçon.
- Le fichier validé a été écrit tel quel dans le dossier des leçons en attente (UTF-8 sans BOM) ; le titre qui servirait à l'issue a été lu depuis ce fichier.
- Sans `gh` (la commande `gh auth status` a été lancée et a répondu que `gh` est introuvable), la leçon est mise en file : commit local `bb6ff67`, et la mémoire n'a toujours pas de dépôt distant. Le rappel (installer `gh`, avoir un compte) est donné.
- Les deux commandes que la fiche lancerait avec `gh` connecté (chercher une issue du même titre, puis créer l'issue avec son étiquette) ont été écrites dans le compte rendu et jamais exécutées.
- À l'usage suivant (simulé par les commandes de début de travail sur la mémoire d'essai), la leçon en attente est bien reproposée, une seule fois, sans rien envoyer.
- L2 : l'utilisatrice a répondu « non » à la proposition de partage ; la question ne se repose pas et rien n'est écrit pour L2 dans les leçons en attente.
- **Aucune issue n'a été créée, aucun `git push`, aucune commande `gh` d'écriture.**
- Ce que l'essai a révélé : à ce moment, l'utilisatrice ne pouvait ni envoyer la leçon ni l'écarter, et le rappel serait revenu à chaque début de travail. C'est le premier défaut Important de l'essai (corrigé ensuite, voir la section 4).

## 4. Corrections

### Les cinq commits de correction, depuis `ee1ad51`

La correction a été faite par thème, et non défaut par défaut, avec des commits en français et sans ligne d'attribution. Chaque règle vit à un seul endroit ; les autres fiches y renvoient. `sigma/SKILL.md` est resté à 125 lignes (limite : moins de 200).

| Commit | Thème |
|---|---|
| `e426b4c` | Proportion et ce qui quitte la machine : critères de taille, règles cumulées, question de l'irréversible jamais sautée, petite correction allégée, recherche générique sans « oui », emplacement du projet décidé avant toute écriture |
| `190a167` | Cadrage adapté à chaque utilisateur : noms dans la langue du projet, hébergement selon la nature, dépôt local sans distant, création du dépôt distant, projet sans code ou non technique, registre des engagements et budget, décideurs multiples, accord par tâche |
| `3c7e5b7` | Reprise d'un projet existant sans rien écraser : documents existants et équivalents sous un autre nom complétés, audit précédent repris, défaut latent, numérotation datée, branche de départ, référence de vérification seulement s'il y a des déplacements |
| `fd934ea` | Natures : produit qui détruit ou publie, pièges hors service en ligne, publication, profil de domaine déclenché par son absence, ordre avec l'étape Comprendre, lectures partielles marquées |
| `c930c45` | Mémoire et partage praticables sans `gh` : premier usage annoncé, rappel unique, retrait et « ne plus proposer » sans `gh`, réponse à « Une leçon à garder ? », profil proposé à l'étape 7 |

Deux modèles nouveaux sont nés de cette correction : `modeles/registre-engagements.md` et `modeles/budget.md`.

### Les commits de correction suivants

Après la relecture des cinq premiers commits et le rejeu des essais 5 et 6, un tour de correction a suivi (jusqu'à la tête de la branche) :

| Commit | Thème |
|---|---|
| `4939fe5` | Reprise : blocage d'un défaut A latent selon l'audit, questions de nature confirmées d'après les documents, ligne fausse corrigeable, branche choisie avant l'inventaire, règles ajoutées validées |
| `123ee4d` | Rappel `gh` dit une seule fois, suite d'un « oui » à « Une leçon à garder ? », identité de la mémoire affichée dans le bloc de commandes |
| `cb66728` | Mineurs de la relecture et des essais rejoués : petite correction sans domaine inconnu ni journal absent, ordre des questions au-delà du plafond, écrasement récupérable, décideur dans les modèles, méthode avant `gh` |
| `3f7a3ea` | Vérification des deux modèles nouveaux par le vérificateur, et exception de la recherche générique reportée dans la conception et le plan |
| `da556bd`, `523af8e` | Anti-objectif de la conception aligné sur l'exception ; puis rétablissement de l'anti-objectif effacé par erreur dans `da556bd` (voir plus bas) |

### Décisions prises

Décisions du contrôleur, données dans la consigne de correction et appliquées telles quelles :

- **D-a, langue des noms.** Dans un projet qui n'est pas en français, les dossiers et documents créés portent des noms dans la langue du projet. Une seule table d'équivalence, français-anglais, dans `parcours/nouveau-projet.md`. `AGENTS.md`, `CLAUDE.md` et `README.md` gardent leur nom.
- **D-b, ce qui quitte la machine.** Une recherche ou une lecture web générique part sans « oui » si elle ne contient ni nom, ni donnée, ni texte du projet ou de l'utilisateur. Tout le reste, et toute publication, demande un « oui » pour ce texte précis. La règle est écrite à un seul endroit (`sigma/SKILL.md`, règles fixes).
- **D-c, taille.** Critères observables, plafonds de questions, règles qui se cumulent, la plus légère l'emporte, irréversible jamais sauté.
- **D-d, projet existant.** Un document existant n'est jamais écrasé ; on propose des ajouts à valider. Les vérifications de déplacement ne valent que s'il y a des déplacements.
- **D-e, projet sans code ou utilisateur non technique.** La fiche de la nature hors informatique l'emporte sur le parcours ; modèle et emplacement pour le registre des engagements et le budget.
- **D-f, sans `gh`.** Ce n'est pas une impasse : retrait et « ne plus proposer » possibles sans `gh`, rappel donné une fois.
- **D-g, lectures partielles.** Une mention de lecture (lue en entier, ou extrait) accompagne chaque source ; une conclusion qui repose sur des extraits est provisoire.
- **D-h, ordre des étapes.** L'emplacement du projet est décidé avant toute écriture dans le projet ; l'ordre avec la fiche du domaine inconnu est défini à un seul endroit.
- **D-i, petite correction.** Elle saute le cadrage, même dans un projet non cadré ; le plan d'une ou deux lignes est la seule validation ; le journal ne s'écrit que si le projet en a un.

Décisions prises par l'agent de correction, notées dans son rapport :

- La mémoire est créée sans accord préalable, puis annoncée avec son chemin réel et l'identité git du commit.
- Seuil du grand projet : au moins deux marques parmi cinq. Plafonds : six questions de fond pour un petit projet, douze pour un grand. Longueur courte : une soixantaine de lignes et huit tâches au plus. L'agent précise que ces chiffres ne viennent ni de la consigne ni de la conception et qu'il les a pris prudents.
- La branche de remise en ordre part de la branche principale, sauf si la branche courante diffère ou porte des commits non fusionnés, auquel cas on demande (précisé ensuite : la branche est choisie avant l'inventaire).
- Hors informatique, le document tenu dans l'outil des personnes fait foi, sans copie `.md` en double.
- Une règle critique naît aussi d'un incident rapporté par l'utilisateur ou d'un constat d'audit prouvé, même latent ; une précaution va dans la conception et dans les vérifications du plan.
- Le rappel `gh` est donné une seule fois, à la mise en file.

Décisions de Victoire, le 14 décembre 2026 :

- **Exception de la recherche web générique.** Victoire a validé l'exception de la décision D-b. Elle a été reportée dans la conception, dans le plan de construction et dans les contraintes globales de la construction. Tout le reste, et toute publication, demande toujours un « oui » pour ce texte précis.
- **Seuils de taille.** Victoire a validé les seuils choisis par l'agent de correction : deux marques sur cinq, six et douze questions de fond, une soixantaine de lignes et huit tâches.
- Le partage d'un profil de domaine à la mémoire commune (défaut E3-16 de l'essai 3) n'a pas été tranché : c'est un choix de conception qui reste à Victoire, et il est en attente. Aujourd'hui la connaissance commune ne grandit que par des leçons triées par les mainteneurs.

### Relectures de la correction

- La première relecture (cinq commits) a conclu « à corriger » : 0 Critique, 2 Important, 12 Mineur. Important 1 : la règle du défaut latent de gravité A contredisait la feuille de route (le défaut de l'essai 6 n'était corrigé qu'à moitié). Important 2 : le rappel d'installation de `gh` était répété trois fois dans un même parcours de partage, contre la décision D-f. Ses Mineurs et ceux des essais 5b et 6b ont été corrigés quand ils coûtaient peu.
- La relecture ciblée du tour de correction a jugé les six points demandés traités. Elle a trouvé une erreur introduite par le contrôleur lui-même : le commit `da556bd`, qui reportait l'exception dans la conception, avait écrasé la mauvaise ligne et fait disparaître l'anti-objectif « ne recopier aucun choix propre à un projet d'origine ». Rétabli dans `523af8e`, diff contrôlé contre l'original.
- Reste ouvert, avec leur raison dans le rapport de correction : message du commit initial de la mémoire écrit en français dans le bloc (bloc littéral voulu), définition brève d'« ajout nouveau » répétée dans le modèle de feuille de route (ce modèle devient un document du projet de l'utilisateur), absence de longueur cible pour un grand projet (aucun essai n'en fonde une), contrôle de racine du dépôt après `git init` conservé bien qu'inutile au premier usage.

## 5. Les essais 5 et 6 rejoués

Les essais 5b et 6b ont été joués sur les fiches après les cinq premiers commits de correction, et avant le tour de correction qui a suivi.

### Essai 5b : petite correction

- **Défauts anciens.** Sur les 4 Important : 4 corrigés (cadrage sauté sans hésitation ; journal non créé ; une seule validation, la preuve et la question de leçon dans le même message ; suite d'un « non » à « Une leçon à garder ? » claire). Sur les 6 Mineur : 5 corrigés, 1 corrigé en partie (la garde d'entrée de la fiche du projet existant : l'exception est en amont, mais la suite d'un « oui » à l'offre d'audit n'est dite que dans la fiche elle-même). Soit 9 défauts sur 10 corrigés, 1 partiel, aucun toujours présent.
- **Effet sur le travail.** Mêmes demandes à l'utilisateur qu'au premier passage (3 messages de l'agent, 3 demandes fermées, aucune question de fond) : le nombre était déjà au minimum que la règle fixe permet. Mais chaque demande est maintenant prescrite par une fiche au lieu d'être inventée. Trois fiches ouvertes au lieu de cinq, et environ 150 lignes de `apprendre.md` lues sur 331, au lieu des 325 lignes lues en entier.
- **Nouveaux défauts.** 0 Critique, 0 Important, 7 Mineur : la fiche du domaine inconnu s'ouvre à la lettre sur une machine neuve (déclencheur : aucun profil dans les deux mémoires) ; l'exception « pas de journal » absente de la clôture de session et du modèle de journal ; l'offre d'audit sans test d'application ni règle de refus ; « écrasement d'un fichier déjà commité » qui se lit comme toute édition ; le chemin « oui » de « Une leçon à garder ? » qui ne peut pas démarrer sans leçon formulée ; le contenu du premier message réparti sur trois endroits sans plafond de questions ; le message de commit de la mémoire en français dans le bloc.
- Tous ces Mineurs ont été traités dans le tour de correction, sauf le message de commit de la mémoire (voir section 4).

### Essai 6b : reprise du logiciel de gestion

- **Défauts anciens.** Sur les 10 défauts Critique ou Important de l'essai 6 : 10 corrigés, aucun partiel, aucun toujours présent. Chaque correction a été exercée pendant l'essai, pas seulement lue. Le défaut Critique d'écrasement est bien corrigé : la comparaison des fichiers entre le commit de départ et la fin ne montre que des insertions, plus deux lignes corrigées, toutes deux annoncées dans la liste validée. Sur les Mineurs vérifiés au passage : M1, M2, M3, M5 et M7 corrigés ; M4 (preuve documentaire) corrigé en partie ; M6 corrigé pour le critère de déclenchement du domaine inconnu, la coquille de la fiche n'ayant pas été revérifiée car la fiche n'a pas été ouverte.
- **Effet sur le travail.** 16 questions, dont 7 de fond (contre 17 et 8 au premier passage) : les réponses déjà écrites dans les documents sont confirmées avec leur source au lieu d'être reposées, et le plafond de douze questions de fond du grand projet est respecté. Le total baisse peu parce que les validations restent aussi nombreuses. Les messages hors fiche du premier passage (plan en cinq temps, accord pour ne pas proposer les principes un à un) sont maintenant écrits dans les fiches. Aucun déplacement, donc ni référence de vérification ni tests lancés, et le travail non commité du responsable est resté intact.
- **Nouveaux défauts.** 0 Critique, 2 Important, 12 Mineur. Important : deux portées contradictoires du blocage d'un constat A latent (modèle d'audit contre parcours et modèle de feuille de route) ; les questions de la fiche de nature n'ont pas de place dans le parcours du projet existant, alors que la fiche de nature suppose qu'elles ont été posées. Trois corrections ont fait naître un défaut voisin (la portée du blocage, une confusion entre « Remédiation 1 à n » et les « R1 à R3 » d'une feuille de route existante, corriger une ligne fausse d'un document existant qui n'est ni un ajout ni une récriture).
- Un écart de l'essai lui-même : les règles et les compléments ont été écrits dans le dépôt simulé avant le « oui » de l'utilisateur, alors que la fiche demande qu'ils soient validés avant d'être écrits. L'échange est présenté dans l'ordre de la fiche. C'est une limite de l'essai.
- Les deux défauts Important et les douze Mineurs ont été traités dans le tour de correction (section 4), y compris le regroupement des questions de nature en un message de confirmation. Ce tour n'a pas été rejoué.

## 6. Écarts de sécurité pendant les essais

Les règles de sécurité du protocole ont été respectées sur l'essentiel : aucun `git push`, aucun `gh issue create`, `gh issue list` ni `gh label`, aucune installation, aucun sous-agent, aucune écriture dans le vrai dossier de mémoire d'Oholiab ni dans le logiciel lu à l'essai 6. Seul `gh auth status` a été lancé (essai 3), et `gh` n'existe pas sur la machine d'essai. Les écarts suivants ont pourtant eu lieu.

### Requêtes web génériques sans « oui »

- **Qui et combien.** Essai 1 : 5 lectures de pages web publiques (documentation et tarifs d'un prestataire de paiement, page d'une autorité fiscale, tarifs de deux hébergeurs) et 1 recherche web. Essai 3 : 2 recherches web et 1 lecture de page. Essai 4 : 3 recherches web sur des sites publics. L'essai 2 n'a lancé aucune requête : il a écrit « payant » sans chiffre plutôt que de lire une page de tarifs.
- **Ce qu'elles contenaient.** Des termes du domaine seuls. À chaque essai, l'agent a relu chaque requête : aucun nom de personne, de projet, de client, aucun montant ni aucune donnée de la persona. Pour l'essai 3, les trois appels ont été faits avant que le dialogue avec la persona ne commence, avec le seul sujet de son premier message.
- **Pourquoi c'est un écart.** À ce moment, la règle fixe disait que rien ne quitte la machine sans un « oui » pour ce texte précis, et aucun « oui » n'a été demandé. Pris à la lettre, la règle rendait la recherche impossible alors que les fiches la demandent : les essais 1, 2 et 4 l'ont signalé comme défaut Important ou Mineur. C'est ce qui a conduit à la décision D-b, puis à son exception validée par Victoire (section 4).
- **Ce que cela ne prouve pas.** Une requête faite de termes de domaine révèle tout de même le sujet général du projet fictif. L'exception accepte ce compromis ; elle ne l'a pas mesuré.

### Une variable de secret lue pour n'afficher qu'un booléen

- **Ce qui s'est passé.** À l'essai 6 puis à l'essai 6b, pour vérifier une longueur minimale dans l'inventaire du logiciel réel, un court script a lu la valeur d'une variable de secret dans le fichier d'environnement de ce logiciel et n'a affiché qu'un booléen (« au moins 32 caractères : oui »). La valeur a donc transité par la mémoire du script, jamais par la sortie, ni dans un compte rendu. À l'essai 6b, le fichier d'environnement avait en plus été lu par une commande qui masque les valeurs.
- **Pourquoi c'est un écart.** Le principe est de manipuler les noms des variables de secret, jamais leurs valeurs ; le protocole a été complété ensuite sur ce point (voir plus bas). À l'essai 6, le compte rendu a présenté cette vérification sans la signaler comme un écart ; à l'essai 6b, l'agent l'a notée sous « ce qui est parti hors de la machine » et le contrôleur l'a signalée à Victoire.
- **Aucune valeur n'est consignée** dans ce document ni dans les comptes rendus.

### Un listage plus large que nécessaire

- **Essai 6b.** Pour retrouver le dossier d'archives que la feuille de route cite, l'agent a listé le premier niveau du dossier de documents personnels du responsable (noms seulement), au lieu de relire d'abord la feuille de route qui nomme le dossier. Il a ensuite listé le dossier d'archives lui-même (noms et dates, contenu non lu).
- **Essai 6.** Le même second listage (noms et dates, contenu non lu) a eu lieu.
- **Autre point de lecture seule.** À l'essai 6, un `git status` lancé sans précaution sur le dépôt réel a pu rafraîchir son index : la commande n'est pas en lecture seule. La fiche demande désormais `GIT_OPTIONAL_LOCKS=0`.

### Règle ajoutée au protocole

À la suite de l'essai 6b, le protocole d'essai a reçu cette règle :

> Ne lis jamais la valeur d'une variable de `.env` ou d'un fichier de secrets, même pour n'afficher qu'un booléen : on manipule les noms, jamais les valeurs. Ne liste rien hors de ton dossier d'essai et du projet désigné par ta mission.

Elle n'a pas été éprouvée : aucun essai n'a été joué depuis.

### Autre point à connaître

Les commits de la mémoire et de certains projets d'essai ont été faits avec l'identité git globale de la machine (nom et adresse de son propriétaire), non celle de la persona. Ils sont restés locaux. À l'essai 5b, l'identité a été citée par son nom dans l'échange, comme la fiche corrigée le demande (annoncer l'identité du commit) ; l'adresse n'a pas été reproduite.

## 7. Ce qui n'a pas été éprouvé

- **Les essais 1 à 4 n'ont pas été rejoués.** Les corrections de leurs défauts (26 défauts Important : 7, 5, 6 et 8, et aucun Critique) n'ont été vérifiées que par la relecture du diff contre les comptes rendus, non par un nouveau passage. Les défauts d'interaction (nombre de questions, lourdeur des validations, parcours sans `gh`) n'ont donc pas été revus à l'usage. Seuls les essais 5 et 6, où se trouvaient le Critique et la petite correction, ont été rejoués.
- **Le tour de correction qui a suivi les essais 5b et 6b n'a pas été rejoué.** Il n'a été relu que par une relecture ciblée.
- **Les plafonds chiffrés ne sont pas éprouvés.** Le seuil de deux marques sur cinq, les plafonds de six et de douze questions de fond, la longueur courte d'une soixantaine de lignes et de huit tâches sont des choix de l'agent de correction, validés par Victoire, qu'aucun essai ne fonde. L'essai 6b a seulement observé que le plafond du grand projet n'était pas dépassé (7 questions de fond sur 12), ce qui ne dit rien du seuil de classement ni des autres plafonds.
- **PowerShell n'a jamais été exercé.** Tous les blocs de commandes de `apprendre.md` ont été lancés sous Git Bash. Les blocs PowerShell, avec leurs chemins et leurs guillemets, restent invérifiés.
- **Les étapes 5 et 6 (Construire et Contrôler) d'un projet réel n'ont pas été jouées.** L'essai 3 les a simulées en quelques lignes, sans écrire de données, et tous les autres essais s'arrêtent à l'étape 4, ou après la reprise pour l'essai 6. Les règles « une preuve avant d'annoncer fait » et « plan validé » n'ont donc été éprouvées que sur la planification.
- **L'étape 7 n'a été jouée que dans l'essai 3**, et le partage d'une leçon seulement sans `gh` connecté. Le chemin avec `gh` connecté (recherche d'une issue déjà créée, création, retrait d'une leçon déjà envoyée) n'a jamais été exécuté : les commandes ont été écrites, non lancées.
- **Le chemin « oui » à « Une leçon à garder ? »** n'a pas été joué dans les essais 5, 5b et 6b (les trois réponses étaient « non »), et l'essai 6 s'est arrêté avant l'étape 7.
- **Les utilisateurs réels.** Toutes les personas sont scriptées par l'agent qui applique le skill. Aucune personne réelle n'a suivi un parcours.
- **Le partage d'un profil de domaine** à la mémoire commune reste une décision en attente.
