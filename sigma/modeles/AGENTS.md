Rôle : point d'entrée des agents, qui dit quoi lire avant d'agir.

# AGENTS.md : {nom du projet}

{Le projet en une phrase.} Responsable : {nom}. Qui décide de quoi : {nom, ou règle par seuil ou par vote, d'après les réponses sur le décideur}. Les documents et les commits se rédigent en {langue} ; {langue publique si elle diffère : README, messages, interface, paquet publié}.

<!-- Consigne, à retirer : remplace chaque emplacement entre accolades et retire les lignes qui ne s'appliquent pas. Les chemins ci-dessous sont les noms de référence : écris les noms réels du projet, dans sa langue, chacun en lien quand le document existe ; un document qui naîtra plus tard reste en texte, sans lien, avec le moment de le lire. Un document qui existe déjà ailleurs est cité à son emplacement réel. Un emplacement qui contient des alternatives ou d'autres emplacements se remplace en entier par ce qu'on choisit. -->

## Avant toute modification

1. Lire les règles critiques (`docs/conventions/regles-critiques.md`, dès qu'il existe) : chaque règle vient d'une erreur réelle ou d'un constat d'audit.
2. Identifier son rôle (Architecte, Constructeur ou Contrôleur{, en mots simples : celui qui prépare, celui qui fait, celui qui vérifie}) et ses outils : `docs/conventions/roles-et-outils.md`. Aucun travail sans un plan validé selon la règle de décision ci-dessus.
3. Situer la tâche dans `docs/feuille-de-route.md`, si le travail compte plusieurs phases. {Projet en remédiation seulement : « Le projet est en remédiation (audit : {chemin de l'audit}) : tout nouveau travail attend la clôture de la phase {numéro}. »}
4. Lire le document de la zone touchée :

| Zone | Document |
|---|---|
| Le projet, son vocabulaire | `docs/contexte/projet.md`, `docs/contexte/glossaire.md` |
| Rôles, outils, niveaux de modèle | `docs/conventions/roles-et-outils.md` |
| Règles nées d'erreurs réelles | `docs/conventions/regles-critiques.md`, dès qu'il existe |
| Engagements et budget | `docs/suivi/registre-engagements.md`, `docs/suivi/budget.md`, ou le tableur qui fait foi |
| Choix structurants | `docs/decisions/`, avant de remettre un choix en cause |
| Conception validée | `docs/conception/`, avant de construire |
| Plans | `docs/plans/`, avant d'exécuter une tâche |
| Phases et état | `docs/feuille-de-route.md` |
| Historique des sessions | `docs/historique/journal.md` |
| Audits | `docs/audits/` |
| {zone propre au projet : état du système, sources, guides…} | {document} |

## Commandes

{Une des trois formes : les commandes du projet, une par ligne avec ce qu'elle fait, dans un bloc de code ; « Aucune commande pour l'instant : le code naît avec la première tâche du plan, et ses commandes s'écrivent ici dès qu'elles ont été lancées » ; « Aucune commande : ce projet n'a pas de code à lancer. »}

## Façon de travailler

- **Vérifier dans le réel** : annoncer « fait » seulement avec la preuve ({commande lancée, fichier relu, capture, confirmation écrite : celle qui vaut ici}).
- **Versions** : {une des trois formes : dépôt distant : une branche courte par changement, une pull request vers {branche principale}, la CI quand elle a un sens ; dépôt local sans distant : une branche courte fusionnée après contrôle, ou un commit par tâche terminée, et une copie du dossier ailleurs {rythme} ; sans git : où est la copie et à quel rythme elle est refaite}.
- **Secrets** : {mots de passe, clés, jetons, codes d'accès} jamais dans le dépôt ni dans les documents ; ils restent dans {fichier d'environnement ignoré par git, ou coffre choisi} ; on manipule les noms, jamais les valeurs. {Ou : « Aucun secret prévu. »} Une coordonnée faite pour être publiée (celle qui figure sur une facture ou une invitation) n'est pas un secret ; une pièce qui contient des coordonnées privées se range masquée.
- **Irréversible** : {opérations propres au projet : suppression, renommage de données, envoi, paiement, publication, purge d'historique} attend l'accord explicite de {qui décide, selon la règle ci-dessus}, donné pour cette opération précise{ et inscrit au registre des engagements}.
- **Fin de session** : entrée datée dans `docs/historique/journal.md`, documents d'état touchés mis à jour. Un choix structurant devient un fichier dans `docs/decisions/`.
