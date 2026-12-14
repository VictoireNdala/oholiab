Rôle : état daté d'un projet existant, lu dans le réel, en constats classés par gravité, chacun avec sa preuve.

# Audit de {nom du projet} du {date}

<!-- Consigne, à retirer : un fichier daté dans `docs/audits/AAAA-MM-JJ-audit.md`. L'audit ne modifie rien. Aucun secret : les noms des variables, jamais leurs valeurs, et aucune valeur lue pour en tester la longueur ou la présence. Une zone sans constat reçoit « examinée, rien à signaler » et ce qui a été regardé. Hors logiciel, lis « Code et structure » comme l'organisation du travail et « Données » comme les pièces, chiffres et contacts. Un emplacement à alternatives se remplace en entier. -->

## Périmètre

Réponses aux trois questions posées avant l'inventaire :

1. Que fait ce projet, et pour qui ? {réponse}. Elle borne l'audit.
2. Qu'est-ce qui serait un désastre ? {réponse}. Elle fixe la gravité A.
3. Qu'est-ce qui marche bien et ne doit pas bouger ? {réponse}. Elle alimente « À préserver ».

Commit de départ : {identifiant, ou « sans git »}. Lu : {zones et fichiers}. Non lu : {ce qui est resté hors audit, et pourquoi}.

## Inventaire

Chaque ligne cite sa source. Une zone absente porte « absent » et la commande qui l'a constaté.

| Zone | Ce qui existe | Source : commande lancée ou fichier lu |
|---|---|---|
| Code et structure | {…} | {…} |
| Données | {…} | {…} |
| Documents | {…} | {…} |
| Outils et exploitation | {…} | {…} |
| Historique | {…} | {…} |
| Personnes | {…} | {…} |

## Constats

Un constat porte une lettre de gravité et un numéro, compté depuis 1 pour chaque lettre : A1, A2, B1, C1. Hors de cet audit, un document le cite avec la date de l'audit (« A1 du {date} »), pour ne pas le confondre avec la numérotation d'un autre audit. Quand un audit précédent existe, chaque constat repris mentionne son ancien numéro, et chaque ancien constat non repris est noté ouvert, fermé (avec sa preuve) ou non revérifié ; les non revérifiés peuvent se noter en un seul groupe.

| Lettre | Gravité | Veut dire | Bloquante |
|---|---|---|---|
| A | Désastre | Ce que l'utilisateur a nommé désastre à la question 2, réalisé ou latent. Un défaut latent (rien n'est exposé aujourd'hui) qui réaliserait le désastre à la première mise en ligne ou au premier usage réel est classé A, et son exposition le dit. | **Oui** : les phases qui la corrigent bloquent tout nouveau travail ; pour un défaut latent, le travail qui mène à ce qui le réaliserait, pas l'usage actuel. |
| B | Grave | Atteint le but du projet ou ses utilisateurs, sans être le désastre nommé. | Non |
| C | Gênant | Coûte du temps, de l'argent ou de la confiance, sans atteindre le but. | Non |
| D | Mineur | Écart de forme, de confort ou de rangement. | Non |

### {A1} : {titre du constat}

- Zone : {zone de l'inventaire}
- Preuve : {ce qu'une autre personne peut relancer ou rouvrir : commande et sortie, fichier et ligne, requête et résultat, capture}
- Exposition : {réalisée, ou latente : rien d'exposé aujourd'hui, et ce qui la réaliserait}
- Effet : {ce que ça casse, chez qui, et lequel des désastres nommés}
- Correction suggérée : {…}
- Règle : {numéro dans `docs/conventions/regles-critiques.md`, ou « pas de règle : raison » ; obligatoire pour la gravité A ; rempli au temps 3}

### {B1} : {titre du constat}

- Zone : {…}
- Preuve : {…}
- Exposition : {…}
- Effet : {…}
- Correction suggérée : {…}

## À vérifier

Soupçons sans preuve, hors des constats.

| Soupçon | Ce qui permettrait de le vérifier |
|---|---|
| {…} | {une commande, une personne, une lecture} |

## À préserver

| Ce qui marche | Pourquoi ça ne doit pas bouger |
|---|---|
| {…} | {…} |
