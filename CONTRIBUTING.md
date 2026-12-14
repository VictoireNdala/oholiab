*English readers: the [README](README.md) explains what Oholiab is and how to install it. This guide is in French, the maintainers' language: a lesson is shared in French, and if you work in another language you attach your original text.*

# Contribuer à Oholiab

Oholiab grandit par ce que ses utilisateurs apprennent en s'en servant. Les contributions bienvenues sont des **leçons**, des **corrections** et de nouveaux **profils de domaine**. Ce guide dit comment partager une leçon, ce qui lui arrive ensuite, et comment proposer le reste.

## Partager une leçon

Une leçon partagée devient **publique** : n'importe qui peut la lire, sous ton compte GitHub. Elle s'écrit donc en **version générale**, sans nom de projet, de personne, de client ou d'entreprise, sans adresse, sans secret, sans donnée de ton projet. La liste complète est dans [sigma/apprendre.md](sigma/apprendre.md), section « La réécriture en version générale ».

Il y a deux chemins. Le premier est le chemin normal.

### Par l'agent

À l'étape Apprendre, quand une leçon vaut au-delà de ton projet, l'agent te demande : « Cette leçon pourrait servir aux autres. Veux-tu la partager ? » Avant ton « oui », il ne contacte pas GitHub. Ce premier « oui » l'autorise seulement à réécrire la leçon et à vérifier que `gh` est connecté ; rien n'est envoyé. Ensuite :

1. Il la **réécrit en version générale** et relit tout le texte avec la liste ci-dessus.
2. Il vérifie que `gh` est connecté, puis te **montre le texte exact** qui partira, avec le compte GitHub sous lequel il paraîtra, et te rappelle qu'il sera public.
3. Il attend ton **« oui » pour ce texte précis**. Un texte modifié, même d'un mot, se montre de nouveau. Un « oui » vaut pour une seule leçon.
4. Si `gh` (l'outil en ligne de commande de GitHub) est connecté, il crée l'issue et te donne son adresse. Sinon, la leçon attend sur ta machine, et l'agent te la propose de nouveau à l'usage suivant ; `gh auth login` connecte `gh`.

Oholiab n'envoie ni ne publie rien sans ce « oui » pour ce texte précis. Tu peux le refuser : la leçon reste alors dans ta mémoire personnelle, et personne d'autre ne la voit. La connexion de ton agent à son fournisseur d'IA échappe à Oholiab : comme pour tout agent, ce qu'il lit de ton projet va au fournisseur du modèle qu'il utilise.

Tant qu'une leçon attend sur ta machine, tu peux la retirer quand tu veux. Une fois envoyée, elle est publique : tu ne peux pas supprimer l'issue toi-même, seulement demander aux mainteneurs de la fermer ou de la masquer.

### À la main, par le formulaire

Sans agent, ouvre une issue avec le formulaire « Leçon » : [nouvelle issue](https://github.com/VictoireNdala/oholiab/issues/new?template=lecon.yml). Il faut un compte GitHub. Remplis les quatre rubriques :

- **Leçon générale** : ce qu'il faut faire ou éviter, en une ou deux phrases ;
- **Domaine** : le domaine concerné, assez large pour ne désigner personne, ou « général » ;
- **Contexte (sans données)** : ce qui l'a fait naître, en version générale ;
- **Texte d'origine** : ta version générale dans ta langue si tu n'écris pas en français, sinon « sans objet ».

Le titre commence par « Leçon : », suivi de la leçon en quelques mots. Relis ton texte avant de l'envoyer : une fois publié, il a pu être lu ou copié, et tu ne peux pas supprimer l'issue toi-même (voir plus haut).

## Ce qui arrive ensuite

Un mainteneur trie ta leçon. Elle est **retenue**, **renvoyée avec une demande de précision**, ou **refusée avec sa raison**. Une leçon retenue entre dans le skill par une pull request qui cite ton issue, puis arrive chez tous les utilisateurs à la mise à jour. Le détail du tri est dans [docs/maintenir.md](docs/maintenir.md).

Les mainteneurs cherchent aussi dans ta leçon les données personnelles qui y seraient restées, mais ne compte pas sur eux : c'est à toi de relire avant d'envoyer.

## Proposer une correction ou un profil de domaine

Par une pull request depuis ta copie du dépôt, sur une branche courte. Avant de l'ouvrir, lance `node scripts/verifier.mjs` : il doit afficher `OK` (il n'a aucune dépendance, seulement Node). Les règles du dépôt :

- tout est rédigé en français, sans nom de projet, de personne ou de client, sans donnée ;
- un profil de domaine suit le format de [sigma/apprendre.md](sigma/apprendre.md), section « Format d'un profil de domaine ».

Les autres règles sont celles de la section « Règles fixes » de [sigma/SKILL.md](sigma/SKILL.md) ; le vérificateur en contrôle une partie (longueur de `SKILL.md`, noms de modèles, liens).

Décris dans la pull request ce qui change et pourquoi, et cite l'issue ou le fait qui l'a motivé.

## Licence

Oholiab est publié sous licence [MIT](LICENSE). En contribuant, tu acceptes que ta contribution soit publiée sous cette même licence.
