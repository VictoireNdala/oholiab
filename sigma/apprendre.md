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
- `a-partager/` : les leçons validées pour le partage, en attente d'envoi, un fichier par leçon.

Rien de propre au projet (noms, clients, données) n'entre dans la mémoire commune. La mémoire du projet reste dans le projet : son journal, ses décisions et ses règles critiques sont dans son dossier `docs/`.

### Premier usage

Si `~/.oholiab/memoire/` n'existe pas, crée-la et annonce-le à l'utilisateur en une ligne (le chemin et ce qu'elle contient).

1. Crée `domaines/` et `a-partager/`, chacun avec un fichier vide `.gitkeep` (git ne garde pas un dossier vide).
2. Crée `lecons.md`, réduit à son titre `# Leçons`.
3. Lance `git init` dans le dossier, puis un premier commit de ces fichiers. N'ajoute aucun dépôt distant.

Commandes (macOS, Linux, Git Bash) :

```bash
M=~/.oholiab/memoire
mkdir -p "$M/domaines" "$M/a-partager"
touch "$M/domaines/.gitkeep" "$M/a-partager/.gitkeep"
printf '# Leçons\n\n' > "$M/lecons.md"
git -C "$M" init && git -C "$M" add -A && git -C "$M" commit -m "Créer la mémoire personnelle d'Oholiab"
```

Sous Windows (PowerShell) :

```powershell
$M = "$env:USERPROFILE\.oholiab\memoire"
New-Item -ItemType Directory -Force "$M\domaines", "$M\a-partager" | Out-Null
New-Item -ItemType File "$M\domaines\.gitkeep", "$M\a-partager\.gitkeep" | Out-Null
Set-Content -Encoding utf8 "$M\lecons.md" "# Leçons`n"
git -C $M init; git -C $M add -A; git -C $M commit -m "Créer la mémoire personnelle d'Oholiab"
```

Sans git sur la machine : crée les mêmes fichiers sans dépôt, propose à l'utilisateur d'installer git, et saute les commits de cette fiche jusqu'à ce qu'il le soit.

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

Un fichier par domaine, `domaines/<domaine>.md`, nommé en minuscules avec des tirets (`droit-du-travail`, `brasserie-artisanale`). Le profil vaut pour le domaine entier : aucun nom de personne, de client ou de projet, aucune donnée du projet. Ce qui reste inconnu y figure en *inconnu*, avec ce qui le lèverait. Un profil de [connaissances/domaines/](connaissances/domaines/) suit le même format.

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
- <titre ou adresse> · <primaire ou secondaire> · <ce qu'elle établit> · consultée le AAAA-MM-JJ.

## Outils utiles
- <skill, connecteur ou logiciel> · <son bénéfice> · <son origine>.

## Questions de fond qui ont compté
- <la question> — <ce que sa réponse a changé>.
```

### Quand le profil s'écrit

1. **Étape 1 (Comprendre)** : quand le domaine est nouveau, [domaine-inconnu.md](natures/domaine-inconnu.md) mène à une ébauche du profil, que l'utilisateur valide avec la fiche « contexte ». Écris-la alors dans `domaines/<domaine>.md` de la mémoire personnelle, sans la commiter.
2. **Étape 7 (Apprendre)** : enrichis-la de ce que le travail a appris (un piège rencontré, une source qui a servi, un outil, une question qui a compté). Montre les ajouts, fais-les valider, puis commite le profil avec les leçons.

Si le travail s'arrête avant l'étape 7, le profil reste écrit mais non commité : au début du travail suivant, `git -C ~/.oholiab/memoire status` le montre ; propose de le commiter.

Un profil qui existe déjà dans la mémoire personnelle se lit en entier au début du travail et s'enrichit de la même façon à l'étape 7. Un profil commun ne se modifie pas : ce qui lui manque devient une leçon de son domaine, qui peut se partager.

## L'étape Apprendre

1. **Rétrospective.** Relis le journal, les preuves et les écarts au plan. Cherche ce qui a coûté (une erreur réelle, un aller-retour, une surprise), ce qui a bien marché et mérite d'être refait, et ce que le domaine t'a appris.
2. **Propose** les leçons, chacune au format d'une ligne, avec son contexte. Une leçon naît d'un fait du travail, pas d'une idée générale. Ce qui ne vaut que pour ce projet va dans ses propres documents (règle critique, décision, journal), pas dans la mémoire. Pour une petite correction, l'étape se réduit à une question : « Une leçon à garder ? »
3. **Fais valider** : l'utilisateur garde, corrige ou refuse chaque leçon. Une leçon refusée ne s'écrit nulle part.
4. **Écris** les leçons validées à la fin de `lecons.md`, et les ajouts validés du profil dans `domaines/<domaine>.md`.
5. **Commite** dans la mémoire personnelle, avec un message dans la langue de l'utilisateur :

   ```bash
   git -C ~/.oholiab/memoire add -A
   git -C ~/.oholiab/memoire commit -m "Leçons du AAAA-MM-JJ : <domaine>"
   ```

   **Ne pousse rien**, même si l'utilisateur a lui-même ajouté un dépôt distant à sa mémoire : pousser reste son geste.
6. **Montre la preuve** : la sortie de `git -C ~/.oholiab/memoire log -1 --stat`.
7. **Propose le partage** de chaque leçon qui vaut au-delà du projet (section suivante), une à la fois.

### Une leçon qui touche une règle d'Oholiab

Si une leçon remet en cause une règle de [SKILL.md](SKILL.md), d'une fiche ou de [principes.md](principes.md), elle devient une **proposition de modification**. Elle ne touche jamais au skill d'elle-même. Présente :

- le fichier et la règle actuelle, citée telle quelle ;
- la modification proposée, rédigée ;
- la raison : le fait du travail qui la justifie.

L'utilisateur l'accepte, la corrige ou la refuse. Acceptée, elle s'écrit dans `lecons.md` comme toute leçon, puis se propose au partage : c'est par là qu'elle peut entrer dans le skill, après le tri des mainteneurs. Ne modifie les fichiers du skill installé sur la machine que si l'utilisateur le demande en toutes lettres, en le prévenant qu'une mise à jour du skill effacera la modification.

## Le partage d'une leçon

Rien ne quitte la machine sans un « oui » pour ce texte précis. Un « oui » ne vaut que pour une leçon.

### 1. La question

Pour une leçon validée qui vaut au-delà du projet, pose cette question :

> Cette leçon pourrait servir aux autres. Veux-tu la partager ?

Un « non » clôt le partage de cette leçon : elle reste dans la mémoire personnelle, et la question ne se repose pas pour elle.

### 2. La réécriture en version générale

Réécris la leçon et son contexte de sorte qu'aucun lecteur n'y reconnaisse un projet, une personne ou un client. Retire :

- les noms de projet, de produit, d'entreprise, d'organisation ;
- les noms de personne, y compris celui de l'utilisateur, les pseudonymes et les identifiants de compte ;
- les noms de client, de partenaire, de fournisseur ;
- toute donnée : chiffres, montants, dates propres au projet, extraits de fichiers, de base de données ou de journaux, captures ;
- les adresses, liens, chemins de fichiers, noms de machines, de dépôts, de branches ;
- les secrets : clés, jetons, mots de passe, même partiels ;
- les noms propres au projet : tables, champs, variables, documents internes ;
- les détails rares (un lieu précis, un événement daté, un métier très étroit) qui suffiraient à reconnaître quelqu'un.

Garde le domaine, la leçon et le mécanisme qui l'a fait naître.

**Relis avant de montrer.** Reprends la liste ci-dessus point par point sur le texte réécrit, et dis à l'utilisateur que cette relecture est faite. Si la leçon ne tient plus une fois ces éléments retirés, dis-le et ne la propose pas au partage.

**Langue.** La leçon partagée part en français, langue des mainteneurs. Si l'utilisateur travaille dans une autre langue, joins le texte d'origine : sa version générale dans sa langue, relue avec la même liste.

### 3. Montrer le texte en entier

Montre dans ta réponse le texte complet qui partira, titre compris, et annonce-le ainsi : « Voici la leçon exacte qui sera envoyée. Elle deviendra publique : n'importe qui pourra la lire. » Le texte suit les rubriques du formulaire d'issue du dépôt :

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

La première ligne, sans `# `, sert aussi de titre à l'issue.

### 4. Le « oui »

Attends un « oui » donné pour **ce texte précis**. Un texte modifié, même d'un mot, se montre de nouveau en entier et demande un nouveau « oui ». Une réponse vague (« pourquoi pas », « vas-y pour tout ») n'en est pas un : repose la question pour cette leçon. Un « oui » ne vaut que pour une leçon, jamais pour les suivantes.

### 5. L'envoi

1. Écris le texte validé, tel quel, dans `a-partager/AAAA-MM-JJ-<sujet>.md` de la mémoire personnelle. Le corps passe par ce fichier, et non par la ligne de commande où il pourrait être déformé.
2. Vérifie `gh` : `gh auth status`.
3. **Si `gh auth status` réussit**, montre la commande exacte, titre et chemin compris, puis lance-la :

   ```bash
   gh issue create --repo VictoireNdala/oholiab --label leçon --label "à trier" --title "Leçon : <la leçon en quelques mots>" --body-file <chemin du fichier dans a-partager/>
   ```

   - Réussite : montre l'adresse de l'issue que `gh` renvoie ; c'est la preuve. Retire le fichier de `a-partager/` et commite (« Partager la leçon : <sujet> »).
   - Échec (réseau, étiquette absente, droits) : montre l'erreur, laisse le fichier dans `a-partager/` et commite-le. Ne cherche aucun autre canal.

4. **Si `gh` n'est pas installé ou pas connecté**, la leçon reste dans `a-partager/` : commite-la et dis à l'utilisateur qu'elle sera reproposée à l'usage suivant. Indique que `gh auth login` connecte `gh` ; ne le lance pas à sa place.

N'envoie jamais une leçon par un autre moyen (requête web, courriel, autre dépôt).

### 6. Le nouvel essai, à l'usage suivant

Au début d'un travail, si `a-partager/` contient une leçon (un fichier autre que `.gitkeep`) :

1. Lance `gh auth status`. S'il échoue, dis en une ligne combien de leçons attendent et que `gh auth login` permettrait de les envoyer, puis passe au travail.
2. S'il réussit, pour chaque leçon, une à la fois : montre de nouveau le texte en entier avec la mention « deviendra publique », et redemande le « oui ». Le « oui » d'avant ne vaut plus.
3. Sur « oui » : l'envoi du point 5, à partir du fichier déjà écrit. Sur « non » : propose de retirer le fichier de `a-partager/` ; sur accord, retire-le et commite. La leçon reste dans `lecons.md`.
