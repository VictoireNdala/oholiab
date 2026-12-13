# Maintenir Oholiab : trier et intégrer les leçons

Cette fiche est celle du mainteneur. Elle décrit l'autre bout du partage : ce que fait la personne qui reçoit les leçons envoyées par les utilisateurs, depuis l'issue jusqu'à la pull request. Le côté de l'utilisateur est dans [CONTRIBUTING.md](../CONTRIBUTING.md) et dans [apprendre.md](../sigma/apprendre.md).

Un principe tient toute la fiche : la connaissance commune ne grandit que par des leçons **partagées volontairement**, puis **retenues** par un mainteneur. Aucun agent n'écrit dans `sigma/connaissances/` pendant un travail.

## Préparer le dépôt (une fois)

Tant que le dépôt n'a pas créé ses étiquettes, ni l'agent ni le formulaire n'en posent aucune. Victoire lance ces commandes, une seule fois ; un agent ne les lance jamais à sa place. Si une étiquette existe déjà, la commande échoue sans rien changer.

```bash
gh label create "leçon" --repo github.com/VictoireNdala/oholiab --color 0E8A16 --description "Leçon partagée par un utilisateur"
gh label create "à trier" --repo github.com/VictoireNdala/oholiab --color FBCA04 --description "Leçon pas encore examinée par un mainteneur"
gh label create "domaine:<nom>" --repo github.com/VictoireNdala/oholiab --color 1D76DB --description "Leçon d'un domaine précis"
```

La troisième sert de modèle : crée une étiquette `domaine:<nom>` par domaine, au besoin, avec le nom du profil (`domaine:droit-du-travail` pour `domaines/droit-du-travail.md`). Les mêmes commandes marchent en PowerShell.

Le formulaire [lecon.yml](../.github/ISSUE_TEMPLATE/lecon.yml) pose `leçon` et `à trier` sur chaque issue qu'il crée.

## Ce qui arrive

Une leçon arrive en issue, par deux chemins qui donnent le même corps : l'agent de l'utilisateur (`gh issue create`) ou le formulaire, rempli à la main. Le titre commence par « Leçon : ». Le corps a quatre rubriques : **Leçon générale**, **Domaine**, **Contexte (sans données)** et **Texte d'origine** (« sans objet » quand la leçon est en français). Le texte d'origine accompagne une leçon écrite dans une autre langue : la leçon, elle, est toujours en français.

## Trouver les leçons à trier

Ne compte pas sur l'étiquette seule. Quand quelqu'un sans droit d'écriture sur le dépôt crée une issue par l'API (`gh issue create --label`), GitHub peut **ignorer ses étiquettes sans aucune erreur** : l'issue existe, mais sans `leçon` ni `à trier`. Trie donc aussi par le préfixe du titre, « Leçon : ».

Par le préfixe du titre, qui ne dépend d'aucune étiquette (bash, zsh, Git Bash) :

```bash
gh issue list --repo github.com/VictoireNdala/oholiab --state open --limit 200 --json number,title,labels --jq '.[] | select(.title | startswith("Leçon : ")) | "#\(.number) \(.title) [\([.labels[].name] | join(", "))]"'
```

PowerShell (la première ligne fait lire l'accent de « Leçon » correctement) :

```powershell
[Console]::OutputEncoding = [Text.Encoding]::UTF8
gh issue list --repo github.com/VictoireNdala/oholiab --state open --limit 200 --json number,title,labels | ConvertFrom-Json | Where-Object { $_.title -like 'Leçon :*' } | ForEach-Object { "#$($_.number) $($_.title) [$(($_.labels.name) -join ', ')]" }
```

Par l'étiquette, pour comparer :

```bash
gh issue list --repo github.com/VictoireNdala/oholiab --state open --label "à trier"
```

Toute issue au titre « Leçon : » qui n'a pas ses étiquettes est une leçon à trier : rattrape-la.

```bash
gh issue edit <numéro> --repo github.com/VictoireNdala/oholiab --add-label "leçon" --add-label "à trier"
```

Une issue qui ne porte ni le titre ni les étiquettes d'une leçon n'en est pas une : ne la traite pas ici.

## Le tri

Le tri a deux temps pour chaque leçon : la vie privée, puis la décision.

### 1. D'abord, la vie privée

Avant de juger la leçon, relis **tout** ce qui est public : le titre, les quatre rubriques, le texte d'origine et les commentaires. L'agent a relu le texte avant de l'envoyer, mais l'auteur peut avoir laissé une donnée, ou rempli le formulaire sans y penser. Reprends la liste de [apprendre.md](../sigma/apprendre.md) (section « La réécriture en version générale ») : noms de projet, de personne, de client ; adresses et numéros ; chiffres, extraits et captures du projet ; liens, chemins, noms de machines ; secrets ; détails assez rares pour désigner quelqu'un.

- **Une donnée, mais la leçon tient sans elle** : demande à l'auteur de la retirer, ou retire-la toi-même en modifiant l'issue, et dis-le-lui. Une issue publique a pu être lue ou copiée avant ta correction, et l'historique de ses modifications reste consultable.
- **Un secret** (clé, jeton, mot de passe) : préviens l'auteur de le changer, quoi que tu fasses de l'issue.
- **Une donnée personnelle d'un tiers, ou un secret déjà exposé** : supprimer l'issue est possible (`gh issue delete`) mais irréversible. C'est une décision de la mainteneuse, prise pour cette issue précise ; l'auteur peut renvoyer la leçon corrigée.

Aucune donnée personnelle n'entre ensuite dans une pull request, un message de commit ou un fichier du dépôt, même si l'auteur l'a laissée dans l'issue.

### 2. Puis, la décision

- **Retenue** : la leçon est générale, née d'un fait et dite en une phrase, qu'une personne qui ne connaît pas le projet d'origine comprend. Elle n'est pas déjà dans [lecons.md](../sigma/connaissances/lecons.md), dans une fiche ou dans [principes.md](../sigma/principes.md), et ne contredit pas une règle fixe de [SKILL.md](../sigma/SKILL.md) sans une raison que tu peux écrire. Ajoute l'étiquette `domaine:<nom>` si la leçon est d'un domaine précis, puis intègre-la (section suivante).
- **Renvoyée avec une demande de précision** : la leçon est peut-être bonne, mais il manque quelque chose (le fait qui l'a fait naître, un domaine trop étroit ou trop vague, une phrase qui ne dit pas quoi faire). Pose une question précise en commentaire. L'issue reste ouverte, avec `à trier`.
- **Refusée avec sa raison** : trop propre à un projet, déjà couverte (cite où), non née d'un fait, contraire à une règle fixe, ou donnée impossible à retirer. Écris la raison en commentaire, puis ferme l'issue : l'auteur doit comprendre ce qui manquait et pouvoir la rouvrir corrigée.

```bash
gh issue close <numéro> --repo github.com/VictoireNdala/oholiab --reason "not planned" --comment "<la raison du refus>"
```

Une leçon retenue ou refusée n'est plus à trier : retire-lui `à trier`. Une leçon renvoyée garde l'étiquette.

```bash
gh issue edit <numéro> --repo github.com/VictoireNdala/oholiab --remove-label "à trier"
```

## L'intégration

Une leçon retenue entre par une **pull request**, qui cite l'issue d'origine. Où elle va dépend de ce qu'elle change :

| La leçon… | Elle entre dans |
|---|---|
| reste une leçon à connaître, en une ligne | [sigma/connaissances/lecons.md](../sigma/connaissances/lecons.md) |
| change une règle d'une fiche | la fiche concernée, dans `sigma/` (elle n'est alors pas ajoutée à `lecons.md`) |
| change ou ajoute un principe | [sigma/principes.md](../sigma/principes.md), sous la forme de ses sept principes (défaut à confirmer, origine, dans le projet) |
| est propre à un domaine | le profil `sigma/connaissances/domaines/<domaine>.md`, au format décrit dans [apprendre.md](../sigma/apprendre.md), ou une ligne de `lecons.md` portant ce domaine |

Pour `lecons.md`, ajoute la ligne à la fin, au format défini dans ce fichier :

```markdown
- AAAA-MM-JJ · <domaine ou « général »> · <leçon> — <contexte, en version générale> (issue #<numéro>)
```

La date est celle où tu retiens la leçon. Au premier ajout, supprime la ligne « *Aucune leçon retenue pour l'instant.* ». Écris la leçon courte : le fichier se lit en entier au début de chaque travail.

Les étapes :

1. Une branche courte par leçon (`lecon-<numéro>-<sujet>`), à partir de `main`.
2. Fais la modification. Relis-la avec la liste de la vie privée, puis lance `node scripts/verifier.mjs` : il doit afficher `OK` (et `node scripts/verifier.mjs --auto-test` aussi).
3. Un commit en français, sans ligne d'attribution.
4. Une pull request vers `main` dont le texte cite l'issue (`Leçon retenue : #<numéro>`) et dit en une phrase ce qui change. Écris `Closes #<numéro>` : l'issue se ferme à la fusion.
5. Fusionne, puis vérifie que l'issue est fermée et que `à trier` est retiré.

Une leçon qui remettrait en cause une règle fixe ou le fonctionnement d'une fiche est une décision plus lourde qu'une ligne ajoutée : Victoire la prend, pour cette modification précise.

## Quand la leçon est celle de la mainteneuse

Victoire passe par le même partage que les autres : la réécriture en version générale, son « oui » pour ce texte précis, puis l'issue. Elle peut ensuite la retenir aussitôt, dans la même session, sans attendre un autre mainteneur. L'issue garde la trace, et la pull request la cite comme pour toute autre leçon. La relecture de la vie privée vaut pour elle comme pour les autres.
