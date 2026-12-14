# Nature : domaine inconnu

La procédure d'apprentissage d'un domaine qui n'a pas encore de profil : un métier, une réglementation, une discipline, un secteur. Elle mène à un **profil du domaine** que l'utilisateur valide.

Elle s'ajoute à la fiche de nature du projet ([logiciel](logiciel.md), [recherche](recherche.md) ou [hors informatique](hors-informatique.md)) sans la remplacer : le squelette, les outils et les pièges viennent de celle-ci.

Chaque étape finit sur une **fin de l'étape** : la condition à vérifier avant la suivante. Les questions de cette fiche comptent dans le plafond de la règle de proportion de SKILL.md.

**Domaine familier.** Si le domaine t'est familier mais n'a pas de profil, la procédure se réduit à D3 et D4, une recherche par point incertain (règle externe, usage, vocabulaire qui changerait une décision), et un profil court.

## Ordre avec Comprendre

Cet ordre vaut pour toute l'étape 1 :

1. les questions du parcours, puis celles de la fiche de nature ;
2. les questions D de l'étape 2 ci-dessous, sauf celles qu'une réponse déjà donnée couvre (avec la fiche recherche : R4 couvre D5, R7 couvre D4) ;
3. la recherche (étapes 3 et 4), qui a besoin des inconnus ;
4. la fiche « contexte » et l'ébauche du profil, présentées ensemble.

## 1. Lire les deux mémoires

SKILL.md t'envoie ici quand aucun profil du domaine n'existe dans les deux mémoires et qu'aucun glossaire du projet ne le couvre. Vérifie-le une dernière fois : liste `~/.oholiab/memoire/domaines/` et [connaissances/domaines/](../connaissances/domaines/), et lis ce dont le nom approche le domaine, car un profil peut être rangé sous un nom voisin. Un profil trouvé, ou un `docs/contexte/glossaire.md` du projet qui couvre une partie du domaine, est ton point de départ : lis-le en entier, puis ne refais que ce qu'il ne couvre pas.

**Fin de l'étape** : les deux dossiers sont listés, et tu peux dire à l'utilisateur ce que tu y as trouvé, ou « aucun profil ».

## 2. Poser les questions de fond

Même règle que l'étape Comprendre de [nouveau-projet.md](../parcours/nouveau-projet.md) : une question par message, l'effet annoncé avant, la réponse reformulée en une ligne après. Un « je ne sais pas » se note *inconnu* : il devient une cible de l'étape 3.

| # | Question | Ce que la réponse change |
|---|---|---|
| D1 | Quels mots du métier reviennent, et lesquels pourraient avoir un autre sens pour quelqu'un d'extérieur ? | Le vocabulaire du profil et `docs/contexte/glossaire.md`. |
| D2 | Qui sont les acteurs : qui fait, qui décide, qui paie, qui contrôle, qui subit ? | Les acteurs du profil, qui valide quoi, qui consulter. |
| D3 | Qu'est-ce qui a déjà mal tourné dans ce domaine, ou qu'un débutant fait de travers ? | Les pièges du profil, les anti-objectifs, les vérifications du plan. |
| D4 | Quelles règles ou obligations extérieures l'encadrent : lois, normes, usages, autorisations ? | Ce qui demande une recherche à l'étape 3 et un accord explicite avant d'agir. |
| D5 | À qui ou à quoi te fies-tu pour savoir ce qui est vrai dans ce domaine : personnes, ouvrages, sites, organismes ? | Les sources fiables du profil, point de départ de la recherche. |
| D6 | Qu'aimerais-tu que je comprenne avant de commencer, et que je n'ai pas demandé ? | Les questions qui manquaient ; leurs réponses entrent au profil si elles ont changé quelque chose. |

**Fin de l'étape** : chaque question posée a sa réponse ou son *inconnu*, et la liste des inconnus est écrite.

## 3. Faire la recherche

Méthode : une question de recherche par inconnu de l'étape 2. Prends la source primaire (texte de la loi, norme, données de l'organisme, ouvrage de référence) avant les commentaires. Pour chaque réponse trouvée, note ce qu'elle établit, d'où elle vient et sa date. Les requêtes suivent la règle fixe « Ce qui quitte la machine » de [SKILL.md](../SKILL.md). Vérifie aussi, quand l'enjeu est élevé (argent, santé, sécurité, droit, données personnelles), ce que l'utilisateur t'a affirmé. Cherche enfin les outils utiles du domaine (skills, connecteurs, logiciels) : un outil trouvé est proposé avec son bénéfice, jamais installé sans accord.

**Ce que tu as lu.** Lis la page entière quand l'outil le permet. Un outil qui ne rend qu'un extrait ou un résumé ne vaut pas lecture : la source porte alors la mention « extrait », et une conclusion qui ne repose que sur des extraits est marquée *provisoire*. Une source primaire hors d'atteinte (salle de lecture, accès payant) reste *inconnu*, avec ce qui la lèverait ; les sources secondaires qui la remplacent sont marquées comme telles.

L'outil qui accélère la méthode :

| Cas | Outil |
|---|---|
| Question précise, sources primaires à citer | `research`, par défaut : il range ses conclusions, sources citées, dans un fichier du projet. |
| Panorama : comparer largement, cartographier le domaine | `deep-research`. |
| Aucun des deux n'est installé | À la main : cherche sur le web et applique la méthode ci-dessus. Propose à l'utilisateur les deux skills avec leur bénéfice, une seule fois, sans les installer. |

**Fin de l'étape** : chaque inconnu de l'étape 2 est levé par une source, ou reste *inconnu* avec ce qui le lèverait (une personne, un document).

## 4. Ranger les sources

Range les résultats dans `docs/sources/` du dossier du projet, que la recherche crée (l'emplacement du projet est déjà décidé : SKILL.md, étape 1). Un fichier par recherche, nommé `AAAA-MM-JJ-<sujet>.md`. Pour chaque source : son titre ou son adresse, la date de consultation, ce qu'elle établit, son niveau (primaire ou secondaire), sa lecture (« lue en entier » ou « extrait »). Le fichier qu'un outil de l'étape 3 a déjà écrit va là. Une affirmation sans source se range en fin de fichier, sous « À vérifier », hors des conclusions.

**Fin de l'étape** : chaque conclusion de l'étape 3 cite une source présente dans `docs/sources/`.

## 5. Proposer le profil du domaine

Ouvre [apprendre.md](../apprendre.md) : le format du profil, ses rubriques et ses règles y sont fixés. Remplis chaque rubrique de ce que les étapes précédentes ont établi :

- vocabulaire et acteurs : D1 et D2, corrigés par la recherche ;
- pièges : D3, D4 et ce que la recherche a trouvé ;
- sources fiables : D5 et les meilleures sources de `docs/sources/` ;
- outils utiles : ceux trouvés à l'étape 3 ;
- questions de fond : celles de l'étape 2 dont la réponse a changé quelque chose.

C'est une ébauche, faite à la fin de Comprendre. Présente-la à l'utilisateur avec la fiche « contexte » : il la valide, la corrige ou la refuse. Une fois validée, elle s'écrit dans la mémoire personnelle sans être commitée ; l'étape 7 (Apprendre) l'enrichit puis la commite, comme le décrit [apprendre.md](../apprendre.md). Le vocabulaire utile nourrit `docs/contexte/glossaire.md`, que ce domaine sans profil justifie presque toujours.

**Fin de l'étape** : l'utilisateur a relu le profil et l'a validé, ou l'a refusé (alors rien n'est écrit dans la mémoire).
