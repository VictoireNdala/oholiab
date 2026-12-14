# Nature : recherche

Un projet qui répond à une question par une enquête ou une expérience : une étude d'archives, une enquête de terrain, une mesure en laboratoire, une comparaison de marché. Cette fiche s'ouvre à l'étape 1 (Comprendre) : ses questions s'ajoutent à celles du parcours, son squelette et ses outils servent à l'étape 2 (Cadrer).

## Questions de la nature

Range chaque réponse dans la rubrique de `docs/contexte/projet.md` qui lui correspond, sinon sous « contraintes ». Le critère de réussite et les contraintes générales viennent du parcours quand il les a posés ; sinon, déduis-les ou pose-les. Saute la question dont la réponse figure déjà dans la conversation ou un document ; dans une reprise, le temps 5 de [projet-existant.md](../parcours/projet-existant.md) dit comment les traiter.

| # | Question | Ce que la réponse change |
|---|---|---|
| R1 | Quelle est ta question, en une phrase qui appelle une réponse et non un thème ? | La portée : tout se juge contre elle. Un thème se reformule en question avant de collecter, sinon la collecte ne finit pas. |
| R2 | Qu'est-ce qui réfuterait la réponse que tu attends (ou que tu redoutes) ? | La vérification du protocole. Une question qu'aucune observation ne peut réfuter se reformule avant de collecter. |
| R3 | Quelles sont les sources primaires (données brutes, textes d'origine, témoins, mesures), et peux-tu y accéder ? | Le plan de collecte et le contenu de `docs/sources/`. Une source inaccessible est remplacée par une source secondaire, marquée comme telle. |
| R4 | Que sait-on déjà : qui a traité cette question, avec quel résultat ? | Ce qu'on ne refait pas, les termes du domaine (sans profil du domaine, voir [domaine-inconnu.md](domaine-inconnu.md)), la recherche à lancer. |
| R5 | Comment analyseras-tu les résultats, et peux-tu le fixer avant de les voir ? | Le protocole écrit dans `docs/conception/` avant la collecte : il protège des conclusions choisies après coup. |
| R6 | Que doit pouvoir refaire une autre personne : données, étapes, versions des outils, part de hasard ? | Le guide « reproduire », ce que le carnet date et conserve. |
| R7 | Quelles limites éthiques et juridiques s'appliquent : personnes interrogées, données personnelles, droits sur les textes et les données, confidentialité ? | Les accords explicites à obtenir avant de collecter, le niveau de modèle des tâches concernées, ce qui ne se publie pas. |

**Petit projet.** R1, R2 et R3 suffisent presque toujours : elles empêchent de chercher sans fin, de confirmer sans réfuter et de citer sans source. Ajoute R7 dès que des personnes ou des données personnelles entrent dans la collecte.

## Squelette

Hébergement à recommander : un dépôt git, personnel ou local, qui date chaque état des données et de l'analyse. Les documents du tableau « Squelette » de [nouveau-projet.md](../parcours/nouveau-projet.md) s'appliquent, sauf `docs/architecture/` et `docs/modules/`, que cette nature ne crée pas. Chacun naît à l'étape de sa colonne « Créé ». En recherche, la preuve d'une tâche est un résultat refait par un second passage, ou une citation relue dans la source. Vocabulaire à employer :

| Document | En recherche |
|---|---|
| `docs/conventions/regles-critiques.md` | Les erreurs de méthode : une règle par erreur réelle (biais, source mal citée, analyse refaite après coup), avec le contrôle qui l'attrape. |
| `docs/conception/` | Des protocoles : question, sources, méthode d'analyse, critère de réfutation, écrits avant la collecte. |
| `docs/plans/` | Des plans d'expérience (plans d'enquête pour une recherche sur documents) : chaque étape de collecte ou d'analyse porte son résultat attendu, écrit avant le travail. |
| `docs/historique/journal.md` | Le carnet de laboratoire (carnet de recherche hors expérience) : ce qui a été fait et observé, échecs compris, daté. |
| `docs/audits/` | Des revues : relecture critique des sources et de la méthode, par un agent neuf ou une personne extérieure. |
| `docs/guides/` | Comment reproduire, de bout en bout, à partir des données brutes ; écrit à la dernière tâche de collecte, puis suivi pour le second passage. |
| `docs/sources/` | Le document central : chaque source, ce qu'elle établit, son niveau (primaire ou secondaire), sa date de consultation, sa lecture (« lue en entier » ou « extrait »). |

Les autres documents (`AGENTS.md`, `CLAUDE.md`, `docs/contexte/`, `roles-et-outils.md`, `docs/decisions/`, `docs/feuille-de-route.md`) s'appliquent tels quels.

## Outils utiles

Méthode d'abord, outil ensuite ; chaque outil sert s'il est présent et se propose sinon. Le détail et les niveaux de modèle sont dans [outils.md](../outils.md).

| Besoin | Méthode | Outil qui l'accélère |
|---|---|---|
| Trouver et garder les sources | Chercher la source primaire (donnée brute, texte d'origine, article d'origine) avant tout commentaire ; un fichier par recherche dans `docs/sources/`, chaque affirmation avec sa source. | `research` ; `deep-research` pour un panorama. |
| Analyser | Écrire l'analyse comme un script ou un tableau que l'on relance, en gardant les données brutes intactes. | Un skill d'analyse de données. |
| Reproduire | Un carnet daté, les versions notées, une seule commande ou liste d'étapes de bout en bout ; git garde l'historique. | git. |
| Faire relire | Soumettre protocole et conclusions à un agent neuf, avec les sources comme seule base. | Les skills de revue et de grilling. |

## Pièges à proposer comme anti-objectifs

Propose chaque piège sous la forme « Ce serait un échec si … même si tout fonctionne ». Adapte-le au projet, garde ceux que l'utilisateur confirme, écarte les autres.

| Piège | Ce serait un échec si … | Ce qui l'attrape |
|---|---|---|
| Question trop large | la question reste un thème et la collecte ne s'arrête jamais. | La question en une phrase, relue à la fin de chaque tâche. |
| Conclusion d'abord | la réponse attendue guide la collecte et seul ce qui la confirme est gardé. | Le critère de réfutation (R2) écrit avant la collecte ; les résultats défavorables consignés dans le carnet. |
| Source de seconde main | un fait repose sur un résumé, une citation de citation ou un texte généré non vérifié. | Chaque affirmation de `docs/sources/` a sa source primaire relue, ou porte la mention « secondaire ». |
| Analyse refaite jusqu'au résultat | la méthode change jusqu'à ce qu'un résultat apparaisse. | La méthode fixée dans le protocole ; tout changement consigné avec sa raison. |
| Résultat non reproductible | l'auteur lui-même ne peut pas refaire le résultat six mois plus tard. | Un second passage depuis les données brutes, en suivant le guide. |
| Conclusion plus forte que les données | « on ne sait pas » ou « non » est écrit « oui, probablement », ou la conclusion dépasse ce que les données permettent. | Relecture de chaque conclusion par un agent neuf, face à la preuve. |
