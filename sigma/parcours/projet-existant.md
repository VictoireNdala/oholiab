# Parcours : projet existant

Cette fiche remplace l'étape 1 (Comprendre) d'un projet qui existe déjà, puis règle l'étape 2 (Cadrer). [SKILL.md](../SKILL.md) porte les règles fixes et la règle de proportion ; elles s'appliquent ici sans être répétées. Pour un projet qui part de zéro, ouvre plutôt [nouveau-projet.md](nouveau-projet.md).

**Livrable de l'étape 1** : l'audit daté et la feuille de route de remédiation, validés par l'utilisateur. Il se construit en cinq temps, dans cet ordre. Chaque temps finit sur une **fin du temps** à vérifier avant de passer au suivant.

## Règle de départ : lecture seule

Jusqu'au cinquième temps, le projet est en lecture seule : tu lis, tu listes, tu lances ce qui n'écrit rien (état git, listes de fichiers, versions). Une commande qui peut écrire (tests contre une base, build, migration, script de déploiement) demande l'accord de l'utilisateur pour cette commande précise. Tes documents s'ajoutent dans `docs/` ; si `docs/` existe déjà avec une autre organisation, demande où ranger au lieu de la modifier.

## Avant l'inventaire : trois questions

Pose-les une par message, en disant ce que la réponse changerait. Crée ensuite `docs/audits/AAAA-MM-JJ-audit.md` (la date du jour) d'après [audit.md](../modeles/audit.md) et note les trois réponses dans ses premières sections.

1. « Que fait ce projet, et pour qui ? » Elle borne le périmètre de l'audit.
2. « Qu'est-ce qui serait un désastre : données perdues ou exposées, argent, personnes, arrêt du service ? » Elle fixe la gravité maximale ; sans elle, le classement des constats est arbitraire.
3. « Qu'est-ce qui marche bien et ne doit pas bouger ? » Elle alimente la section « À préserver », que le cinquième temps respecte.

## Temps 1 : l'inventaire

Lis ce qui existe dans le réel, zone par zone. Chaque ligne de l'inventaire cite sa source : la commande lancée ou le fichier lu. Un document qui décrit le projet ne vaut inventaire que si le réel le confirme. Les secrets : relève les noms des variables, jamais leurs valeurs.

| Zone | À relever | Où le lire |
|---|---|---|
| Code et structure | Langages, dossiers, points d'entrée, dépendances, scripts. | Arborescence, manifestes de dépendances, scripts du projet. |
| Données | Où elles vivent, leur forme, qui y accède, lesquelles sont sensibles. | Schémas, fichiers de configuration, sauvegardes. |
| Documents | Ce qui est écrit (README, notes, wiki, tickets), à quelle date, ce qui est périmé. | Les fichiers et leur date de dernière modification. |
| Outils et exploitation | CI, hébergement, déploiement, secrets, sauvegardes. | Fichiers de CI, scripts de déploiement, réglages de l'hébergeur. |
| Historique | Activité, auteurs, derniers changements, branches, travail non commité. | `git log`, `git status`, `git branch`. |
| Personnes | Qui décide, qui exploite, qui connaît quoi. | L'utilisateur. |

Hors logiciel, lis « code et structure » comme l'organisation du travail et « données » comme les pièces, chiffres et contacts.

Outil : CodeGraph et floorplan, s'ils sont présents, cartographient le code plus vite que la lecture à la main ; sinon propose-les, et n'installe rien avant l'accord de l'utilisateur. Confirme dans le code avant de t'appuyer sur une carte : elle peut retarder sur les derniers changements.

Écris l'inventaire dans l'audit, en section « Inventaire ».

**Fin du temps** : chaque zone a au moins une ligne sourcée, ou la mention « absent » avec la commande qui l'a constaté ; l'utilisateur a répondu à « Manque-t-il quelque chose ? ».

## Temps 2 : l'audit

1. **Examine chaque zone** de l'inventaire. Une zone sans constat reçoit « examinée, rien à signaler » et ce qui a été regardé.
2. **Écris chaque constat** avec : son numéro, formé de la lettre de gravité et d'un numéro selon [audit.md](../modeles/audit.md) ; son titre ; sa **preuve** ; son effet ; la correction suggérée. La preuve est ce qu'une autre personne peut relancer ou rouvrir : commande et sortie, fichier et ligne, requête et résultat, capture.
3. **Classe par gravité.** La plus haute est ce que l'utilisateur a nommé désastre ; les autres descendent selon l'effet.
4. **Mets à part ce qui n'a pas de preuve** : un soupçon va dans « À vérifier », hors des constats.
5. **Remplis « À préserver »** avec ce que la question 3 et l'inventaire ont montré de solide.
6. **Relance la preuve** de chaque constat de gravité maximale avant de le présenter.

**Fin du temps** : toutes les zones sont couvertes ; chaque constat porte sa preuve ; l'utilisateur a lu l'audit, et chaque constat qu'il conteste est confirmé par une preuve ou retiré.

## Temps 3 : les règles critiques

Un constat qui peut se reproduire (erreur de méthode, famille de bugs, oubli récurrent) donne une règle ; un accident isolé reçoit sa correction, sans règle. Écris `docs/conventions/regles-critiques.md` d'après [regles-critiques.md](../modeles/regles-critiques.md). Chaque règle énonce ce qu'il faut faire, cite le numéro du constat dont elle vient et nomme la vérification qui l'attrape.

**Fin du temps** : chaque constat de gravité maximale a sa règle, ou une ligne « pas de règle : <raison> » sous le constat ; chaque règle cite un numéro de constat.

## Temps 4 : la feuille de route de remédiation

1. **Groupe les constats en phases** : une phase corrige des constats qui se tiennent (même cause, même zone, dépendance).
2. **Ordonne par gravité décroissante**, en respectant les dépendances. Les phases qui corrigent la gravité maximale, et celles dont elles dépendent, sont **bloquantes**.
3. **Donne à chaque phase** les numéros de constats qu'elle couvre et sa condition de sortie : la preuve de chacun, relancée, montre le constat corrigé.
4. **Pose le blocage** : une ligne « Nouveau travail » suit la dernière phase bloquante. Tant que cette phase n'est pas close, aucun module ni aucune fonction nouvelle n'entre. L'utilisateur peut lever ce blocage ; il le fait explicitement, pour un travail précis, et tu le consignes dans le journal.

Écris `docs/feuille-de-route.md` d'après [feuille-de-route.md](../modeles/feuille-de-route.md).

**Fin du temps** : chaque constat est dans une phase ou marqué « accepté » par l'utilisateur avec sa raison ; chaque phase a sa condition de sortie ; l'utilisateur a validé l'audit et la feuille de route. C'est le livrable de l'étape 1.

## Temps 5 : le squelette, sans rien casser

C'est l'étape 2 (Cadrer) d'un projet existant. Garde son hébergement. S'il n'a aucun dépôt versionné, présente les options de la section « Hébergement » de [nouveau-projet.md](nouveau-projet.md) et laisse choisir.

1. **Fixe le point de départ.** Relève le commit de départ ; `git status` doit être propre, sinon demande à l'utilisateur de commiter ou de mettre son travail en cours de côté. Sans git, fais une copie datée du dossier, hors du dossier. Crée une branche courte pour le squelette. Lance la vérification propre du projet (tests, build) avec l'accord de l'utilisateur et garde sa sortie comme **référence**. Un projet sans vérification prend pour référence la liste de ses fichiers hors documents (`git ls-files`).
2. **Ajoute d'abord.** Sans rien déplacer, crée les documents du tableau « Squelette » de [nouveau-projet.md](nouveau-projet.md) qui manquent, dans la langue de l'utilisateur. Ceux des temps 2 à 4 existent déjà. `docs/contexte/` se rédige d'après l'inventaire et les trois réponses. `AGENTS.md` désigne un document existant là où il est, sans le recréer, et dit que le projet est en remédiation, jusqu'à quelle phase le nouveau travail attend, et où lire l'audit. Commite par groupe cohérent d'ajouts.
3. **Déplace ensuite, un document à la fois.** Un déplacement range un document existant à sa place du squelette. Chacun a son propre commit : `git mv` pour garder l'historique, liens vers l'ancien emplacement corrigés dans le même commit, message qui nomme l'origine et la destination, vérification du projet relancée avec une sortie égale à la référence. Déplace seulement ce que l'utilisateur a accepté de déplacer. Un déplacement raté se défait par `git revert` de son seul commit.
4. **Limite le squelette aux documents.** Une suppression, un écrasement ou un renommage de code ou de données est une opération irréversible : elle passe par la feuille de route et attend un accord pour cette opération précise.

**Fin de l'étape 2** : `git status` est propre ; la vérification du projet donne la référence ; `AGENTS.md` mène à chaque document, ajouté ou déjà en place ; chaque déplacement est un commit seul (`git log` le montre) ; les liens relatifs des documents mènent à des fichiers existants ; l'utilisateur a validé le résultat.

## Étapes 3 à 7

Elles se déroulent ensuite phase par phase de la feuille de route : chaque phase est un travail ordinaire, avec son plan validé, sa construction et son contrôle, comme le décrit [SKILL.md](../SKILL.md). Ouvre [apprendre.md](../apprendre.md) à l'étape 7.
