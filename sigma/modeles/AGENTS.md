Rôle : point d'entrée des agents, qui dit quoi lire avant d'agir.

# AGENTS.md : {nom du projet}

{Le projet en une phrase.} Responsable et seul décideur : {nom}. Tout se rédige en {langue} : {documents, commits, interface, selon le projet}.

<!-- Consigne, à retirer : remplace chaque emplacement entre accolades et retire les lignes qui ne s'appliquent pas. Un document créé reçoit un lien ; un document qui naîtra plus tard reste en texte, sans lien, avec le moment de le lire. Un document qui existe déjà ailleurs est cité à son emplacement réel. Un emplacement qui contient des alternatives ou d'autres emplacements se remplace en entier par ce qu'on choisit. -->

## Avant toute modification

1. Lire les règles critiques (`docs/conventions/regles-critiques.md`, dès qu'il existe) : chaque règle vient d'une erreur réelle.
2. Identifier son rôle (Architecte, Constructeur ou Contrôleur) et ses outils : `docs/conventions/roles-et-outils.md`. Aucun travail sans un plan validé par {nom}.
3. Situer la tâche dans `docs/feuille-de-route.md`, si le travail compte plusieurs phases. {Projet en remédiation seulement : « Le projet est en remédiation (audit : {chemin de l'audit}) : tout nouveau travail attend la clôture de la phase {numéro}. »}
4. Lire le document de la zone touchée :

| Zone | Document |
|---|---|
| Le projet, son vocabulaire | `docs/contexte/projet.md`, `docs/contexte/glossaire.md` |
| Rôles, outils, niveaux de modèle | `docs/conventions/roles-et-outils.md` |
| Règles nées d'erreurs réelles | `docs/conventions/regles-critiques.md`, dès qu'il existe |
| Choix structurants | `docs/decisions/`, avant de remettre un choix en cause |
| Conception validée | `docs/conception/`, avant de construire |
| Plans | `docs/plans/`, avant d'exécuter une tâche |
| Phases et état | `docs/feuille-de-route.md` |
| Historique des sessions | `docs/historique/journal.md` |
| Audits | `docs/audits/` |
| {zone propre au projet : état du système, sources, guides…} | {document} |

## Commandes

{Les commandes du projet, une par ligne avec ce qu'elle fait, dans un bloc de code. Si rien ne se lance, écris : « Aucune commande : ce projet n'a pas de code à lancer. »}

## Façon de travailler

- **Vérifier dans le réel** : annoncer « fait » seulement avec la preuve ({commande lancée, fichier relu, capture, confirmation écrite : celle qui vaut ici}).
- **Versions** : {avec git : une branche courte par changement, une pull request vers {branche principale}, la CI quand elle a un sens ; sans git : où est la copie et à quel rythme elle est refaite}.
- **Secrets** : jamais dans le dépôt ni dans les documents (mots de passe, clés, jetons, coordonnées bancaires). Ils restent dans {fichier d'environnement ignoré par git, ou coffre choisi} ; on manipule les noms, jamais les valeurs.
- **Irréversible** : {opérations propres au projet : suppression, renommage de données, envoi, paiement, publication, purge d'historique} attend l'accord explicite de {nom}, donné pour cette opération précise.
- **Fin de session** : entrée datée dans `docs/historique/journal.md`, documents d'état touchés mis à jour. Un choix structurant devient un fichier dans `docs/decisions/`.
