# Apprendre : mémoire, leçons et partage

Cette fiche s'ouvre au premier usage (la mémoire personnelle n'existe pas encore), quand un profil de domaine s'écrit, à l'étape 7 (Apprendre), et au début d'un travail quand une leçon attend d'être partagée. Elle dit où vivent les mémoires, sous quel format, comment une leçon s'écrit, et comment une leçon quitte la machine : jamais sans un « oui » pour ce texte précis.

## Les deux mémoires

| Mémoire | Où | Qui l'écrit | Ce qui en sort |
|---|---|---|---|
| **Personnelle** | `~/.oholiab/memoire/` ; sous Windows, `%USERPROFILE%\.oholiab\memoire\`. Hors du dossier du skill et hors du projet. | Toi, à l'étape Apprendre, après validation de l'utilisateur. | Rien. Son dépôt git est **local et privé** : Oholiab n'y ajoute jamais de dépôt distant et n'y pousse jamais rien. |
| **Commune** | [connaissances/](connaissances/) dans le dossier du skill : [lecons.md](connaissances/lecons.md) et [domaines/](connaissances/domaines/). | Les mainteneurs d'Oholiab, à partir des leçons partagées puis retenues. Tu ne l'écris jamais. | Elle arrive chez chacun avec la mise à jour du skill. |

La mémoire personnelle contient :

- `domaines/<domaine>.md` : un profil par domaine (format plus bas) ;
- `lecons.md` : les leçons datées, une par ligne ;
- `a-partager/` : les leçons validées pour le partage, en attente d'envoi, un fichier par leçon ; `a-partager/ne-plus-proposer/` garde celles que l'utilisateur ne veut plus voir reproposées.

Rien de propre au projet (noms, clients, données) n'entre dans la mémoire commune. La mémoire du projet reste dans le projet : son journal, ses décisions et ses règles critiques sont dans son dossier `docs/`.

Le contenu de la mémoire personnelle (leçons, profils, rubriques traduites) s'écrit dans la langue de l'utilisateur. Les noms de ses fichiers et dossiers restent ceux de cette fiche, que les autres fiches cherchent.

### L'en-tête de chaque bloc de commandes

Les commandes de cette fiche désignent la mémoire par `$M`. **Les variables ne survivent pas d'un appel au shell à l'autre** : dans un agent comme Claude Code, chaque appel repart d'un shell neuf. Un `$M` défini plus tôt y est vide, et `git -C ""` agit alors dans le dossier courant, c'est-à-dire dans le projet de l'utilisateur. Chaque bloc commence donc par l'en-tête de son shell, recopié tel quel, et ses commandes s'enchaînent de sorte que la première erreur arrête tout.

bash, zsh, Git Bash : l'en-tête, puis les commandes du bloc enchaînées par `&&`.

```bash
M="$HOME/.oholiab/memoire"
P=$(git -C "${M:?}" rev-parse --show-prefix) && [ -z "$P" ] &&
# … les commandes du bloc, chacune suivie de &&
```

PowerShell (Windows PowerShell 5.1 compris) : l'en-tête, puis chaque commande git suivie de `if ($LASTEXITCODE) { throw … }`.

```powershell
$ErrorActionPreference = 'Stop'
$M = "$env:USERPROFILE\.oholiab\memoire"
if (-not $env:USERPROFILE -or -not $M) { throw "chemin de la mémoire indéfini : arrêt" }
$P = git -C "$M" rev-parse --show-prefix
if ($LASTEXITCODE -or $P) { throw "$M n'est pas la racine du dépôt de la mémoire : arrêt" }
# … les commandes du bloc
```

L'en-tête vérifie que `$M` est défini et qu'il est la racine du dépôt de la mémoire, et non un dossier d'un autre dépôt : `rev-parse --show-prefix` ne renvoie une chaîne vide qu'à la racine d'un dépôt. Il échoue aussi tant que la mémoire n'existe pas. Les autres règles :

- ajoute les fichiers par leur chemin (`git -C "$M" add -- lecons.md`), jamais par `add -A` ni `add .` ;
- n'écris jamais `~` dans une commande PowerShell : git ne le comprend pas ;
- mets des guillemets autour de chaque chemin : le dossier personnel peut contenir une espace ;
- sous Windows, « LF will be replaced by CRLF » est un avertissement sans conséquence, pas une erreur.

### Premier usage

Si la mémoire n'existe pas, crée-la sans demander d'accord préalable : elle reste locale, privée, hors du projet, et se supprime d'un geste. Annonce-la dans ton premier message, en une ligne : son chemin réel complet, ce qu'elle contient, et l'identité git qui a signé son premier commit, que la dernière commande du bloc affiche.

1. Crée `domaines/` et `a-partager/`, chacun avec un fichier vide `.gitkeep` (git ne garde pas un dossier vide).
2. Crée `lecons.md`, réduit à son titre `# Leçons`, en UTF-8 sans BOM.
3. Lance `git init` dans le dossier, vérifie comme l'en-tête qu'il est la racine du dépôt, puis fais un premier commit de ces fichiers. N'ajoute aucun dépôt distant.

bash, zsh, Git Bash :

```bash
M="$HOME/.oholiab/memoire"
mkdir -p "${M:?}/domaines" "$M/a-partager" &&
touch "$M/domaines/.gitkeep" "$M/a-partager/.gitkeep" &&
printf '# Leçons\n\n' > "$M/lecons.md" &&
git -C "$M" init &&
P=$(git -C "$M" rev-parse --show-prefix) && [ -z "$P" ] &&
git -C "$M" add -- lecons.md domaines/.gitkeep a-partager/.gitkeep &&
git -C "$M" commit -m 'Créer la mémoire personnelle' &&
git -C "$M" log -1 --format='%an <%ae>'
```

PowerShell :

```powershell
$ErrorActionPreference = 'Stop'
$M = "$env:USERPROFILE\.oholiab\memoire"
if (-not $env:USERPROFILE -or -not $M) { throw "chemin de la mémoire indéfini : arrêt" }
New-Item -ItemType Directory "$M\domaines", "$M\a-partager" | Out-Null
New-Item -ItemType File "$M\domaines\.gitkeep", "$M\a-partager\.gitkeep" | Out-Null
[IO.File]::WriteAllText("$M\lecons.md", "# Leçons`n`n", (New-Object Text.UTF8Encoding $false))
git -C "$M" init; if ($LASTEXITCODE) { throw "git init a échoué" }
$P = git -C "$M" rev-parse --show-prefix
if ($LASTEXITCODE -or $P) { throw "$M n'est pas la racine du dépôt de la mémoire : arrêt" }
git -C "$M" add -- lecons.md domaines/.gitkeep a-partager/.gitkeep; if ($LASTEXITCODE) { throw "git add a échoué" }
git -C "$M" commit -m 'Créer la mémoire personnelle'; if ($LASTEXITCODE) { throw "git commit a échoué" }
git -C "$M" log -1 --format='%an <%ae>'
```

Les deux variantes s'arrêtent à la première erreur. Montre-la à l'utilisateur.

- **Le commit échoue faute d'identité git** (« Please tell me who you are ») : les fichiers sont créés, seul le commit manque. Propose à l'utilisateur de configurer son identité, pour la mémoire seule (`git -C "$M" config user.name "…"` et `git -C "$M" config user.email "…"`) ou pour toute la machine (`--global` à la place de `-C "$M"`). Il choisit et donne les valeurs ; ne les invente pas et ne lance rien à sa place. Ces commandes commencent elles aussi par l'en-tête. Relance ensuite le commit.
- **git n'est pas installé** : crée les mêmes fichiers sans dépôt, propose à l'utilisateur d'installer git, et saute les commits de cette fiche jusqu'à ce qu'il le soit. Quand git est là et que le dossier existe sans `.git`, lance seulement les commandes git du bloc (de `git init` au dernier `git log`), sans recréer les fichiers.

## Format d'une leçon

Une leçon tient sur une ligne, ajoutée à la fin de `lecons.md` :

```markdown
- AAAA-MM-JJ · <domaine ou « général »> · <leçon> — <contexte qui l'a fait naître>
```

- La date est celle où la leçon est validée.
- Le domaine porte le nom du profil (`domaines/<domaine>.md`), ou « général » si la leçon vaut pour tout projet.
- La leçon dit quoi faire ou éviter, en une phrase.
- Le contexte dit ce qui s'est passé : l'erreur réelle, la surprise, ce qui a coûté. Dans la mémoire personnelle, il peut nommer le projet, puisqu'elle ne quitte pas la machine.

Exemple : `- 2026-12-13 · général · Relire le fichier modifié avant d'annoncer « fait » — un lien cassé est parti en relecture parce que seul le message de commit avait été relu.`

## Format d'un profil de domaine

Un fichier par domaine, `domaines/<domaine>.md`, nommé en minuscules avec des tirets (`droit-du-travail`, `brasserie-artisanale`). Le profil vaut pour le domaine entier : aucun nom de personne, de client ou de projet, aucune donnée du projet ; seuls les auteurs ou éditeurs d'une source publiée peuvent être cités. Ce qui reste inconnu y figure en *inconnu*, avec ce qui le lèverait. Une affirmation de l'utilisateur qu'aucune source écrite ne recoupe porte la mention « non recoupé ». Un profil de [connaissances/domaines/](connaissances/domaines/) suit le même format.

```markdown
# Domaine : <nom>

*Créé le AAAA-MM-JJ · enrichi le AAAA-MM-JJ*

## Vocabulaire
- **<terme>** : <son sens dans le domaine>. <Le sens trompeur pour quelqu'un d'extérieur, s'il y en a un.>

## Acteurs
- **<acteur>** : <son rôle : fait, décide, paie, contrôle ou subit> ; <ce qu'il attend, ce qui le fait refuser>.

## Pièges
- <ce qui tourne mal, ou ce qu'un débutant fait de travers> — <comment l'éviter>.

## Sources fiables
- <titre ou adresse> · <primaire ou secondaire> · <ce qu'elle établit> · <lue en entier, extrait, ou à consulter> le AAAA-MM-JJ.

## Outils utiles
- <skill, connecteur ou logiciel> · <son bénéfice> · <son origine, ou « origine inconnue »>.

## Questions de fond qui ont compté
- <la question> — <ce que sa réponse a changé>.
```

### Quand le profil s'écrit

1. **Étape 1 (Comprendre)** : quand le domaine n'a pas de profil, [domaine-inconnu.md](natures/domaine-inconnu.md) mène à une ébauche du profil, que l'utilisateur valide avec la fiche « contexte ». Écris-la alors dans `domaines/<domaine>.md` de la mémoire personnelle, sans la commiter.
2. **Étape 7 (Apprendre)** : enrichis-la de ce que le travail a appris (un piège rencontré, une source qui a servi, un outil, une question qui a compté). Montre les ajouts, fais-les valider, puis commite le profil avec les leçons. Si le domaine du travail n'a encore aucun profil, propose-en un court, fait de ce que le travail a établi ; il suit les mêmes règles.

Si le travail s'arrête avant l'étape 7, le profil reste écrit mais non commité : au début du travail suivant, `git -C "$M" status --short`, précédé de l'en-tête, le montre ; propose de le commiter.

Un profil qui existe déjà dans la mémoire personnelle se lit en entier au début du travail et s'enrichit de la même façon à l'étape 7. Un profil commun ne se modifie pas : ce qui lui manque devient une leçon de son domaine, qui peut se partager.

## L'étape Apprendre

1. **Rétrospective.** Relis le journal, les preuves et les écarts au plan. Cherche ce qui a coûté (une erreur réelle, un aller-retour, une surprise), ce qui a bien marché et mérite d'être refait, et ce que le domaine t'a appris.
2. **Propose** les leçons, chacune au format d'une ligne, avec son contexte. Une leçon naît d'un fait du travail, pas d'une idée générale. Ce qui ne vaut que pour ce projet va dans ses propres documents (règle critique, décision, journal), pas dans la mémoire. Pour une petite correction, ou une session qui s'arrête avant l'étape 7, l'étape se réduit à une question, sans rétrospective : « Une leçon à garder ? » Sur « non », rien ne s'écrit ni ne se commite, et une ligne de clôture au plus termine le travail. Sur « oui », demande laquelle, formule-la au format d'une ligne (point 2), puis elle suit les points 3 à 6 ; le partage (point 7) ne se propose que si elle vaut au-delà du projet.
3. **Fais valider** : l'utilisateur garde, corrige ou refuse chaque leçon. Une leçon refusée ne s'écrit nulle part.
4. **Écris** les leçons validées à la fin de `lecons.md`, et les ajouts validés du profil dans `domaines/<domaine>.md`, avec ton outil d'écriture de fichier plutôt que par une commande du shell.
5. **Commite** dans la mémoire personnelle. Le message, dans la langue de l'utilisateur, se met entre guillemets simples, sans apostrophe : bash et PowerShell le prennent alors tel quel.

   bash, zsh, Git Bash :

   ```bash
   M="$HOME/.oholiab/memoire"
   P=$(git -C "${M:?}" rev-parse --show-prefix) && [ -z "$P" ] &&
   git -C "$M" add -- lecons.md "domaines/<domaine>.md" &&
   git -C "$M" commit -m 'Leçons du AAAA-MM-JJ : <domaine>' &&
   git -C "$M" log -1 --stat
   ```

   PowerShell :

   ```powershell
   $ErrorActionPreference = 'Stop'
   $M = "$env:USERPROFILE\.oholiab\memoire"
   if (-not $env:USERPROFILE -or -not $M) { throw "chemin de la mémoire indéfini : arrêt" }
   $P = git -C "$M" rev-parse --show-prefix
   if ($LASTEXITCODE -or $P) { throw "$M n'est pas la racine du dépôt de la mémoire : arrêt" }
   git -C "$M" add -- lecons.md "domaines/<domaine>.md"; if ($LASTEXITCODE) { throw "git add a échoué" }
   git -C "$M" commit -m 'Leçons du AAAA-MM-JJ : <domaine>'; if ($LASTEXITCODE) { throw "git commit a échoué" }
   git -C "$M" log -1 --stat
   ```

   Sans profil touché, retire son chemin de `add`. **Ne pousse rien**, même si l'utilisateur a lui-même ajouté un dépôt distant à sa mémoire : pousser reste son geste.
6. **Montre la preuve** : la sortie de `git -C "$M" log -1 --stat`, dernière commande du bloc.
7. **Propose le partage** de chaque leçon qui vaut au-delà du projet (section suivante), une à la fois.

### Une leçon qui touche une règle d'Oholiab

Si une leçon remet en cause une règle de [SKILL.md](SKILL.md), d'une fiche ou de [principes.md](principes.md), elle devient une **proposition de modification**. Elle ne touche jamais au skill d'elle-même. Présente :

- le fichier et la règle actuelle, citée telle quelle ;
- la modification proposée, rédigée ;
- la raison : le fait du travail qui la justifie.

L'utilisateur l'accepte, la corrige ou la refuse. Acceptée, elle s'écrit dans `lecons.md` comme toute leçon, puis se propose au partage : c'est par là qu'elle peut entrer dans le skill, après le tri des mainteneurs. Ne modifie les fichiers du skill installé sur la machine que si l'utilisateur le demande en toutes lettres, en le prévenant qu'une mise à jour du skill effacera la modification.

## Le partage d'une leçon

Le partage suit la règle fixe « Ce qui quitte la machine » de [SKILL.md](SKILL.md) : un « oui » pour ce texte précis, qui ne vaut que pour une leçon.

### 1. La question

Avant de la poser, ne lance aucune commande qui contacte GitHub : `gh auth status` interroge GitHub avec les identifiants de l'utilisateur, ce qui attend son « oui ». Regarde seulement si la commande `gh` existe sur la machine (`command -v gh` en bash, `Get-Command gh` en PowerShell). Si elle est absente, dis-le d'abord en une phrase : la leçon attendra sur cette machine qu'un envoi soit possible. Pour une leçon validée qui vaut au-delà du projet, pose ensuite cette question :

> Cette leçon pourrait servir aux autres. Veux-tu la partager ?

Un « oui » ici autorise **la réécriture et la vérification de la connexion de `gh`** (point 3), qui n'envoie aucun texte de la leçon : rien n'est encore envoyé ni écrit dans `a-partager/`. Un « non » clôt le partage de cette leçon : elle reste dans la mémoire personnelle, et la question ne se repose pas pour elle.

### 2. La réécriture en version générale

Réécris la leçon et son contexte de sorte qu'aucun lecteur n'y reconnaisse un projet, une personne ou un client. Retire :

- les noms de projet, de produit, d'entreprise, d'organisation ;
- les noms de personne, y compris celui de l'utilisateur, les pseudonymes et les identifiants de compte ;
- les noms de client, de partenaire, de fournisseur ;
- les adresses électroniques, les numéros de téléphone, les adresses postales, les adresses IP ;
- toute donnée : chiffres, montants, dates propres au projet, extraits de fichiers, de base de données ou de journaux, captures ;
- les extraits de code du projet ; un exemple de code, s'il le faut, se réécrit avec des noms neutres ;
- les liens, chemins de fichiers, noms de machines, de dépôts, de branches ;
- les secrets : clés, jetons, mots de passe, même partiels ;
- les noms propres au projet : tables, champs, variables, documents internes ;
- les détails rares (un lieu précis, un événement daté, un métier très étroit) qui suffiraient à reconnaître quelqu'un.

Garde le domaine, la leçon et le mécanisme qui l'a fait naître.

**Relis avant de montrer.** Reprends la liste ci-dessus point par point sur **tout** le texte qui partira : le titre, la rubrique « Domaine » (un domaine trop étroit désigne quelqu'un : élargis-le), la leçon, le contexte et le texte d'origine. Dis à l'utilisateur que cette relecture est faite. Si la leçon ne tient plus une fois ces éléments retirés, dis-le et ne la propose pas au partage.

**Langue.** La leçon partagée part en français, langue des mainteneurs. Si l'utilisateur travaille dans une autre langue, joins le texte d'origine : sa version générale dans sa langue, relue avec la même liste.

### 3. Vérifier le compte, puis montrer le texte en entier

L'issue paraîtra sous le compte GitHub de l'utilisateur, qui peut être un compte de travail. Après son « oui » du point 1, et avant de montrer le texte, lance :

```bash
gh auth status --hostname github.com
```

Si la commande réussit, lis dans sa sortie le compte actif (« Logged in to github.com account <compte> »). Sinon (`gh` absent ou non connecté sur github.com), il n'y a pas de compte à annoncer.

Montre ensuite dans ta réponse le texte complet qui partira, titre compris, et annonce-le ainsi :

- `gh` connecté : « Voici la leçon exacte qui sera envoyée. Elle deviendra publique, et elle sera publiée sous ton compte GitHub <compte> : n'importe qui pourra la lire. »
- `gh` absent ou non connecté : « Voici la leçon exacte qui sera envoyée. Elle deviendra publique : n'importe qui pourra la lire. Avant de l'envoyer, je te la remontrerai avec le compte qui la publiera. »

Le texte suit les rubriques du formulaire d'issue du dépôt :

```markdown
# Leçon : <la leçon en quelques mots>

### Leçon générale
<la leçon, en une ou deux phrases>

### Domaine
<le domaine, ou « général »>

### Contexte (sans données)
<ce qui l'a fait naître, en version générale>

### Texte d'origine
<la version générale dans la langue de l'utilisateur, ou « sans objet » si elle est en français>
```

La première ligne, sans `# `, devient le titre de l'issue. Elle ne contient ni guillemet droit `"` ni barre oblique inverse `\` : Windows PowerShell 5.1 les déformerait en passant le titre à `gh`.

### 4. Le « oui »

Attends un « oui » donné pour **ce texte précis**, après qu'il a été montré. Un texte modifié, même d'un mot, se montre de nouveau en entier et demande un nouveau « oui ». Une réponse vague (« pourquoi pas », « vas-y pour tout ») n'en est pas un : repose la question pour cette leçon. Un « oui » ne vaut que pour une leçon, jamais pour les suivantes. Sans ce « oui », rien n'est écrit dans `a-partager/`.

### 5. L'envoi

1. Écris le texte validé, tel quel, dans `a-partager/AAAA-MM-JJ-<sujet>.md` (sujet en minuscules avec des tirets), avec ton outil d'écriture de fichier et en UTF-8 sans BOM, jamais par une commande du shell. Le titre et le corps partent de ce fichier : aucun texte de la leçon ne passe par une chaîne que le shell interprète, si bien que ce qui part est exactement ce qui a été montré. **Mets-le aussitôt en file** (geste « Mettre en file », plus bas), avant toute commande `gh` : le retrait de la file marche alors après un envoi réussi, et un envoi interrompu laisse une trace. Si le texte change ensuite, réécris le fichier et recommite-le.
2. **Si `gh` est connecté sur github.com**, montre la commande exacte, le chemin réel du fichier et le titre lu dans le fichier, puis lance-la. Le titre est lu dans la première ligne du fichier, et passé par une variable que le shell ne relit pas.

   bash, zsh, Git Bash :

   ```bash
   M="$HOME/.oholiab/memoire"
   P=$(git -C "${M:?}" rev-parse --show-prefix) && [ -z "$P" ] &&
   F="$M/a-partager/AAAA-MM-JJ-<sujet>.md" &&
   T=$(head -n 1 "$F" | tr -d '\r') && T=${T#'# '} &&
   gh issue create --repo github.com/VictoireNdala/oholiab --label leçon --label "à trier" --title "$T" --body-file "$F"
   ```

   PowerShell :

   ```powershell
   $ErrorActionPreference = 'Stop'
   $M = "$env:USERPROFILE\.oholiab\memoire"
   if (-not $env:USERPROFILE -or -not $M) { throw "chemin de la mémoire indéfini : arrêt" }
   $P = git -C "$M" rev-parse --show-prefix
   if ($LASTEXITCODE -or $P) { throw "$M n'est pas la racine du dépôt de la mémoire : arrêt" }
   $F = "$M\a-partager\AAAA-MM-JJ-<sujet>.md"
   $T = (Get-Content -LiteralPath "$F" -TotalCount 1 -Encoding UTF8) -replace '^# ', ''
   gh issue create --repo github.com/VictoireNdala/oholiab --label leçon --label "à trier" --title $T --body-file "$F"
   ```

   - Réussite : montre l'adresse de l'issue que `gh` renvoie ; c'est la preuve. Retire le fichier de la file (« La file dans la mémoire », plus bas).
   - Échec parce qu'une étiquette est introuvable (l'erreur nomme `leçon` ou `à trier`) : `gh` résout les étiquettes avant de créer l'issue, donc rien n'a été créé. Relance la même commande sans les `--label` : c'est le même texte, déjà couvert par le « oui ». Dis à l'utilisateur que l'issue part sans étiquette ; les mainteneurs la retrouvent par le préfixe « Leçon : » de son titre. S'il préfère attendre, ou si ce nouvel essai échoue aussi, le fichier reste en file.
   - Autre échec ou délai dépassé : montre l'erreur. Une issue a pu être créée malgré l'erreur : avant tout nouvel essai, cherche-la (« Chercher une issue déjà créée », plus bas). Sinon, le fichier reste en file. Ne cherche aucun autre canal.

3. **Si `gh` n'est pas installé ou pas connecté**, le fichier est déjà en file : dis-le une seule fois, dans ce message : la leçon attend sur cette machine et sera reproposée au début d'un travail, une fois `gh` installé ; `gh auth login` le connecte s'il est installé (ne le lance pas à sa place), sinon il faut l'installer et avoir un compte GitHub ; à tout moment, l'utilisateur peut aussi demander de retirer la leçon de la file ou de ne plus la proposer (« Sans `gh` », plus bas). Ce rappel ne se répète pas.

N'envoie jamais une leçon par un autre moyen (requête web, courriel, autre dépôt).

### Chercher une issue déjà créée

Seulement après un « oui » donné pour ce texte, et juste avant `gh issue create` : la recherche n'envoie aucun texte de la leçon, mais elle sort de la machine sous le compte de l'utilisateur. Liste ses issues sur le dépôt, puis compare toi-même chaque titre, caractère pour caractère, avec la première ligne du fichier sans `# ` :

```bash
gh issue list --repo github.com/VictoireNdala/oholiab --author "@me" --state all --limit 200 --json title,url
```

La même ligne marche en PowerShell ; `"@me"` reste entre guillemets, sinon PowerShell lit `@me` comme une variable. Le titre ne passe pas dans la requête : la comparaison est exacte, et aucun mot du titre ne peut être pris pour un opérateur de recherche. Si un titre est identique, montre l'adresse de l'issue, ne crée rien, et retire le fichier de la file : la leçon est déjà partagée.

### La file dans la mémoire

Chaque bloc commence par l'en-tête de son shell. Les lignes git sont les mêmes en bash et en PowerShell : en bash, enchaîne-les par `&&` ; en PowerShell, fais suivre chacune de `if ($LASTEXITCODE) { throw … }`.

| Geste | Commandes, après l'en-tête |
|---|---|
| Mettre en file | `git -C "$M" add -- "a-partager/<fichier>"` puis `git -C "$M" commit -m 'Mettre en attente la leçon : <sujet>'` |
| Retirer de la file (envoyée, déjà partagée, ou retirée sur accord) | `git -C "$M" rm -q -- "a-partager/<fichier>"` puis `git -C "$M" commit -m 'Retirer de la file la leçon : <sujet>'` |
| Ne plus proposer | créer le dossier (`mkdir -p "$M/a-partager/ne-plus-proposer"` en bash, `New-Item -ItemType Directory -Force "$M\a-partager\ne-plus-proposer"` en PowerShell), puis `git -C "$M" mv -- "a-partager/<fichier>" "a-partager/ne-plus-proposer/<fichier>"` et `git -C "$M" commit -m 'Ne plus proposer la leçon : <sujet>'` |

### 6. Le nouvel essai, à l'usage suivant

Au début d'un travail, si `a-partager/` contient directement une leçon (un fichier autre que `.gitkeep` ; le sous-dossier `ne-plus-proposer/` ne compte pas), pour chaque leçon, une à la fois :

1. Ne lance pas `gh auth status` : il contacte GitHub, ce qui attend un « oui ». Regarde seulement si la commande `gh` existe (`command -v gh`, `Get-Command gh`). Absente : ne dis rien et passe au travail, le rappel a été fait à la mise en file.
2. Présente la leçon par son titre et pose la question : « Une leçon attend d'être partagée : <titre>. Veux-tu la partager ? Si oui, je vérifie d'abord que `gh` est connecté, puis je te remontre le texte. » Ce « oui » n'autorise que cette vérification et la nouvelle présentation du texte.
3. Sur « oui » : lance `gh auth status --hostname github.com`. S'il échoue, dis-le en une phrase (la leçon reste en file ; `gh auth login` connecte `gh`) et passe au travail. S'il réussit, montre de nouveau le texte en entier avec l'annonce du point 3, compte compris, et redemande le « oui » : celui d'avant ne vaut pas pour ce texte.
4. Sur ce second « oui » : cherche une issue déjà créée, puis, s'il n'y en a pas, l'envoi du point 5 à partir du fichier déjà écrit et déjà en file (saute son premier point).
5. Sur « non », à l'une ou l'autre question, propose trois choix, applique celui de l'utilisateur et commite s'il y a lieu :
   - la laisser en file : elle sera reproposée au prochain travail ;
   - la retirer de la file : le fichier est supprimé, la leçon reste dans `lecons.md` ;
   - la garder sans plus la proposer : le fichier passe dans `a-partager/ne-plus-proposer/`.

### Sans `gh`

Quand l'utilisateur demande où en sont ses leçons, dis combien attendent dans `a-partager/` et propose trois choix, sans avoir besoin de `gh` : les garder en file, en retirer une, ou ne plus la proposer. Applique le geste de la table « La file dans la mémoire » et commite.
