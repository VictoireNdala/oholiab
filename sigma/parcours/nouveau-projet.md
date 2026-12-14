# Parcours : nouveau projet

Cette fiche détaille les étapes 1 à 4 d'un projet qui part de zéro. [SKILL.md](../SKILL.md) porte les règles fixes, la règle de proportion et les étapes 5 à 7 ; elles s'appliquent ici sans être répétées. La taille, évaluée au début du travail (SKILL.md, « Au début de chaque travail », point 3), règle la profondeur de chaque étape.

Si un dossier de travail existe déjà (code, documents, données à auditer), ouvre plutôt [projet-existant.md](projet-existant.md). Un engagement déjà pris (salle réservée, contrat signé, acompte versé) n'est pas un dossier de travail : il va au registre des engagements du squelette. Quand le projet n'a pas de code ou que l'utilisateur n'est pas technique, [hors-informatique.md](../natures/hors-informatique.md) l'emporte sur cette fiche là où elles diffèrent.

Chaque étape finit sur une **fin de l'étape** : la condition à vérifier avant de demander la validation du livrable. Tant qu'elle n'est pas remplie, l'étape continue.

## Étape 1 : Comprendre

**L'emplacement d'abord.** Avant toute écriture dans le projet, `docs/sources/` compris, demande où vivra le projet : un dossier existant, un dossier à créer, un espace partagé. Propose l'emplacement qui convient à l'utilisateur ; git ne s'impose pas ici, l'hébergement se choisit à l'étape 2.

Pose les questions de fond **une par message**. Avant chacune, dis en une phrase ce que la réponse changerait. Après la réponse, reformule-la en une ligne et passe à la suivante. Un « je ne sais pas » se note *inconnu*, avec ce qui permettrait de le lever (une personne, une recherche). Le nombre de questions et leur regroupement suivent la règle de proportion de SKILL.md.

| # | Question | Ce que la réponse change |
|---|---|---|
| 1 | Que veux-tu faire exister, en une phrase ? | La nature du projet, donc la fiche de nature à ouvrir et le vocabulaire du squelette. |
| 2 | Quel problème résout-il, et que se passe-t-il aujourd'hui sans lui ? | L'enjeu : ce qui mérite un soin particulier et ce qui peut rester simple. |
| 3 | Qui s'en sert, et qui décide (une personne, ou une règle par seuil ou par vote) ? | Qui valide chaque livrable, et la langue des documents. |
| 4 | À quoi reconnaîtras-tu que c'est réussi ? | Les vérifications du plan. |
| 5 | Qu'est-ce qui est hors portée ? | Les bornes du plan : rien n'y entre sans nouvelle décision. |
| 6 | Qu'est-ce qui ferait échouer le projet même si tout « marche » ? | Les anti-objectifs, dont chacun devient une vérification du plan. |
| 7 | Qu'est-ce qui ne se rattrape pas si c'est mal fait (données, argent, personnes, date fixe) ? | Où poser un accord explicite, et le niveau de modèle des tâches concernées. Jamais sautée. |
| 8 | Quelles contraintes : budget, échéances, personnes, outils imposés, règles externes ? | L'hébergement, l'ordre des phases, ce qui peut s'acheter. |
| 9 | Que possèdes-tu déjà (documents, prototypes, données, avis) ? | Ce qui se réutilise au lieu de se refaire. |

**Anti-objectifs.** Demande-en au moins deux (un seul pour un petit projet) en faisant compléter : « Ce serait un échec si … même si tout fonctionne. » Si l'utilisateur n'en trouve pas, propose-en d'après la nature, les leçons des mémoires et les pièges de la fiche de nature, et fais confirmer ou rejeter chacun.

**Questions de la nature.** Après le tableau, pose celles de la fiche de nature que SKILL.md désigne à l'étape 1, avec la même règle : une par une, effet annoncé.

**Petit projet.** Pose la 2 (l'enjeu), la 6 (ce qui ferait échouer), la 7 (l'irréversible) et la 8 (les contraintes), puis celles de la nature dont la réponse change quelque chose, dans le plafond de SKILL.md. Pose aussi une question pour chaque terme qui a deux sens plausibles. Les autres lignes du tableau se déduisent de ce que l'utilisateur a déjà dit, ou se notent *inconnu*.

**Le contexte.** Écris `docs/contexte/projet.md` à l'emplacement choisi, dans la langue de l'utilisateur. Il contient : le projet en une phrase ; l'enjeu ; qui s'en sert et qui décide ; le critère de réussite ; la portée et les non-objectifs ; les anti-objectifs ; les contraintes ; ce qui existe déjà ; les inconnus ouverts. Ajoute `docs/contexte/glossaire.md` quand le domaine a des termes que l'utilisateur et toi pourriez entendre différemment.

**Fin de l'étape** : chaque question posée a sa réponse ou son *inconnu* dans `docs/contexte/projet.md`, le nombre d'anti-objectifs ci-dessus y figure, et l'utilisateur a validé le fichier, présenté comme le dit SKILL.md.

## Étape 2 : Cadrer

Trois temps, dans cet ordre : l'hébergement, le squelette, les outils.

### Hébergement

Demande d'abord qui écrira dans le projet et si ces personnes connaissent git. Présente ensuite ces options avec leur prix et recommande celle que désigne la fiche de nature ; à défaut, le dépôt personnel si l'utilisateur a un compte chez un hébergeur ou accepte d'en créer un, sinon le dossier local (avec un dépôt git local si git est installé). L'utilisateur choisit.

| Option | Prix | Ce qu'elle donne | Ce qu'elle coûte d'autre |
|---|---|---|---|
| Dépôt git personnel | Gratuit. | Historique réversible, branches, pull requests, CI, copie distante. | Un compte chez l'hébergeur ; un seul propriétaire : le projet suit la personne. |
| Dépôt d'organisation | Gratuit pour l'offre de base ; payant, par personne et par mois, pour les droits fins par équipe et les protections de branche des dépôts privés. | Plusieurs propriétaires, droits par équipe, le projet survit à un départ. | Une organisation à créer et à administrer. |
| Privé ou public (au choix, pour l'un ou l'autre dépôt ci-dessus) | Gratuit dans les deux cas pour l'offre de base. | Privé : seules les personnes invitées lisent. Public : tout le monde lit, copie et peut contribuer. | Public : l'historique entier devient public, effacements compris, et avec lui le nom et l'adresse électronique de chaque commit (l'hébergeur fournit une adresse de redirection) ; une licence est à choisir ; repasser en privé ne retire pas ce qui a été copié. |
| Dossier local seul, avec ou sans dépôt git local | Gratuit. | Rien ne quitte la machine ; un dépôt git local garde l'historique. | Aucune copie distante : un disque perdu emporte tout ; prévoir une copie régulière ailleurs. |
| Espace de documents partagé (travail sans code) | Gratuit à petite échelle ; payant selon l'espace et le nombre de personnes. | Édition à plusieurs, commentaires, aucun outil git à connaître. | Ni branches ni commits : l'historique des versions de l'espace sert de retour arrière. |

Les tarifs changent. Avant de citer un montant, lis la page de tarifs de l'hébergeur (une lecture générique, selon la règle fixe de SKILL.md) ; sans accès à cette page, dis « payant » sans chiffre.

Tout hébergement distant, dépôt ou espace partagé, reçoit du contenu du projet : demande un « oui » pour ce nom, ce propriétaire et cette visibilité. Un dossier ou un dépôt local n'en demande pas.

**Créer le dépôt distant**, une fois le squelette commité et le « oui » donné : l'utilisateur crée le dépôt vide sur le site de l'hébergeur, puis `git remote add origin <adresse>` et `git push -u origin main`. Avec `gh` connecté, une commande fait les deux premiers gestes : `gh repo create <compte>/<nom> --private --source . --remote origin` (ou `--public`), suivie du même push. Tant que le dépôt distant n'existe pas, `AGENTS.md` décrit le dépôt comme local.

Pour un dépôt, inscris dans `AGENTS.md` la façon de travailler (la ligne « Versions » du modèle en donne les variantes, distant ou local). Les secrets restent hors du dépôt : dans un fichier d'environnement ignoré par git, jamais commité.

### Squelette

Crée les documents ci-dessous. Chacun a un rôle et un seul. Pars du modèle indiqué : sa première ligne, « Rôle : … », guide ton choix et se retire à la création. Remplis chaque emplacement `{…}` avec le contenu de `docs/contexte/projet.md`, écris dans la langue du projet, et nomme chaque document selon la section suivante. La fiche de nature dit lesquels s'appliquent à ce projet et le vocabulaire à employer ; un document qu'elle exclut n'est pas créé. Un document naît à l'étape de sa colonne « Créé », ce qui évite les dossiers vides.

| Document | Rôle | Modèle | Créé |
|---|---|---|---|
| `AGENTS.md` | Point d'entrée des agents : quoi lire avant d'agir. | [AGENTS.md](../modeles/AGENTS.md) | Au cadrage. |
| `CLAUDE.md` | Pendant de `AGENTS.md` pour Claude Code. | [CLAUDE.md](../modeles/CLAUDE.md) | Au cadrage, si l'utilisateur travaille avec Claude Code. |
| `.gitignore` | Ce que git ne doit jamais prendre : fichiers d'environnement et secrets (en gardant un exemple sans valeur), fichiers produits. | Aucun. | Au cadrage, dans un dépôt git. |
| `docs/contexte/` | Le projet et son glossaire. | Aucun. | Fait à l'étape 1. |
| `docs/conventions/roles-et-outils.md` | Rôles, outils, niveaux de modèle. | [roles-et-outils.md](../modeles/roles-et-outils.md) | Au cadrage. |
| `docs/conventions/regles-critiques.md` | Règles nées d'erreurs réelles. | [regles-critiques.md](../modeles/regles-critiques.md) | À la première règle (voir le modèle pour ce qui la fait naître). |
| `docs/suivi/registre-engagements.md` | Chaque engagement (dépense, contrat, envoi) et l'accord qui l'autorise. | [registre-engagements.md](../modeles/registre-engagements.md) | Au cadrage, quand le projet lui-même dépense ou s'engage envers un tiers (l'argent qu'un logiciel traite ne compte pas), y compris un engagement déjà pris. |
| `docs/suivi/budget.md` | Le budget : prévu, engagé, payé, reste. | [budget.md](../modeles/budget.md) | Au cadrage, quand le projet a un budget. |
| `docs/decisions/` | Un fichier par choix structurant. | [decision.md](../modeles/decision.md) | Au premier choix structurant. |
| `docs/conception/` | Conceptions validées avant tout travail. | [conception.md](../modeles/conception.md) | À l'étape 3. |
| `docs/plans/` | Plans tâche par tâche. | [plan.md](../modeles/plan.md) | À l'étape 4. |
| `docs/feuille-de-route.md` | Phases et état. | [feuille-de-route.md](../modeles/feuille-de-route.md) | À l'étape 4, si le travail compte plusieurs phases. |
| `docs/historique/journal.md` | Une entrée datée par session. | [journal.md](../modeles/journal.md) | À la fin de la première session. |
| `docs/audits/` | Audits datés. | [audit.md](../modeles/audit.md) | Au premier audit. |
| `docs/guides/` | Contribuer, lancer, publier. | Aucun. | Quand un geste se répète. |
| `docs/architecture/`, `docs/modules/` | État du système (logiciel). | Aucun. | Quand il y a un système à décrire. |
| `docs/sources/` | Recherches et sources citées. | Aucun. | À la première recherche. |

Le tableau « zone → document » d'`AGENTS.md` cite chaque document créé avec un lien, sous son nom réel, et, pour ceux qui naîtront plus tard (dont `regles-critiques.md`), le moment où les lire, en texte sans lien. Les sessions suivantes trouvent un document par ce tableau, jamais par son nom français.

### Noms dans la langue du projet

Dans un projet dont la langue n'est pas le français, les dossiers et documents créés portent leur nom dans la langue du projet. Ce tableau est la seule table d'équivalence ; pour une autre langue, traduis de la même façon, nom par nom. Les noms imposés par les outils ne changent pas : `AGENTS.md`, `CLAUDE.md`, `README.md`, `.gitignore`.

| Français (référence des fiches) | Anglais |
|---|---|
| `docs/contexte/projet.md`, `docs/contexte/glossaire.md` | `docs/context/project.md`, `docs/context/glossary.md` |
| `docs/conventions/roles-et-outils.md` | `docs/conventions/roles-and-tools.md` |
| `docs/conventions/regles-critiques.md` | `docs/conventions/critical-rules.md` |
| `docs/suivi/registre-engagements.md`, `docs/suivi/budget.md` | `docs/tracking/commitments.md`, `docs/tracking/budget.md` |
| `docs/decisions/` | `docs/decisions/` |
| `docs/conception/` | `docs/design/` |
| `docs/plans/` | `docs/plans/` |
| `docs/feuille-de-route.md` | `docs/roadmap.md` |
| `docs/historique/journal.md` | `docs/history/log.md` |
| `docs/audits/`, `docs/guides/`, `docs/sources/` | `docs/audits/`, `docs/guides/`, `docs/sources/` |
| `docs/architecture/`, `docs/modules/` | `docs/architecture/`, `docs/modules/` |
| Architecte, Constructeur, Contrôleur | Architect, Builder, Controller |

### Outils

Méthode : liste ce dont la session dispose (skills, connecteurs, commandes comme `gh`), puis note, pour chaque besoin (explorer, décider, concevoir, construire, tester, relire, publier), l'outil qui le couvre ou la méthode « à la main ». Écris le résultat dans `docs/conventions/roles-et-outils.md`. [outils.md](../outils.md) détaille l'inventaire et les niveaux de modèle. Un outil absent mais utile est proposé une seule fois avec son bénéfice, jamais installé sans accord : celui déjà proposé pendant une recherche à l'étape 1 ne se repropose pas.

Quand le projet vit dans un dépôt git (local compris), initialise-le s'il n'existe pas encore (`git init -b main`), puis commite le squelette en un commit, une fois `roles-et-outils.md` rempli. Si le commit échoue faute d'identité git, traite-le comme la section « Premier usage » d'[apprendre.md](../apprendre.md) : l'utilisateur choisit et donne les valeurs. Sous Windows, « LF will be replaced by CRLF » est un avertissement sans conséquence.

**Fin de l'étape** : le dossier ou le dépôt existe ; `AGENTS.md` mène à chaque document créé ; aucun emplacement `{…}` ni commentaire « Consigne, à retirer » du modèle ne reste dans les documents créés ; dans un dépôt, le squelette est commité et `git status` est propre ; l'utilisateur a validé l'hébergement, le squelette et la répartition des outils.

## Étape 3 : Concevoir

1. **Pose la question de conception** en une phrase, tirée du contexte : « Comment faire X sous les contraintes Y sans provoquer l'anti-objectif Z ? »
2. **Propose deux ou trois approches** dans un tableau : principe, pour, contre, coût, risque pour un anti-objectif. Chacune doit pouvoir être choisie raisonnablement. Recommande-en une et dis pourquoi. L'utilisateur choisit ; note son choix et ses raisons.
3. **Écris la conception** dans `docs/conception/`, en un fichier daté, d'après [conception.md](../modeles/conception.md). Garde les approches écartées avec la raison de l'écart. Un choix qui engage la suite et coûterait cher à défaire (pile, hébergeur, format des données, partage des droits) devient aussi un fichier de [decision.md](../modeles/decision.md) dans `docs/decisions/`.
4. **Fais-la relire par un agent neuf**, au niveau de modèle intermédiaire ; prends le plus capable pour un grand projet ou un projet sensible (sécurité, argent, données personnelles, opération irréversible). Donne-lui les chemins de `docs/contexte/`, de la conception, et des fichiers de `docs/decisions/` et `docs/sources/` qu'elle cite, jamais la conversation : c'est ce qui rend sa lecture neuve. Consigne :

   > Tu relis ce document de conception comme si tu devais construire le projet demain, avec pour seules informations `docs/contexte/`, ce document et les décisions et sources qu'il cite. Liste, en citant le passage pour chaque point : (1) chaque endroit où tu ne saurais pas quoi faire ; (2) chaque décision manquante ; (3) chaque contradiction, avec le contexte ou entre deux parties ; (4) chaque anti-objectif que la conception ne prévient pas. Ne corrige rien.

   Si aucun agent ne peut être lancé : hors logiciel, une personne du projet qui n'a pas participé à la conception peut faire cette relecture. Sinon, relis toi-même, dans un nouveau message : écris d'abord, sans regarder la conception, ce qu'un constructeur aurait besoin de savoir, puis confronte la conception à cette liste et aux quatre questions. Note dans la conception qui a fait la relecture.
5. **Traite chaque point** : corrige la conception, ou pose la question à l'utilisateur quand le point demande une décision qui lui revient. Relance la relecture après une modification de fond. Au troisième tour, présente les points restants à l'utilisateur au lieu de relancer.

**Fin de l'étape** : chaque point des quatre listes est corrigé, tranché par l'utilisateur ou écarté avec sa raison ; la conception est écrite avec ses approches écartées ; `AGENTS.md` mène à la conception et aux décisions, et le tout est commité dans un dépôt ; l'utilisateur a validé la conception.

## Étape 4 : Planifier

1. **Découpe la conception en tâches.** Une tâche produit un livrable que l'on peut contrôler seul et qu'un seul agent ou une seule personne finit sans trancher d'architecture.
2. **Donne à chaque tâche** : son but en une phrase ; ses fichiers ou livrables ; ses étapes ; sa **vérification**, c'est-à-dire la commande, la requête, la relecture ou la capture, avec le résultat attendu écrit avant le travail ; l'accord qu'elle demande si elle touche à de l'irréversible ; le niveau de modèle conseillé d'après le prix d'une erreur ([outils.md](../outils.md)).
3. **Fixe une fois** les noms et interfaces que plusieurs tâches partagent, dans une seule tâche que les autres citent.
4. **Écris le plan** dans `docs/plans/`, d'après [plan.md](../modeles/plan.md). Quand le travail s'étend sur plusieurs phases, écris aussi `docs/feuille-de-route.md` d'après [feuille-de-route.md](../modeles/feuille-de-route.md).

**Fin de l'étape** : chaque partie de la conception est couverte par une tâche au moins (parcours ses titres un à un) ; chaque tâche porte fichiers ou livrables, vérification avec résultat attendu, accord requis et niveau de modèle ; chaque anti-objectif du contexte est attrapé par une vérification au moins ; `AGENTS.md` mène au plan, et le tout est commité dans un dépôt ; l'utilisateur a validé le plan.

## Étapes 5 à 7

Elles ne changent pas selon le point de départ. Suis dans [SKILL.md](../SKILL.md) Construire, Contrôler et Apprendre, et ouvre [apprendre.md](../apprendre.md) à l'étape 7.
