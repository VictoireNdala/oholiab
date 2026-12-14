# Parcours : projet existant

Cette fiche remplace l'étape 1 (Comprendre) d'un projet qui existe déjà, puis règle l'étape 2 (Cadrer). [SKILL.md](../SKILL.md) porte les règles fixes et la règle de proportion ; elles s'appliquent ici sans être répétées. Une petite correction n'ouvre pas cette fiche (SKILL.md, règle de proportion). Pour un projet qui part de zéro, ouvre plutôt [nouveau-projet.md](nouveau-projet.md).

**Livrable de l'étape 1** : l'audit daté et la feuille de route de remédiation, validés par l'utilisateur. Il se construit en quatre temps, dans cet ordre ; un cinquième temps ajoute le squelette (étape 2). Chaque temps finit sur une **fin du temps** à vérifier avant de passer au suivant.

**Le plan d'abord.** Avant le temps 1, annonce les cinq temps en une phrase chacun et fais-les valider : c'est le plan de la remise en ordre. Dans le même message, pose la question de la branche de départ si la règle de départ l'exige.

## Règle de départ : lire d'abord, ne rien écraser, puis une branche

Le temps 1 ne fait que lire : tu lis, tu listes, tu lances ce qui n'écrit rien (état git par `GIT_OPTIONAL_LOCKS=0 git status --short`, qui ne touche pas à l'index ; listes de fichiers ; versions). Une commande qui peut écrire (tests contre une base, build, migration, script de déploiement) demande l'accord de l'utilisateur pour cette commande précise.

**Un document existant n'est jamais écrasé.** Quand ce parcours dit d'écrire un document qui existe déjà, lis-le en entier, dis à l'utilisateur en quoi il diffère du modèle, et propose seulement des ajouts (règles à la suite sans renuméroter, rubriques manquantes, sections rattachées à l'existant), chacun validé avant d'être écrit. Une ligne fausse se corrige seulement si un constat de l'audit la vise et si la liste validée donne son ancien et son nouveau texte. Une rubrique existante qui tient le rôle d'une rubrique du modèle compte comme présente. Un document qui tient déjà le rôle d'un document du squelette sous un autre nom (règles, feuille de route, outils par rôle, audit déjà fait) compte comme existant : n'en crée pas un second, cite-le sous son nom réel ; un renommage se propose comme un déplacement que l'utilisateur peut refuser.

À partir du temps 2, tout ce que tu écris va sur une branche dédiée, `remise-en-ordre`, jamais sur la branche principale.

- Elle part de la branche principale. Si la branche courante en est une autre, ou porte des commits non fusionnés, dis-le et demande de quelle branche partir, avant le temps 1, en disant ce que la future pull request contiendra. Si la branche choisie n'est pas celle de la copie de travail, l'inventaire la lit sans en changer (`git ls-tree -r --name-only <branche>`, `git show <branche>:<fichier>`).
- Avant de la créer, relève le commit de départ de la branche choisie (`git rev-parse <branche>`) : c'est le point de retour de toute la remise en ordre. Relève aussi `git status` : ce qui y figure est le travail de l'utilisateur, qui ne bouge pas. Ajoute tes fichiers par leur chemin, jamais en bloc, pour ne pas le commiter.
- L'audit, les règles critiques et la feuille de route y sont commités chacun dans son propre commit, avant le squelette.
- Sans git, ajoute seulement des documents et ne déplace rien ; il n'y a alors aucun commit à faire.
- Si `docs/` existe déjà avec une autre organisation, demande où ranger au lieu de la modifier.

## Avant l'inventaire : trois questions

Cherche d'abord leur réponse dans `AGENTS.md`, `docs/contexte/` et le dernier audit, s'ils existent : présente ce que tu trouves avec sa source et demande seulement « c'est toujours vrai ? ». Pose les autres une par message, en disant ce que la réponse changerait. Garde les réponses : elles entrent dans l'audit au début du temps 2.

1. « Que fait ce projet, et pour qui ? » Elle borne le périmètre de l'audit.
2. « Qu'est-ce qui serait un désastre : données perdues ou exposées, argent, personnes, arrêt du service ? » Elle fixe la gravité maximale ; sans elle, le classement des constats est arbitraire. C'est aussi la question de l'irréversible.
3. « Qu'est-ce qui marche bien et ne doit pas bouger ? » Elle alimente la section « À préserver », que le cinquième temps respecte.

## Temps 1 : l'inventaire

Lis ce qui existe dans le réel, zone par zone. Chaque ligne de l'inventaire cite sa source : la commande lancée ou le fichier lu. Un document qui décrit le projet ne vaut inventaire que si le réel le confirme. Les secrets : relève les noms des variables, jamais leurs valeurs. Ne lis jamais la valeur d'un secret, pas même pour en tester la longueur ou la présence par un script : un constat sur un secret se prouve par son nom et l'endroit où il est lu, ou se range dans « À vérifier ».

| Zone | À relever | Où le lire |
|---|---|---|
| Code et structure | Langages, dossiers, points d'entrée, dépendances, scripts. | Arborescence, manifestes de dépendances, scripts du projet. |
| Données | Où elles vivent, leur forme, qui y accède, lesquelles sont sensibles. | Schémas, fichiers de configuration, sauvegardes. |
| Documents | Ce qui est écrit (README, notes, wiki, tickets, audits), à quelle date, ce qui est périmé, et quel document du squelette chacun tient déjà. | Les fichiers et leur date de dernière modification. |
| Outils et exploitation | CI, hébergement, déploiement, secrets, sauvegardes. | Fichiers de CI, scripts de déploiement, réglages de l'hébergeur. |
| Historique | Activité, auteurs, derniers changements, branches, travail non commité. | `git log`, `GIT_OPTIONAL_LOCKS=0 git status --short`, `git branch`. |
| Personnes | Qui décide, qui exploite, qui connaît quoi. | L'utilisateur. |

Hors logiciel, lis « code et structure » comme l'organisation du travail et « données » comme les pièces, chiffres et contacts.

Outil : CodeGraph et floorplan, s'ils sont présents, cartographient le code plus vite que la lecture à la main ; sinon propose-les, et n'installe rien avant l'accord de l'utilisateur. Confirme dans le code avant de t'appuyer sur une carte : elle peut retarder sur les derniers changements.

Présente l'inventaire à l'utilisateur sous forme de liste, sources comprises, et demande-lui : « Manque-t-il quelque chose ? » Il entre dans l'audit au début du temps 2.

**Fin du temps** : chaque zone a au moins une ligne sourcée, ou la mention « absent » avec la commande qui l'a constaté ; l'utilisateur a répondu à « Manque-t-il quelque chose ? ».

## Temps 2 : l'audit

1. **Prépare la branche et l'audit.** Applique la règle de départ : crée la branche, puis `docs/audits/AAAA-MM-JJ-audit.md` (la date du jour) d'après [audit.md](../modeles/audit.md). Un audit déjà présent reste intact : le nouveau en est un état daté, et le modèle dit comment reprendre ses constats. Note les trois réponses dans la section « Périmètre » et l'inventaire dans la section « Inventaire ».
2. **Examine chaque zone** de l'inventaire. Une zone sans constat reçoit « examinée, rien à signaler » et ce qui a été regardé.
3. **Écris chaque constat** avec : son numéro, formé de la lettre de gravité et d'un numéro selon le modèle ; son titre ; sa **preuve** ; son exposition ; son effet ; la correction suggérée. La preuve est ce qu'une autre personne peut relancer ou rouvrir : commande et sortie, fichier et ligne, requête et résultat, capture. Un fichier et sa ligne prouvent un constat qui porte sur ce document lui-même (une décision écrite, un texte qui contredit un autre, un état que le document consigne comme décision) ; dis alors que la preuve est documentaire et ce qui la relancerait. Ailleurs, sans preuve relançable, c'est un soupçon.
4. **Classe par gravité** selon le modèle. La plus haute est ce que l'utilisateur a nommé désastre ; les autres descendent selon l'effet.
5. **Mets à part ce qui n'a pas de preuve** : un soupçon va dans « À vérifier », hors des constats.
6. **Remplis « À préserver »** avec ce que la question 3 et l'inventaire ont montré de solide.
7. **Relance la preuve** de chaque constat de gravité maximale avant de le présenter.

**Fin du temps** : toutes les zones sont couvertes ; chaque constat porte sa preuve ; l'utilisateur a lu l'audit, et chaque constat qu'il conteste est confirmé par une preuve ou retiré ; l'audit est commité sur la branche.

## Temps 3 : les règles critiques

Ouvre [principes.md](../principes.md) : c'est ici, avant les règles critiques, qu'un projet existant reçoit les défauts de méthode, selon la règle de [principes.md](../principes.md) pour un projet existant.

Un constat qui peut se reproduire (erreur de méthode, famille de bugs, oubli récurrent) donne une règle ; un accident isolé reçoit sa correction, sans règle. Écris les règles d'après [regles-critiques.md](../modeles/regles-critiques.md), dans `docs/conventions/regles-critiques.md` ou, s'il existe, dans le fichier de règles du projet, à la suite des siennes, dans sa forme, mais avec l'origine et la vérification de chaque règle ajoutée (une règle ancienne sans origine devient un constat de gravité D, pas une réécriture) ; sans aucune règle, ne crée pas le fichier : il naît avec la première. Chaque règle énonce ce qu'il faut faire, cite le numéro du constat dont elle vient et nomme la vérification qui l'attrape.

**Fin du temps** : chaque constat de gravité maximale a sa règle, ou une ligne « pas de règle : <raison> » sous le constat ; chaque règle cite un numéro de constat ; l'utilisateur a validé les règles ajoutées ; le fichier, s'il a changé, est commité sur la branche.

## Temps 4 : la feuille de route de remédiation

1. **Groupe les constats en phases** : une phase corrige des constats qui se tiennent (même cause, même zone, dépendance).
2. **Ordonne par gravité décroissante**, en respectant les dépendances. Les phases qui corrigent la gravité maximale, et celles dont elles dépendent, sont **bloquantes**.
3. **Donne à chaque phase** les numéros de constats qu'elle couvre et sa condition de sortie : la preuve de chacun, relancée, montre le constat corrigé.
4. **Pose le blocage** : une ligne « Nouveau travail » suit la dernière phase bloquante. Tant que cette phase n'est pas close, aucun ajout nouveau n'entre, dans la portée que la colonne « Bloquante » du modèle d'[audit](../modeles/audit.md) fixe pour la gravité A : si tous les constats de gravité maximale sont latents, la ligne nomme seulement ce qui est bloqué. Un ajout nouveau est un travail absent de la feuille de route validée (fonction, chantier, collecte, engagement…) ; une tâche d'une phase de la feuille de route n'en est jamais un, y compris une phase antérieure à la remédiation qui corrige un constat. Sans constat de gravité maximale, il n'y a pas de phase bloquante : ne pose pas cette ligne. L'utilisateur peut lever ce blocage ; il le fait explicitement, pour un travail précis, et tu le consignes dans le journal.

Écris `docs/feuille-de-route.md` d'après [feuille-de-route.md](../modeles/feuille-de-route.md). Si le projet a déjà une feuille de route, rattache-lui ces phases sous les titres « Remédiation 1 » à « Remédiation n », écrits en toutes lettres et jamais abrégés, sans renuméroter les siennes.

**Fin du temps** : chaque constat est dans une phase ou marqué « accepté » par l'utilisateur avec sa raison ; chaque phase a sa condition de sortie ; l'utilisateur a validé l'audit et la feuille de route, et la feuille de route est commitée sur la branche. C'est le livrable de l'étape 1.

## Temps 5 : le squelette, sans rien casser

C'est l'étape 2 (Cadrer) d'un projet existant. Garde son hébergement. S'il n'a aucun dépôt versionné, présente les options de la section « Hébergement » de [nouveau-projet.md](nouveau-projet.md) et laisse choisir.

1. **Prépare la liste exacte et fais-la valider.** Détermine la nature du projet et ouvre sa fiche dans `natures/` (SKILL.md désigne laquelle à l'étape 1) : elle dit quels documents s'appliquent et le vocabulaire à employer. La liste a trois rubriques :
   - les documents à ajouter (chemin, modèle, rôle), seulement ceux que la colonne « Créé » du tableau « Squelette » de [nouveau-projet.md](nouveau-projet.md) prévoit au cadrage et qui n'existent pas déjà sous un autre nom, plus `docs/contexte/` s'il manque, sans dossier vide ;
   - les compléments à des documents existants (fichier, passage ajouté, constat visé) ;
   - les déplacements (origine → destination), avec la commande de vérification qui servira de référence.

   L'utilisateur peut retirer des lignes ; la liste qu'il valide est la seule que tu exécutes, et tout ajout qui n'y figure pas demande une nouvelle validation. Un déplacement refusé ne se repropose pas : note-le dans la section « À préserver » de l'audit, avec sa raison.
2. **Fixe la référence**, seulement si la liste validée contient des déplacements. Les fichiers que les déplacements touchent doivent être sans modification en cours ; le reste du travail de l'utilisateur ne bouge pas. Lance la vérification propre du projet (tests, build) avec l'accord de l'utilisateur et garde sa sortie comme **référence**. S'il refuse, ou si le projet n'en a pas, prends pour référence la liste de ses fichiers hors documents (`git ls-files`).
3. **Ajoute d'abord.** Sans rien déplacer, crée les documents et les compléments de la liste, dans la langue du projet. Ceux des temps 2 à 4 existent déjà.
   - `docs/contexte/projet.md` : dans ce parcours, la fiche « contexte » est le dernier ajout. Pose d'abord les questions de Comprendre de [nouveau-projet.md](nouveau-projet.md) dont la réponse manque encore aux documents, à l'inventaire et aux trois réponses (portée, critère de réussite, anti-objectifs, contraintes), une par message, effet annoncé. La réponse au désastre compte déjà comme anti-objectif. Les questions de la fiche de nature se traitent de même : pour chacune, cherche la réponse dans les documents, l'inventaire et les réponses déjà données, présente celles que tu trouves avec leur source en un seul message de confirmation, et pose seulement celles qui restent sans réponse, dans le plafond de la règle de proportion. Rédige le fichier avec les rubriques de « Le contexte » de [nouveau-projet.md](nouveau-projet.md) ; ce qui reste sans réponse se note *inconnu*.
   - `AGENTS.md` désigne un document existant là où il est, sans le recréer, et dit que le projet est en remédiation, jusqu'à quelle phase le nouveau travail attend, et où lire l'audit.
   - Commite par groupe cohérent d'ajouts.
4. **Déplace ensuite, un document à la fois** (avec git). Un déplacement range un document existant à sa place du squelette. Chacun a son propre commit : `git mv` pour garder l'historique, liens vers l'ancien emplacement corrigés dans le même commit, message qui nomme l'origine et la destination, vérification relancée avec une sortie égale à la référence. Déplace seulement ce que la liste validée prévoit. Un déplacement raté se défait par `git revert` de son seul commit.
5. **Limite le squelette aux documents.** Une suppression, un écrasement ou un renommage de code ou de données est une opération irréversible : elle passe par la feuille de route et attend un accord pour cette opération précise.

**Fin de l'étape 2** : chaque ajout, complément et déplacement figurait dans la liste validée avant d'agir ; aucun document existant n'a été récrit, hors les lignes fausses corrigées selon la règle de départ ; avec des déplacements, la vérification redonne la référence et chaque déplacement est un commit seul (`git log` le montre) ; `AGENTS.md` mène à chaque document, ajouté ou déjà en place ; les liens relatifs des documents ajoutés ou touchés mènent à des fichiers existants (vérifiés un à un) ; aucun commentaire « Consigne, à retirer » des modèles ne reste dans les documents ajoutés ; l'utilisateur a validé le résultat, et la pull request (ou la fusion locale) de `remise-en-ordre` lui est proposée.

## Étapes 3 à 7

Elles partent de la branche principale, une fois `remise-en-ordre` fusionnée, et se déroulent phase par phase de la feuille de route : chaque phase est un travail ordinaire, avec son plan validé, sa construction et son contrôle, comme le décrit [SKILL.md](../SKILL.md). Ouvre [apprendre.md](../apprendre.md) à l'étape 7.
