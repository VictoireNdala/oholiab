# Nature : hors informatique

Un projet dont le cœur n'est pas un logiciel : un événement, une entreprise, un écrit (livre, rapport), une formation, un chantier, une campagne. Cette fiche s'ouvre à l'étape 1 (Comprendre) : ses questions s'ajoutent à celles du parcours, son squelette et ses outils servent à l'étape 2 (Cadrer).

## Questions de la nature

Range chaque réponse dans la rubrique de `docs/contexte/projet.md` qui lui correspond, sinon sous « contraintes ». Elles précisent ce que le parcours a déjà posé sur le décideur, le budget et l'irréversible : saute la question dont la réponse figure déjà au contexte.

| # | Question | Ce que la réponse change |
|---|---|---|
| H1 | Pour chaque grande décision (contenu, budget, date, choix d'un prestataire), qui tranche, qui doit être consulté, qui peut bloquer ? | Qui valide quel livrable, les décisions à consigner dans `docs/decisions/`, les accords à demander avant d'agir. |
| H2 | Quel est le budget, et qui peut engager une dépense, jusqu'à quel montant ? | Le tableau de suivi du budget, le seuil au-delà duquel on demande un accord, ce qui s'achète ou se fait soi-même. |
| H3 | Quelles dates sont imposées de l'extérieur (jour de l'événement, remise du manuscrit, rentrée, échéance légale), et lesquelles peuvent bouger ? | Le planning posé à rebours depuis la date fixe, l'ordre des phases de la feuille de route. |
| H4 | Qu'est-ce qui ne se défait pas une fois fait : paiement non remboursable, signature, publication, invitation envoyée, produit fabriqué ? | Les accords explicites, une opération à la fois, et le niveau de modèle le plus capable pour les tâches concernées. |
| H5 | De qui ou de quoi dépend-on (prestataires, bénévoles, lieu, autorisations, relecteurs) et que se passe-t-il si l'un manque ? | Les plans de repli, les contacts à consigner, ce que le plan fait passer en premier. |
| H6 | Quelles règles extérieures s'appliquent : autorisations, assurances, droits d'auteur, obligations légales, sécurité des personnes ? | Les recherches à lancer avant de concevoir, les vérifications du plan, ce qui reste interdit quoi qu'on décide. |
| H7 | Quel signe, avant la fin, montrerait que ça tourne mal, et à quel moment décide-t-on de réduire ou d'arrêter ? | Les jalons de contrôle, la condition de sortie de chaque phase. |

**Petit projet.** H3 et H4 suffisent presque toujours : la date qui ne bouge pas et ce qui ne se rattrape pas. Ajoute H2 dès que de l'argent est engagé, H6 dès que des personnes extérieures sont concernées.

## Squelette

Les documents du tableau « Squelette » de [nouveau-projet.md](../parcours/nouveau-projet.md) s'appliquent, sauf `docs/architecture/` et `docs/modules/`, que cette nature ne crée pas. Chacun naît à l'étape de sa colonne « Créé ». Hors informatique, la preuve d'une tâche est une confirmation écrite, un devis signé, une visite, une répétition ou la relecture d'un tiers. Vocabulaire à employer :

| Document | Hors informatique |
|---|---|
| `docs/conventions/regles-critiques.md` | Les incidents : une règle par incident réel (ce qui a mal tourné, ce qu'on fait désormais), avec la vérification qui l'attrape. |
| `docs/conception/` | Des dossiers de conception : le programme d'un événement, l'offre d'une entreprise, le plan d'un livre, le parcours d'une formation. |
| `docs/plans/` | Des plans d'action : chaque action a son responsable, sa date et sa preuve de réalisation. |
| `docs/audits/` | Des bilans : état des lieux daté d'une organisation, d'un budget ou d'un événement terminé, constats numérotés avec leur preuve. |
| `docs/guides/` | Selon le besoin : créé seulement quand un geste se répète (liste de contrôle du jour J, consignes aux bénévoles, gabarit de facture). |
| `docs/sources/` | Devis, règlements, tarifs, textes de référence, avec leur date. |

Les autres documents (`AGENTS.md`, `CLAUDE.md`, `docs/contexte/`, `roles-et-outils.md`, `docs/decisions/`, `docs/feuille-de-route.md`, `docs/historique/journal.md`) s'appliquent tels quels.

## Outils utiles

Méthode d'abord, outil ensuite ; chaque outil sert s'il est présent et se propose sinon. Le détail et les niveaux de modèle sont dans [outils.md](../outils.md).

| Besoin | Méthode | Outil qui l'accélère |
|---|---|---|
| Suivre le budget | Un tableau : poste, prévu, engagé, payé, reste ; mis à jour à chaque engagement. | Un skill de tableur. |
| Tenir l'échéancier | Un planning à rebours depuis chaque date fixe, avec un responsable par jalon. | Un tableur ou un calendrier partagé. |
| Connaître règles, tarifs et prestataires | Lire la source officielle (site de l'autorité, conditions du prestataire), demander des devis écrits. | `research`. |
| Travailler à plusieurs | Un seul document de référence par sujet, l'historique des versions pour revenir en arrière. | Un espace de documents partagé (voir « Hébergement » dans [nouveau-projet.md](../parcours/nouveau-projet.md)). |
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
