# Principes transférables

Sept défauts, nés d'erreurs ou de détours typiques, qui valent le plus souvent quelle que soit la nature du projet. Ce sont des **défauts à confirmer**, pas des lois : à l'étape 2 (Cadrer), avant de rédiger `AGENTS.md` et les règles critiques, propose-les à l'utilisateur, un par un et en une phrase. Il confirme, adapte (la forme change avec la nature) ou écarte. Seul ce qu'il confirme entre dans les documents du projet. Dans un petit projet, ne propose que ceux dont le cas se présente déjà, sous la forme que fixe la règle de proportion de SKILL.md. Dans un projet existant, ouvre cette fiche au temps 3 du parcours, avant les règles critiques : cherche d'abord où le projet applique déjà chaque principe (document, règle, outil), donne ces emplacements en une ligne, et ne propose que ceux qui manquent.

## 1. Vérifier dans le réel

- **Défaut à confirmer** : on n'annonce « fait » qu'avec une preuve tirée du réel (une commande lancée, une requête, une capture, un fichier relu), jamais avec la mémoire ou l'intention.
- **Origine** : un nom supposé que personne n'avait vérifié a fait échouer un travail annoncé comme terminé.
- **Dans le projet** : la vérification de chaque tâche du plan, et la règle fixe de [SKILL.md](SKILL.md), une preuve avant d'annoncer « fait », que le `roles-et-outils.md` du projet reprend.

## 2. Une règle critique naît d'une erreur réelle

- **Défaut à confirmer** : une règle à vérifier avant chaque modification cite l'erreur qui l'a fait naître (dans le projet, ou rapportée par l'utilisateur) ou le constat d'audit prouvé, et la vérification qui l'attrape ; sans origine citée, elle n'a pas sa place, et une précaution va dans la conception et les vérifications du plan.
- **Origine** : une même erreur est revenue parce que personne ne l'avait écrite avec de quoi la reconnaître.
- **Dans le projet** : [regles-critiques.md](modeles/regles-critiques.md), créé à la première règle, jamais vide.

## 3. Rien en dur que l'utilisateur doit pouvoir configurer, mais un modèle proposé

- **Défaut à confirmer** : ce que l'utilisateur voudra peut-être changer (libellés, seuils, noms, organisation) reste une donnée qu'il règle, jamais une valeur écrite dans le travail ; on lui propose un modèle de départ, qu'il adapte.
- **Origine** : une valeur figée dans le travail lui-même a dû être refaite partout le jour où l'utilisateur a voulu fonctionner autrement.
- **Dans le projet** : la liste des valeurs configurables, relue contre le travail fini ; le modèle de départ est écrit comme tel, jamais comme une obligation.

## 4. La source de vérité contrôle

- **Défaut à confirmer** : chaque règle se vérifie à la source de vérité, c'est-à-dire là où la chose se décide ou se garde, jamais seulement là où on la regarde : l'écran ou le document qui la montre n'en est que le reflet. Dans un service en ligne : le serveur pour les droits, la base pour les invariants. Dans un outil système : l'état réel du fichier ou de la ressource, relu juste avant d'agir. Ailleurs : la liste des invités contrôlée à la porte, et pas seulement annoncée dans l'invitation.
- **Origine** : une restriction posée seulement en façade a été contournée par quiconque s'adressait directement à ce qui détenait la chose.
- **Dans le projet** : une vérification du plan qui la prouve depuis la source (par exemple un appel direct, sans passer par l'écran) ; elle devient une règle critique quand une erreur ou un constat d'audit l'a montrée.

## 5. Une décision structurante devient un fichier

- **Défaut à confirmer** : un choix qui engage la suite et coûterait cher à défaire s'écrit dans un fichier daté, validé par l'utilisateur avant l'exécution.
- **Origine** : un choix important, pris à l'oral, a été remis en cause plus tard parce que personne ne savait plus qui l'avait pris ni pourquoi.
- **Dans le projet** : un fichier de `docs/decisions/`, d'après [decision.md](modeles/decision.md).

## 6. Un journal daté en fin de session

- **Défaut à confirmer** : chaque session se termine par une entrée datée : ce qui a été fait, décidé, laissé de côté.
- **Origine** : une session suivante a recommencé un travail déjà fait, faute d'une trace de ce qui avait été décidé et abandonné.
- **Dans le projet** : `docs/historique/journal.md`, d'après [journal.md](modeles/journal.md).

## 7. Le plus petit changement complet

- **Défaut à confirmer** : chaque changement est le plus petit qui règle tout le problème : tout ce dont il dépend est atteint, rien qui n'a pas été demandé n'y entre.
- **Origine** : une correction a été gonflée de retouches que personne n'avait demandées, et la relecture n'a plus su dire ce qui avait changé ; une autre, trop étroite, a laissé de côté ce qui en dépendait.
- **Dans le projet** : chaque tâche du plan nomme ses fichiers ou livrables, et la relecture compare le résultat à cette liste.

## Ce qu'on ne recopie pas

Ces principes sont une méthode, pas une pile. Ne recopie jamais d'un projet à l'autre ses choix techniques : le langage, la base de données, l'hébergeur, les bibliothèques, la structure des données, le modèle de droits, le vocabulaire du métier. Chacun de ces choix appartient au projet qui l'a fait, selon ses contraintes ; le nouveau projet fait les siens, et les écrit dans `docs/decisions/`. De même, l'histoire d'un principe ne sort qu'en version générale, sans nom de projet, de personne ni de client, sans donnée : c'est ce qui permet à d'autres de la reconnaître sans y retrouver quelqu'un. Un huitième principe n'entre ici que par une leçon partagée puis retenue ([apprendre.md](apprendre.md)) ; une leçon qui remet l'un de ces sept en cause devient une proposition de modification, appliquée seulement sur accord.
