# Nature : logiciel

Un projet qui produit un logiciel. Cette fiche s'ouvre à l'étape 1 (Comprendre) : ses questions s'ajoutent à celles du parcours, son squelette et ses outils servent à l'étape 2 (Cadrer).

Repère d'abord la forme dans le tableau ci-dessous. Elle est le plus souvent connue dès la première réponse de Comprendre, et plusieurs questions en dépendent.

## Les cinq formes

| Forme | Ce qui change |
|---|---|
| Service en ligne (SaaS) | Les données de plusieurs clients vivent dans un même système : la séparation entre clients et les droits se vérifient côté serveur ; le service tourne en continu (sauvegardes, supervision) ; tout changement de données en production prévoit son retour arrière. |
| Système (outil en ligne de commande, démon, pilote) | Il vit près de la machine : ressources, plateformes cibles et autorisations du système pèsent plus que l'interface ; un défaut peut toucher toute la machine ; l'installation et la mise à jour font partie du produit. |
| Bibliothèque | L'interface publique est le produit : chaque changement qui la casse est une décision écrite dans `docs/decisions/` ; ses utilisateurs sont inconnus et sur des versions variées, donc numéros de version, compatibilité et exemples d'usage priment. |
| Application mobile | Une boutique valide chaque version ; d'anciennes versions restent en circulation et doivent fonctionner ; le hors ligne, les permissions du système et les tailles d'écran se testent sur appareil. |
| Embarqué | Le matériel impose mémoire, énergie et temps de réponse ; les tests se font sur la cible, pas seulement sur la machine de développement ; une mise à jour sur le terrain peut être impossible ou rendre l'appareil inutilisable, donc le retour arrière se conçoit d'abord. |

## Questions de la nature

Range chaque réponse dans la rubrique de `docs/contexte/projet.md` qui lui correspond, sinon sous « contraintes ». Le parcours a déjà posé le décideur, les contraintes générales et l'irréversible : saute la question dont la réponse figure déjà au contexte.

| # | Question | Ce que la réponse change |
|---|---|---|
| L1 | Quels types d'utilisateurs ou d'appelants a-t-il, et que peut faire ou voir chacun ? | Les droits : où se vérifie chaque règle (la source de vérité, jamais l'écran seul) et quelles tâches passent au niveau de modèle le plus capable. |
| L2 | Si ça se trompe ou s'arrête, que casse-t-il, chez qui, et qui s'en aperçoit ? | La gravité maximale des défauts, la profondeur des tests et de la supervision, les premières règles critiques. |
| L3 | Où vivent les données, qui y accède, lesquelles sont sensibles (personnelles, financières, secrètes) ? | Le modèle de données, ce qui demande un accord explicite (migration, suppression), la place des secrets. |
| L4 | Sur quoi doit-il tourner : matériel, systèmes, versions, hors ligne, limites de mémoire ou de temps ? | Les techniques à trancher dans `docs/decisions/`, les cibles sur lesquelles se prouve « fait ». |
| L5 | Avec quoi doit-il s'accorder : systèmes externes, formats, normes, anciennes versions à ne pas casser ? | Les interfaces à figer d'abord, les décisions de compatibilité, la portée. |
| L6 | Qui le lance, le met à jour et le surveille, et comment revient-on en arrière ? | Les guides (lancer, publier), la CI, la vérification de référence du plan. |
| L7 | Qui le maintiendra après la première version, et à quel rythme évolue-t-il ? | La profondeur de `docs/architecture/` et `docs/modules/` : une page pour un outil jetable, un état du système tenu à jour pour un produit durable. |

**Petit projet.** L2 et L4 suffisent presque toujours (ce qui casse, où ça tourne) ; ajoute L1 si plusieurs types de personnes s'en servent, L3 si des données sensibles y circulent.

## Squelette

Tous les documents du tableau « Squelette » de [nouveau-projet.md](../parcours/nouveau-projet.md) s'appliquent. Chacun naît à l'étape de sa colonne « Créé ». Dans un logiciel, la preuve d'une tâche est une commande lancée, un test, une requête ou une capture. Vocabulaire à employer :

| Document | Dans un logiciel |
|---|---|
| `docs/conventions/regles-critiques.md` | Une règle par bug réel : elle cite le bug, dit quoi faire, nomme le test qui l'attrape. |
| `docs/audits/` | Audits de code, de sécurité, de dépendances ; constats numérotés, chacun avec sa preuve. |
| `docs/guides/` | Contribuer, lancer en local, publier. |
| `docs/architecture/`, `docs/modules/` | L'état du système : composants, données, interfaces, droits ; un fichier par zone, cité dans le tableau « zone → document » d'`AGENTS.md`. |
| `docs/sources/` | Les sources des choix techniques : documentation officielle, comparaisons, essais. |

Les autres documents (`AGENTS.md`, `CLAUDE.md`, `docs/contexte/`, `roles-et-outils.md`, `docs/decisions/`, `docs/conception/`, `docs/plans/`, `docs/feuille-de-route.md`, `docs/historique/journal.md`) s'appliquent tels quels.

## Outils utiles

Méthode d'abord, outil ensuite ; chaque outil sert s'il est présent et se propose sinon. Le détail et les niveaux de modèle sont dans [outils.md](../outils.md).

| Besoin | Méthode | Outil qui l'accélère |
|---|---|---|
| Comprendre un code existant | Lire l'arborescence, les points d'entrée et les manifestes de dépendances, puis suivre un cas d'usage de bout en bout. | CodeGraph, floorplan. |
| Prouver « fait » | Relancer la suite de tests du projet, la commande ou la requête qui montre le résultat. | Le skill de vérification avant conclusion. |
| Écrire un correctif | Écrire le test qui échoue, puis le correctif qui le fait passer. | Le skill de développement piloté par les tests. |
| Choisir une dépendance ou une technique | Lire sa documentation officielle, sa date de dernière version, son état de maintenance ; ranger la source dans `docs/sources/`. | `research`. |
| Relire et publier | Une branche courte par changement, une pull request, la CI quand elle a un sens. | `gh`, les skills de revue de code. |

## Pièges à proposer comme anti-objectifs

Propose chaque piège sous la forme « Ce serait un échec si … même si tout fonctionne ». Adapte-le au projet, garde ceux que l'utilisateur confirme, écarte les autres.

| Piège | Ce serait un échec si … | Ce qui l'attrape |
|---|---|---|
| Pile par habitude | la pile est choisie avant que les contraintes de L4 soient connues. | Une décision dans `docs/decisions/` qui cite chaque contrainte. |
| Droits en façade | les droits ne sont contrôlés que dans l'interface ou chez l'appelant, pas là où les données sont servies. | Un test qui appelle le service directement, sans passer par l'écran, avec une personne sans droit. |
| Migration sans retour | un changement de données en production n'a ni copie préalable ni retour arrière. | Une répétition sur une copie, suivie d'une restauration essayée. |
| Mauvaise cible | les tests passent sur la machine du développeur alors que la cible réelle (appareil, version, charge) n'a jamais été essayée. | « Fait » prouvé sur la cible de L4. |
| Secret au dépôt | une clé, un mot de passe ou un jeton est commité. | Un fichier d'environnement ignoré par git, et une recherche de secrets avant chaque commit. |
| Valeur en dur | ce que l'utilisateur doit pouvoir changer (libellés, seuils, noms de rôles) est écrit dans le code. | La liste des valeurs configurables, relue contre le code. |
