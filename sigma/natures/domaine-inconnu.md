# Nature : domaine inconnu

La procédure d'apprentissage d'un domaine que tu connais trop peu pour poser les bonnes questions ou juger les réponses : un métier, une réglementation, une discipline, un secteur. Elle mène à un **profil du domaine** que l'utilisateur valide.

Elle s'ajoute à la fiche de nature du projet ([logiciel](logiciel.md), [recherche](recherche.md) ou [hors informatique](hors-informatique.md)) sans la remplacer : le squelette, les outils et les pièges viennent de celle-ci.

Chaque étape finit sur une **fin de l'étape** : la condition à vérifier avant la suivante. Proportion : pour un petit projet, pose seulement les questions dont la réponse change une décision du projet, et fais une recherche courte, une source primaire par inconnu ouvert.

## 1. Lire les deux mémoires

SKILL.md t'envoie ici quand il n'a trouvé de profil nulle part. Vérifie-le une dernière fois : liste `~/.oholiab/memoire/domaines/` et [connaissances/domaines/](../connaissances/domaines/), et lis ce dont le nom approche le domaine, car un profil peut être rangé sous un nom voisin. Un profil trouvé est ton point de départ : lis-le en entier, puis ne refais que ce qu'il ne couvre pas.

**Fin de l'étape** : les deux dossiers sont listés, et tu peux dire à l'utilisateur ce que tu y as trouvé, ou « aucun profil ».

## 2. Poser les questions de fond

Même règle que l'étape Comprendre de [nouveau-projet.md](../parcours/nouveau-projet.md) : une question par message, l'effet annoncé avant, la réponse reformulée en une ligne après. Un « je ne sais pas » se note *inconnu* : il devient une cible de l'étape 3.

| # | Question | Ce que la réponse change |
|---|---|---|
| D1 | Quels mots du métier reviennent, et lesquels pourraient avoir un autre sens pour quelqu'un d'extérieur ? | Le vocabulaire du profil et `docs/contexte/glossaire.md`. |
| D2 | Qui sont les acteurs : qui fait, qui décide, qui paie, qui contrôle, qui subit ? | Les acteurs du profil, qui valide quoi, qui consulter. |
| D3 | Qu'est-ce qui a déjà mal tourné dans ce domaine, ou qu'un débutant fait de travers ? | Les pièges du profil, les anti-objectifs, les premières règles critiques. |
| D4 | Quelles règles ou obligations extérieures l'encadrent : lois, normes, usages, autorisations ? | Ce qui demande une recherche à l'étape 3 et un accord explicite avant d'agir. |
| D5 | À qui ou à quoi te fies-tu pour savoir ce qui est vrai dans ce domaine : personnes, ouvrages, sites, organismes ? | Les sources fiables du profil, point de départ de la recherche. |
| D6 | Qu'aimerais-tu que je comprenne avant de commencer, et que je n'ai pas demandé ? | Les questions qui manquaient ; leurs réponses entrent au profil si elles ont changé quelque chose. |

**Fin de l'étape** : chaque question a sa réponse ou son *inconnu*, et la liste des inconnus est écrite.

## 3. Faire la recherche

Méthode : une question de recherche par inconnu de l'étape 2. Prends la source primaire (texte de la loi, norme, données de l'organisme, ouvrage de référence) avant les commentaires. Pour chaque réponse trouvée, note ce qu'elle établit, d'où elle vient et sa date. Formule les requêtes avec les termes du domaine seuls, sans nom, client ni donnée du projet. Vérifie aussi, quand l'enjeu est élevé (argent, santé, sécurité, droit, données personnelles), ce que l'utilisateur t'a affirmé. Cherche enfin les outils utiles du domaine (skills, connecteurs, logiciels) : un outil trouvé est proposé avec son bénéfice, jamais installé sans accord.

L'outil qui accélère la méthode :

| Cas | Outil |
|---|---|
| Question précise, sources primaires à citer | `research`, par défaut : il range ses conclusions, sources citées, dans un fichier du projet. |
| Panorama : comparer largement, cartographier le domaine | `deep-research`. |
| Aucun des deux n'est installé | À la main : cherche sur le web, lis les pages entières plutôt que les extraits, applique la méthode ci-dessus. Propose à l'utilisateur les deux skills avec leur bénéfice, sans les installer. |

**Fin de l'étape** : chaque inconnu de l'étape 2 est levé par une source, ou reste *inconnu* avec ce qui le lèverait (une personne, un document).

## 4. Ranger les sources

Range les résultats dans `docs/sources/` du dossier du projet (si aucun dossier n'existe, demande où le créer)  (la colonne « Créé » du tableau « Squelette » de [nouveau-projet.md](../parcours/nouveau-projet.md) en prévoit la création à la première recherche). Un fichier par recherche, nommé `AAAA-MM-JJ-<sujet>.md`. Pour chaque source : son titre ou son adresse, la date de consultation, ce qu'elle établit, son niveau (primaire ou secondaire). Le fichier qu'un outil de l'étape 3 a déjà écrit va là. Une affirmation sans source se range en fin de fichier, sous « À vérifier », hors des conclusions.

**Fin de l'étape** : chaque conclusion de l'étape 3 cite une source présente dans `docs/sources/`.

## 5. Proposer le profil du domaine

Le format exact du profil est fixé dans [apprendre.md](../apprendre.md). Ses rubriques sont : vocabulaire, acteurs, pièges, sources fiables, outils utiles, questions de fond. Tire-les de ce que les étapes précédentes ont établi :

- vocabulaire et acteurs : D1 et D2, corrigés par la recherche ;
- pièges : D3, D4 et ce que la recherche a trouvé ;
- sources fiables : D5 et les meilleures sources de `docs/sources/` ;
- outils utiles : ceux trouvés à l'étape 3 ;
- questions de fond : celles de l'étape 2 dont la réponse a changé quelque chose.

Le profil vaut pour le domaine entier : aucun nom de personne, de client ou de projet, aucune donnée du projet. Ce qui reste *inconnu* y figure comme tel.

Présente le profil en entier à l'utilisateur, qui le valide, le corrige ou le refuse. Une fois validé, il s'écrit dans la mémoire personnelle comme le décrit [apprendre.md](../apprendre.md). Reprends Comprendre là où tu l'avais laissé : le vocabulaire utile nourrit `docs/contexte/glossaire.md`, que ce domaine nouveau justifie presque toujours.

**Fin de l'étape** : l'utilisateur a relu le profil en entier et l'a validé, ou l'a refusé (alors rien n'est écrit dans la mémoire).
