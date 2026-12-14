# Nature : hors informatique

Un projet dont le cœur n'est pas un logiciel : un événement, une entreprise, un écrit (livre, rapport), une formation, un chantier, une campagne. Cette fiche s'ouvre à l'étape 1 (Comprendre) : ses questions s'ajoutent à celles du parcours, son squelette et ses outils servent à l'étape 2 (Cadrer).

## Ce qui l'emporte sur le parcours

Quand le projet n'a pas de code ou que l'utilisateur n'est pas technique, ces règles l'emportent sur [nouveau-projet.md](../parcours/nouveau-projet.md) là où ils diffèrent :

- **L'emplacement** est celui qui convient aux personnes du projet : un espace de documents partagé, un dossier sur leur machine. Git ne s'impose pas ; il ne vient que si l'utilisateur le connaît ou le demande. Recommande l'espace partagé dès que plusieurs personnes écrivent, le dossier local sinon.
- **Le format** : un document que des personnes non techniques lisent ou modifient se tient dans leur outil (traitement de texte, tableur) ; ce document-là fait foi, sans copie en double, et `AGENTS.md` cite son emplacement. Les modèles en donnent alors les rubriques ou les colonnes.
- **Les mots visibles sont simples.** Les rôles s'annoncent ainsi : celui qui prépare (Architecte), celui qui fait (Constructeur), celui qui vérifie (Contrôleur) ; la correspondance s'écrit une fois, dans `AGENTS.md`. Un `README.md` de trois lignes dit aux personnes quoi ouvrir en premier, `AGENTS.md` restant pour les agents.
- **Le registre des engagements et le budget** naissent au cadrage, d'après [registre-engagements.md](../modeles/registre-engagements.md) et [budget.md](../modeles/budget.md), dès que le projet dépense ou s'engage envers un tiers, engagements déjà pris compris (la consigne du modèle dit comment les inscrire).

## Questions de la nature

Range chaque réponse dans la rubrique de `docs/contexte/projet.md` qui lui correspond, sinon sous « contraintes ». Elles précisent le décideur, le budget et l'irréversible quand le parcours les a posés ; sinon, déduis-les ou pose-les. Saute la question dont la réponse figure déjà dans la conversation ou un document ; dans une reprise, le temps 5 de [projet-existant.md](../parcours/projet-existant.md) dit comment les traiter.

| # | Question | Ce que la réponse change |
|---|---|---|
| H1 | Pour chaque grande décision (contenu, budget, date, choix d'un prestataire), qui tranche, qui doit être consulté, qui peut bloquer ? | Qui valide quel livrable, les décisions à consigner dans `docs/decisions/`, les accords à demander avant d'agir. |
| H2 | Quel est le budget, et qui peut engager une dépense, jusqu'à quel montant ? | Le tableau de suivi du budget, le seuil au-delà duquel on demande un accord, ce qui s'achète ou se fait soi-même. |
| H3 | Quelles dates sont imposées de l'extérieur (jour de l'événement, remise du manuscrit, rentrée, échéance légale), et lesquelles peuvent bouger ? | Le planning posé à rebours depuis la date fixe, l'ordre des phases de la feuille de route. |
| H4 | Qu'est-ce qui ne se défait pas une fois fait : paiement non remboursable, signature, publication, invitation envoyée, produit fabriqué ? | Les accords explicites, une opération à la fois, et le niveau de modèle le plus capable pour les tâches concernées. |
| H5 | De qui ou de quoi dépend-on (prestataires, bénévoles, lieu, autorisations, relecteurs) et que se passe-t-il si l'un manque ? | Les plans de repli, les contacts à consigner, ce que le plan fait passer en premier. |
| H6 | Quelles règles extérieures s'appliquent : autorisations, assurances, droits d'auteur, obligations légales, sécurité des personnes ? | Les recherches à lancer avant de concevoir, les vérifications du plan, ce qui reste interdit quoi qu'on décide. |
| H7 | Quel signe, avant la fin, montrerait que ça tourne mal, et à quel moment décide-t-on de réduire ou d'arrêter ? | Les jalons de contrôle, la condition de sortie de chaque phase. |

**Petit projet.** H3, H4 et H5 suffisent presque toujours : la date qui ne bouge pas, ce qui ne se rattrape pas, ce dont on dépend. Ajoute H2 dès que de l'argent est engagé, H6 dès que des personnes extérieures sont concernées, et H7 en une ligne (« à quel signe et à quelle date réduit-on ou arrête-t-on ? »).

## Squelette

Les documents du tableau « Squelette » de [nouveau-projet.md](../parcours/nouveau-projet.md) s'appliquent, sauf `docs/architecture/` et `docs/modules/`, que cette nature ne crée pas. Chacun naît à l'étape de sa colonne « Créé ». Hors informatique, la preuve d'une tâche est une confirmation écrite, un devis signé, une visite, une répétition ou la relecture d'un tiers. Vocabulaire à employer :

| Document | Hors informatique |
|---|---|
| `docs/conventions/regles-critiques.md` | Les incidents : une règle par incident réel, y compris un incident passé que l'utilisateur rapporte (ce qui a mal tourné, ce qu'on fait désormais), avec la vérification qui l'attrape. |
| `docs/conception/` | Des dossiers de conception : le programme d'un événement, l'offre d'une entreprise, le plan d'un livre, le parcours d'une formation. |
| `docs/plans/` | Des plans d'action : chaque action a son responsable, sa date et sa preuve de réalisation. |
| `docs/audits/` | Des bilans : état des lieux daté d'une organisation, d'un budget ou d'un événement terminé, constats numérotés avec leur preuve. |
| `docs/guides/` | Selon le besoin : créé seulement quand un geste se répète (liste de contrôle du jour J, consignes aux bénévoles, gabarit de facture). |
| `docs/sources/` | Devis, règlements, tarifs, textes de référence, avec leur date et leur lecture (« lue en entier » ou « extrait ») ; une pièce qui contient des coordonnées privées se range masquée. |

Les autres documents (`AGENTS.md`, `CLAUDE.md`, `docs/contexte/`, `roles-et-outils.md`, `docs/decisions/`, `docs/feuille-de-route.md`, `docs/historique/journal.md`) s'appliquent tels quels.

## Outils utiles

Méthode d'abord, outil ensuite ; chaque outil sert s'il est présent et se propose sinon. Le détail et les niveaux de modèle sont dans [outils.md](../outils.md).

| Besoin | Méthode | Outil qui l'accélère |
|---|---|---|
| Suivre le budget et les engagements | Le budget et le registre des engagements (voir plus haut), mis à jour à chaque engagement. | Un skill de tableur. |
| Tenir l'échéancier | Un planning à rebours depuis chaque date fixe, avec un responsable par jalon. | Un tableur ou un calendrier partagé. |
| Connaître règles, tarifs et prestataires | Lire la source officielle (site de l'autorité, conditions du prestataire), demander des devis écrits. | `research`. |
| Travailler à plusieurs | Un seul document de référence par sujet, l'historique des versions pour revenir en arrière. | Un espace de documents partagé (voir plus haut). |
| Garder les preuves | Ranger chaque confirmation, devis et accord par date dans le dossier du projet. | Le dossier du projet, `docs/sources/`. |

## Pièges à proposer comme anti-objectifs

Propose chaque piège sous la forme « Ce serait un échec si … même si tout fonctionne ». Adapte-le au projet, garde ceux que l'utilisateur confirme, écarte les autres.

| Piège | Ce serait un échec si … | Ce qui l'attrape |
|---|---|---|
| Date fixe découverte tard | une date imposée de l'extérieur n'apparaît qu'en cours de route. | Le planning à rebours écrit au plan, chaque tâche confrontée à la date. |
| Engagement avant décision | une dépense, un contrat ou un envoi irréversible part sans l'accord de celui qui décide. | Un registre des engagements où chaque ligne cite l'accord (H1, H4). |
| Pas de plan B | la dépendance critique de H5 (prestataire, lieu, personne, autorisation) manque et rien n'était prévu. | Un plan de repli écrit pour chaque dépendance critique. |
| Budget regardé à la fin | le suivi n'a lieu qu'à la clôture, quand plus rien ne s'ajuste. | Le tableau de suivi relu à chaque jalon. |
| Règle extérieure oubliée | une autorisation, une assurance ou une obligation légale est connue après coup. | H6 répondue avant la conception, chaque règle vérifiée à sa source officielle. |
| Public oublié | on décide sans avoir entendu les personnes que le projet sert (participants, lecteurs, clients, apprenants). | Au moins un retour d'une personne concernée, obtenu avant de figer la conception. |
