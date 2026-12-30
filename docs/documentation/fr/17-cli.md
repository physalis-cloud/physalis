---
title: CLI et fin des fichiers .env
order: 17
icon: RiTerminalBoxLine
summary: Injectez vos secrets dans vos commandes de développement, sans fichier .env sur le disque.
---

# CLI et fin des fichiers .env

La CLI `physalis` remplace les fichiers `.env` de vos projets. Au lieu de lire
un fichier en clair, votre application reçoit ses secrets **au lancement**,
dans les variables d'environnement de son processus. Rien n'est écrit sur le
disque.

```bash
physalis run -- npm run dev
```

## Installation

```bash
npm install -g physalis-cli
```

Node.js 18 ou plus récent. La CLI n'a aucune dépendance.

`physalis --version` affiche la version installée. Au plus une fois par jour,
la CLI vérifie s'il en existe une plus récente et le signale à la fin de vos
commandes, avec la commande de mise à jour (`npm install -g
physalis-cli@latest`). Elle ne le fait ni en CI, ni dans un script, ni dans le
shell d'un agent IA ; `PHYSALIS_NO_UPDATE_CHECK=1` la fait taire. La page
**Compte → Sécurité → Sessions CLI** affiche aussi la version de chaque session
et signale celles dont la CLI est à mettre à jour (à partir de la CLI 0.5.2).

## Se connecter : une session pour tous vos projets

```bash
physalis login --url https://<votre-slug>.physalis.cloud
```

1. La CLI affiche un **code** (par exemple `BCDF-GHJK`) et ouvre votre
   navigateur sur la page **Connecter un terminal**.
2. Vérifiez que le code affiché dans la page est **le même** que celui de
   votre terminal, puis cliquez sur **Approuver**.
3. La CLI reçoit une session valable **12 heures**, qui donne accès à **tous
   les projets** auxquels vous avez accès dans l'interface, avec les mêmes
   droits.

> ⚠️ N'approuvez une connexion que si vous venez de lancer `physalis login`
> vous-même. Quelqu'un qui vous envoie un lien d'approbation cherche à obtenir
> l'accès à votre compte.

Sans navigateur sur la machine (serveur, SSH), ajoutez `--no-browser` et
ouvrez l'adresse affichée depuis un autre appareil.

Vos sessions sont listées dans **Compte → Sécurité → Sessions CLI**, avec
l'appareil, l'adresse IP et la date d'expiration. Vous pouvez y couper une
session à tout moment. `physalis logout` coupe la session du terminal courant.

## Relier un projet : `.physalis.json`

À la racine de chaque projet, un fichier **sans aucun secret**, que vous
pouvez committer :

```json
{
  "url": "https://<votre-slug>.physalis.cloud",
  "project": "mon-projet",
  "env": "development"
}
```

La CLI le cherche dans le dossier courant **puis dans ses parents**, comme
git cherche `.git` : `physalis run` fonctionne depuis n'importe quel
sous-dossier du projet.

## Lancer vos commandes

Remplacez vos scripts par leur version `physalis run` :

```json
{
  "scripts": {
    "dev": "physalis run -- next dev",
    "db:migrate": "physalis run -- prisma migrate dev",
    "test": "physalis run -- vitest run"
  }
}
```

Avec Docker Compose, déclarez les variables sans valeur pour qu'elles viennent
du shell :

```yaml
services:
  app:
    environment:
      - DATABASE_URL
      - API_KEY
```

```bash
physalis run -- docker compose up
```

Si la récupération des secrets échoue (session expirée, droits insuffisants,
réseau), **la commande n'est pas lancée** : jamais d'application démarrée avec
des secrets manquants.

## Migrer un projet qui utilise un `.env`

1. Créez un environnement **development** dans le projet, avec des valeurs de
   développement uniquement. Ne mettez pas de secrets de production sur un
   poste de développement.
2. Importez votre `.env` depuis la page de l'environnement (**Importer**).
3. Remplacez le fichier par un `.env.example` qui ne contient **que les noms**
   des variables, et supprimez le `.env`.
4. Si un `.env` a déjà été committé, le supprimer ne suffit pas : cherchez-le
   dans l'historique (`git log --all -- .env`) et **renouvelez** les secrets
   qu'il contenait.

> ⚠️ Next.js et d'autres frameworks chargent encore `.env.local` et les
> fichiers `.env*` voisins s'ils existent, et leurs valeurs prennent alors le
> pas en silence. Supprimez-les tous.

> ⚠️ `physalis export > .env` recrée exactement le fichier en clair que
> `physalis run` évite. Réservez `export` aux cas qui l'exigent vraiment.

## Travailler hors ligne : `physalis pull`

`physalis run` a besoin du réseau. Pour coder sans connexion, `physalis pull`
écrit le `.env` du projet. C'est la seule commande, avec
`physalis accounts --output`, qui écrit des secrets en clair sur le disque, donc
elle est encadrée :

- **environnements de développement uniquement** (`development`, `dev`,
  `local`, `test`, `testing`, `sandbox`) : la production et `staging` sont
  refusés, par la CLI et par Physalis ;
- **le fichier doit être ignoré par git** : sinon la CLI refuse de l'écrire,
  pour qu'il ne finisse pas committé ;
- il est écrit lisible par vous seul (`0600`), et chaque `pull` apparaît dans
  le journal d'audit comme un **export**.

```bash
physalis pull                 # .env à la racine du projet
physalis pull --output .env.local
```

Supprimez le fichier dès que vous n'en avez plus besoin.

## Comptes de test : `physalis accounts`

Les comptes de l'onglet **Accès** d'un projet (admin de démo, comptes de test
par rôle…) se récupèrent avec `physalis accounts`, par exemple pour recréer
sur un nouveau poste le fichier des comptes qu'utilisent vos tests de bout en
bout.

Seuls sortent les comptes cochés **« Lisible par la CLI »**. Par défaut, aucun
ne l'est : l'onglet Accès sert aussi à ranger des comptes de production, qu'une
session CLI ne doit pas emporter. Pour en autoriser plusieurs d'un coup,
onglet Accès → **Accès CLI**, cochez les comptes (ou ajoutez tous ceux d'un
tag), puis **Autoriser la CLI**.

```bash
physalis accounts                         # JSON sur la sortie standard
physalis accounts --tag test              # seulement les comptes du tag « test »
physalis accounts --format env            # ADMIN_USERNAME=… / ADMIN_PASSWORD=…
physalis accounts --output e2e/accounts.json
```

Le JSON contient un objet par compte : `name`, `username`, `password`. Avec
`--output`, mêmes garde-fous que `physalis pull` : le fichier doit être ignoré
par git, et il est écrit lisible par vous seul (`0600`).

- Il faut une session `physalis login` : un token machine (`sv_…`) ne lit pas
  ces comptes. Une session d'agent IA ne les lit pas en clair ; elle peut les
  **utiliser** avec `physalis run --accounts` (voir ci-dessous).
- Mêmes droits que le bouton « Révéler » de l'interface ; chaque compte rendu
  apparaît dans le journal d'audit (`ACCOUNT_REVEAL`, via la session CLI).
- Les comptes non autorisés ne sont jamais rendus : la CLI dit seulement
  combien il y en a, pour que vous sachiez quoi cocher.

### Injecter les comptes dans une commande : `physalis run --accounts`

Plutôt que d'écrire un fichier, `physalis run --accounts` ajoute les comptes
lisibles par la CLI aux variables de la commande, à côté des secrets :

```bash
physalis run --accounts -- npm run test:e2e
physalis run --accounts --tag test -- npx playwright test
```

Chaque compte donne deux variables, `<COMPTE>_USERNAME` et `<COMPTE>_PASSWORD`
(« Admin CR » → `ADMIN_CR_USERNAME`, `ADMIN_CR_PASSWORD`). Un secret du même nom
garde la priorité, et la CLI le signale. Les mots de passe sont masqués avec les
secrets quand le masquage est actif (`--mask`, d'office chez un agent IA). Si
aucun compte n'est autorisé, la commande n'est pas lancée.

C'est **la seule façon pour un agent IA d'utiliser ces comptes**, et seulement
si vous l'avez permis en approuvant sa session (voir ci-dessous).

## Travailler avec un agent IA (Claude Code, Hermes, Codex…)

Un agent de code a **sa propre session**, distincte de la vôtre.

```bash
physalis login --ai          # à lancer depuis VOTRE terminal
```

Dans le navigateur, la demande est marquée **Agent IA**. Vous cochez les
projets et environnements que l'agent peut lire :

- **environnements de développement uniquement** : la production et `staging`
  ne sont même pas proposés ;
- vous ne pouvez ouvrir que ce que vous lisez vous-même, et vos droits restent
  appliqués : si vous perdez l'accès à un projet, l'agent le perd aussi ;
- l'agent lit **en lecture seule** et ne peut **jamais** télécharger de `.env` ;
- chaque lecture est tracée comme venant de l'agent, et la session (12 h) se
  coupe seule depuis **Compte → Sécurité → Sessions CLI**, qui affiche ce
  qu'elle peut lire.

Dans le shell de l'agent, la CLI **n'utilise que la session IA**, jamais la
vôtre, et refuse tout ce qui afficherait une valeur : `physalis export`,
`pull`, `accounts`, `secrets get` et `secrets --reveal` (`physalis secrets` ne
montre que les noms). L'agent **utilise** les secrets avec `physalis run`, il
ne les lit pas.

La CLI reconnaît d'office ces agents, par la variable qu'ils posent dans les
commandes qu'ils lancent ; `physalis whoami` affiche celui qu'elle a reconnu :

| Agent | Variable |
|---|---|
| Claude Code | `CLAUDECODE=1` |
| Hermes Agent | `HERMES_AGENT=true`, `AI_AGENT=hermes-agent` |
| OpenCode | `OPENCODE=1`, `AI_AGENT=opencode` |
| Codex CLI | `CODEX_THREAD_ID` |
| Gemini CLI | `GEMINI_CLI=1` |
| Goose | `GOOSE_TERMINAL=1` |
| Cline (terminal VS Code) | `CLINE_ACTIVE=true` |
| Cursor | `CURSOR_AGENT=1` |

Pour un autre agent (Aider, Copilot, Windsurf…), posez `PHYSALIS_AGENT=1` dans
l'environnement de son terminal, puis vérifiez avec `physalis whoami`.

Si votre agent a une liste de refus, ajoutez-y au moins la lecture de
`~/.physalis/`. Pour Claude Code, `physalis ai-rules` donne les règles à coller
dans `.claude/settings.json` ; pour Hermes, c'est `approvals.deny` dans
`~/.hermes/config.yaml`. Si l'agent exécute ses commandes ailleurs que sur
votre poste (conteneur Docker, serveur SSH), la CLI et `physalis login --ai`
doivent y être.

N'ouvrez pas votre propre session sur le compte système où tourne l'agent : il
lui suffirait de retirer sa variable pour s'en servir.

Chez l'agent, `physalis run` **masque d'office** les valeurs dans la sortie :
un `printenv` accidentel n'affiche que `<masqué par Physalis>`. Vous pouvez
activer le même masquage pour vous avec `physalis run --mask` (la commande perd
alors ses couleurs et ses invites interactives).

> ⚠️ Un agent qui **transforme** une valeur avant de l'afficher (base64,
> découpage) la verrait quand même : aucun outil d'injection ne peut
> l'empêcher. Le masquage et les règles de refus évitent l'accident ; ce qui
> borne réellement l'agent, c'est son périmètre, choisi par vous et limité au
> développement.

**Comptes de test pour l'agent.** Sous chaque projet coché, la page
d'approbation propose aussi **« Comptes applicatifs »**, décochée par défaut
(elle n'apparaît que si le projet a des comptes lisibles par la CLI). Cochée,
l'agent peut lancer `physalis run --accounts -- <commande>` : il reçoit les
comptes « Lisible par la CLI » du projet, sauf ceux rattachés à un environnement
hors développement, mots de passe masqués dans sa sortie. Il ne peut pas lancer
`physalis accounts`, qui les afficherait en clair. Chaque compte reçu est tracé
comme lu par l'agent. Une session approuvée sans cette case n'y a pas accès :
pour l'ajouter, relancez `physalis login --ai`.

Comme pour les secrets, le masquage évite l'accident, il n'empêche pas un agent
décidé de lire ces mots de passe. Ne cochez « Lisible par la CLI » que sur des
comptes de test.

## Agent SSH : se connecter sans clé sur le disque

Générez une clé dans **Coffre → Clés SSH** (ou importez la vôtre, puis
supprimez-la de `~/.ssh`), copiez sa clé publique sur vos serveurs ou sur
GitHub, puis :

```bash
physalis ssh-agent start
```

et, dans `~/.ssh/config`, pour les hôtes concernés :

```
Host github.com prod-*
  IdentityAgent ~/.physalis/agent.sock
```

`ssh`, `git push` et la signature de commits passent alors par Physalis :
**la clé privée ne quitte jamais Physalis**, c'est lui qui signe, et chaque
signature est journalisée (clé, appareil, compte SSH visé). Couper votre
session coupe l'agent à la connexion suivante.

> ⚠️ Sans connexion à Physalis, l'agent ne peut pas signer. Gardez toujours une
> clé de secours hors Physalis pour vos serveurs critiques.

## Plusieurs organisations, plusieurs instances

Les sessions sont rangées **par instance**. Si vous travaillez pour deux
organisations sur deux instances Physalis, connectez-vous une fois à chacune :
le champ `url` du `.physalis.json` choisit la bonne session.

## Dans la CI

En intégration continue, utilisez un **token machine** (`sv_…`), créé dans
l'interface et limité à un projet et un environnement, passé par la variable
`PHYSALIS_TOKEN`. Il prime sur la session stockée.

```bash
PHYSALIS_TOKEN=sv_… physalis run -p mon-projet -e production -- npm run build
```

Un token machine reste valide jusqu'à sa révocation dans l'interface, sauf si
vous lui donnez une **date de fin** (un an au plus), à sa création ou plus tard.
Passé cette date, il est refusé : remplacez-le avant. En self-host, la date de
fin arrive avec la version 1.8.

## Ce que la CLI protège, et ce qu'elle ne protège pas

- ✅ **Plus de fichier `.env` qui traîne** : rien à voler dans un dépôt, une
  sauvegarde du poste ou un portable perdu.
- ✅ **Accès révocable et tracé** : chaque lecture apparaît dans le journal
  d'audit, attribuée à votre compte et à la session CLI ; couper la session
  coupe l'accès à la requête suivante.
- ✅ **Mêmes droits que dans l'interface**, re-vérifiés à chaque lecture : un
  projet qui vous est masqué, ou une organisation que vous quittez, n'est plus
  lisible.
- ⚠️ **Les secrets injectés restent lisibles par votre utilisateur** pendant
  que la commande tourne (comme avec tout outil d'injection) : la CLI protège
  des fichiers oubliés, pas d'un logiciel malveillant actif sur votre poste.
- ✅ **Votre session est rangée dans le trousseau du système** (macOS ;
  Linux avec GNOME Keyring ou KWallet) : un agent IA qui lirait
  `~/.physalis/config.json` n'y trouve pas votre accès. Sans trousseau
  (serveur, WSL, conteneur, Windows pour l'instant), elle reste dans ce fichier,
  lisible par vous seul (`0600`), et `physalis login` vous le signale.
- ⚠️ Le trousseau protège de la lecture d'un fichier, pas d'un logiciel
  malveillant actif : sous Linux, un programme lancé par votre utilisateur peut
  l'interroger. La durée courte de la session et sa révocation limitent
  l'effet d'un vol.
