# Outils et modèles par niveau

Cette fiche s'ouvre à l'étape 2 (Cadrer), quand tu inventories les outils de la session, et à l'étape 5 (Construire), quand tu répartis les tâches entre agents et niveaux de modèle. Elle dit quel outil sert quel besoin, quel niveau de modèle convient à quelle tâche, et comment chercher.

**Méthode d'abord, outil ensuite.** Oholiab fonctionne sans aucun skill tiers : chaque besoin se couvre « à la main » par une méthode, et l'outil ne fait que l'accélérer. Un outil présent sert ; un outil absent mais utile se propose avec son bénéfice ; rien ne s'installe sans l'accord de l'utilisateur.

## Faire l'inventaire

1. **Liste** ce dont la session dispose : les skills, les connecteurs (accès à un service), les commandes (`git`, `gh` : vérifie seulement qu'elles existent, par `command -v gh` ou `Get-Command gh` ; ne lance pas `gh auth status`, qui contacte GitHub : [apprendre.md](apprendre.md), « Le partage d'une leçon »), un index du code (dossier `.codegraph/` pour CodeGraph), une carte du code (dossier `floorplan/`). Ne crée aucun index ni aucune carte sans l'accord de l'utilisateur.
2. **Range** chaque outil au besoin qu'il couvre (tableau ci-dessous), sous le rôle qui s'en sert. Un outil qui couvre plusieurs besoins figure à chacun ; un outil qui n'en couvre aucun reste hors du tableau.
3. **Écris** le résultat dans `docs/conventions/roles-et-outils.md`, d'après [roles-et-outils.md](modeles/roles-et-outils.md) : la date de l'inventaire, un outil ou la méthode à la main par besoin, les outils absents mais utiles. Écris le nom que la session affiche : selon l'installation, un préfixe de plugin précède les noms courts de cette fiche (par exemple `<plugin>:brainstorming` pour `brainstorming`).
4. **Propose** à l'utilisateur chaque outil absent mais utile, avec son bénéfice.

## Les sept besoins, par rôle

Chaque besoin a un rôle, le même que dans [roles-et-outils.md](modeles/roles-et-outils.md) : l'Architecte explore, décide et conçoit ; le Constructeur construit et teste ; le Contrôleur prouve, relit et publie.

| Besoin | Rôle | Méthode, sans outil | Outil de référence, s'il est installé |
|---|---|---|---|
| Explorer | Architecte | Lire le réel (documents, données, code, historique), poser les questions de fond une à une, chercher les sources (voir « Chercher »). | `research` et `deep-research` ; pour un logiciel, CodeGraph (index du code, à interroger avant de lire des fichiers) et floorplan (carte du code). |
| Décider | Architecte | Comparer deux ou trois approches dans un tableau (pour, contre, coût, risque) ; l'utilisateur choisit ; noter son choix et ses raisons. | `brainstorming` (explorer le besoin et comparer des approches) ; `grilling` (interroger l'utilisateur sans relâche sur un plan, une décision ou une idée, pour en éprouver les failles). |
| Concevoir | Architecte | Écrire la conception ([conception.md](modeles/conception.md)) puis le plan ([plan.md](modeles/plan.md)), les faire relire par un agent neuf ; écrire court et sans ambiguïté tout document qu'un agent lira. | `brainstorming` jusqu'à la conception ; `writing-plans` (un plan tâche par tâche) ; `writing-for-agents` (rédiger `AGENTS.md`, un skill, tout document destiné à des agents). |
| Construire | Constructeur | Exécuter le plan validé tâche par tâche, un agent par tâche, au niveau de modèle que justifie le prix d'une erreur ; une question d'architecture remonte à l'Architecte. | `subagent-driven-development` (un agent neuf par tâche, relue avant la suivante). |
| Tester, prouver | Constructeur, Contrôleur | Constructeur : écrire d'abord le test (ou la vérification) qui échoue, puis le travail qui le fait passer. Contrôleur : relancer la commande, la requête, la relecture ou la capture, et lire son résultat avant d'annoncer « fait ». | `test-driven-development` (Constructeur) ; `verification-before-completion` (Contrôleur). |
| Relire | Contrôleur | Confronter le résultat au plan ; relire avec un agent neuf quand une erreur coûterait cher ; traiter chaque retour avec esprit critique, sans l'appliquer à l'aveugle. | Les skills de revue de code : demander une relecture, relire un diff, traiter une relecture reçue ; `grilling` pour éprouver une conception, un protocole ou des conclusions quand ce n'est pas du code. |
| Publier | Contrôleur | Dans un dépôt : une branche courte par changement, une pull request, la CI quand elle a un sens, les secrets hors du dépôt. Hors dépôt : tout envoi ou toute diffusion attend un accord explicite. | git ; `gh` (pull request, CI, issue). |

Un besoin propre à la nature du projet (suivre un budget, analyser des données) est nommé dans sa fiche de nature, avec la méthode d'abord. Son outil, par exemple un skill de tableur ou d'analyse de données, se range au besoin le plus proche du tableau : le plus souvent Construire, et Tester, prouver pour en vérifier le résultat.

## Chercher

La recherche sert à deux choses : approfondir le sujet, et trouver les skills et connecteurs qui manquent.

**Méthode.** La source primaire avant les commentaires, chaque réponse avec ce qu'elle établit, son origine, sa date et ce qui en a été lu, des requêtes conformes à la règle fixe « Ce qui quitte la machine » de [SKILL.md](SKILL.md), le résultat rangé dans `docs/sources/`. La méthode complète est aux étapes 3 et 4 de [domaine-inconnu.md](natures/domaine-inconnu.md) ; elle vaut pour toute recherche, pas seulement pour un domaine inconnu.

**Outil.**

- `research` par défaut : il enquête sur des sources primaires et range ses conclusions, sources citées, dans un fichier du projet, si bien que la connaissance reste et nourrit les décisions.
- `deep-research` quand il faut comparer largement, pour un panorama.
- Un seul des deux est installé : sers-t'en pour les deux cas (avec `research` seul, un panorama se découpe en plusieurs questions précises) et propose l'autre à l'utilisateur.
- Aucun des deux n'est installé : cherche toi-même sur le web, applique la méthode, et propose les deux skills à l'utilisateur, une seule fois dans le travail.

**Un outil trouvé** (skill, connecteur, logiciel) est proposé avec son bénéfice, son origine (éditeur, dépôt) et sa date de dernière mise à jour. Il n'est jamais installé sans l'accord de l'utilisateur.

## Modèles d'IA par niveau

Choisis le niveau selon le prix d'une erreur et le jugement requis, pas selon la phase. Pour chaque tâche d'un plan, demande ce que coûterait une erreur ici, écris le niveau à côté de la tâche, puis prends parmi les modèles disponibles celui qui correspond. Dans les documents du projet, écris le niveau, pas le nom.

| Niveau | Pour | Exemple au 13 décembre 2026 |
|---|---|---|
| Le plus capable | Comprendre, concevoir, trancher ; relecture finale ; tout ce qui touche à la sécurité, aux droits, à l'argent, aux données personnelles, à une opération irréversible | Opus |
| Intermédiaire | Construire d'après un plan clair ; relecture d'une tâche ; rédaction | Sonnet |
| Rapide | Recherche de fichier, extraction, mise en forme, revérification d'une petite correction | Haiku |

Deux précisions : un modèle rapide fait souvent plus d'allers-retours sur une tâche en plusieurs étapes et peut coûter plus au total ; on monte d'un niveau après deux échecs sur la même tâche. Hors informatique, même règle : comprendre et trancher au plus capable, collecter et mettre en forme au plus rapide.

Les noms de la dernière colonne vieillissent : la date dit quand ils ont été vrais. Le niveau, lui, reste la règle.
