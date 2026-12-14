Rôle : répartir les trois rôles, les outils et les niveaux de modèle de ce projet.

# Rôles et outils : {nom du projet}

Tout travail passe par trois rôles, dans cet ordre. Chacun finit sur un livrable ; le suivant ne commence qu'à partir de ce livrable validé. Une petite correction réduit l'Architecte à un plan d'une ou deux lignes, validé par {qui décide} ; elle ne saute jamais le Contrôleur.

## Rôles

| Rôle | Fait | Livrable, condition de fin |
|---|---|---|
| Architecte | Comprend, décide, planifie. Ne produit pas le livrable final. | Un plan écrit et validé par {qui décide}, où chaque tâche nomme ses fichiers ou livrables et sa vérification. |
| Constructeur | Exécute le plan validé, rien de plus. Une question d'architecture remonte à l'Architecte. | Les tâches faites, chacune avec sa vérification passée. |
| Contrôleur | Apporte les preuves, relit, confronte au plan, renvoie ce qui s'écarte. | Les preuves, et l'entrée du journal. |

Fixe pour tous : aucun travail sans plan validé, une preuve avant d'annoncer « fait », un accord explicite pour chaque opération irréversible.

## Outils par besoin

Inventaire de la session du {date}. Sans outil, écris la méthode à la main en quelques mots ; elle reste valable si l'outil disparaît.

| Besoin | Rôle | Outil, ou méthode à la main |
|---|---|---|
| Explorer : comprendre l'existant, chercher | Architecte | {outil} |
| Décider : comparer des approches | Architecte | {outil} |
| Concevoir | Architecte | {outil} |
| Construire | Constructeur | {outil} |
| Tester, prouver | Constructeur, Contrôleur | {outil} |
| Relire | Contrôleur | {outil} |
| Publier | Contrôleur | {outil} |

Outils absents mais utiles : {outil et bénéfice, ou « aucun »}. Proposés à {qui décide}, jamais installés sans son accord.

## Niveaux de modèle

Le niveau suit le prix d'une erreur et le jugement requis, pas la phase. Après deux échecs sur la même tâche, monte d'un niveau.

| Niveau | Tâches de ce projet |
|---|---|
| Le plus capable | Comprendre, concevoir, trancher, relecture finale, et {les tâches de ce projet qui touchent à la sécurité, aux droits, à l'argent, aux données personnelles ou à une opération irréversible, d'après la table des niveaux d'Oholiab}. |
| Intermédiaire | Construire d'après un plan clair, relire une tâche, rédiger : {tâches}. |
| Rapide | Chercher un fichier, extraire, mettre en forme : {tâches}. |
