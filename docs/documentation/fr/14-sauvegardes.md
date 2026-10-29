---
title: Sauvegardes
order: 14
icon: RiDatabase2Line
summary: Sauvegarder automatiquement les bases de données, les fichiers et le dépôt Git de vos projets, chiffrés, vers vos serveurs ou un stockage S3 — environnement par environnement.
---

# Sauvegardes

Physalis sauvegarde automatiquement les **bases de données**, les **fichiers** et
le **dépôt Git** de vos projets, **chiffrés**, vers les destinations que vous
choisissez. Le principe :
seul du **contenu chiffré** quitte votre VPS — Physalis ne voit jamais vos
données, et ne détient pas la clé de déchiffrement.

## Comment ça marche

Au déploiement d'un projet, Physalis ajoute un **agent** (conteneur compagnon) à
côté de votre application. Cet agent :

1. se connecte à votre base, fait un `dump` ;
2. le **compresse et le chiffre** localement ;
3. l'envoie vers **chacune de vos destinations** : un VPS (en SFTP) ou un
   stockage compatible S3.

Toutes les connexions sont **sortantes** : l'agent appelle Physalis et la
destination, rien n'entre. Le dump en clair ne quitte jamais le serveur de votre
projet.

## Prérequis : les destinations

Les destinations se règlent **par organisation**, dans **Compte → Backup**
(propriétaires et administrateurs de l'organisation). Jusqu'à **5** : chaque
archive, chiffrée une seule fois, est copiée sur **toutes** les destinations
actives, chaque projet dans son sous-dossier.

- **VPS (SSH)** : un serveur de l'organisation et un chemin.
- **S3** : tout stockage compatible (OVH, Scaleway, AWS, MinIO…) — endpoint,
  bucket, région, préfixe et clés d'accès.

Pour chaque destination, vous choisissez qui supprime les anciennes sauvegardes :

- **l'agent**, selon la rétention du projet (la clé doit pouvoir supprimer) ;
- **le bucket** (S3) ou **personne** (SSH) : l'agent n'efface jamais rien ;
- **l'agent, sur un bucket versionné** (S3, recommandé) : une sauvegarde
  supprimée n'est que masquée, et la clé n'a pas le droit d'effacer
  définitivement une version. Même volée, elle ne peut rien détruire.

Le bouton **« Tester les destinations »** (onglet Backup d'un projet) écrit,
relit et supprime un petit fichier sur chaque destination. Il signale aussi une
clé qui en peut plus que nécessaire : une clé qui peut supprimer alors que le
bucket s'en charge, ou une clé qui ouvre un shell sur le serveur.

### Clé SSH dédiée (recommandé)

Par défaut, une destination VPS utilise la clé de **déploiement** du serveur,
qui donne un accès complet au serveur. Cette clé se retrouve dans la
configuration de chaque projet sauvegardé.

Le bouton **« Clé dédiée »** d'une destination VPS la remplace par une clé
**propre à la destination**, générée par Physalis. Sur le serveur, elle n'ouvre
qu'un compte sans shell, **enfermé** dans le dossier des sauvegardes (SFTP seul) :
même volée, elle ne donne accès ni au serveur, ni aux autres projets, ni aux
sauvegardes d'une autre organisation.

- **« Installer automatiquement »** : Physalis se connecte au serveur avec sa clé
  de déploiement et lance un script d'installation (affiché dans la commande
  manuelle) : compte dédié, dossier enfermé, configuration SSH vérifiée avant
  rechargement. Il faut que le compte de déploiement soit `root` ou puisse
  utiliser `sudo` sans mot de passe. L'empreinte du serveur est relevée au
  premier contact, puis vérifiée.
- **« Commande manuelle »** : si Physalis ne peut pas joindre le serveur
  (pare-feu, `sudo` avec mot de passe), faites l'installation vous-même, sans
  modifier le script :
  1. sur le serveur, créez le fichier : `nano install-physalis-backup.sh` ;
  2. collez-y tout le script affiché, enregistrez et quittez ;
  3. lancez la commande affichée sous le script (elle contient les valeurs de
     la destination) : `sudo bash install-physalis-backup.sh pbk-… rw …` ;
  4. le script doit finir par `OK physalis-backup …` ; cliquez alors sur
     **« J'ai lancé la commande »**.
- **Sauvegardes déjà présentes** : elles sont déplacées dans le compte dédié et
  l'historique est mis à jour ; les restaurations continuent de fonctionner. Les
  autres dossiers du chemin ne sont pas touchés.
- **Ensuite** : **redéployez sans attendre** les projets sauvegardés (jusque-là,
  leur agent garde l'ancienne clé et ses sauvegardes échouent), puis lancez
  **« Tester les destinations »** : le résultat doit être « OK », sans
  avertissement sur le shell.

> Une destination VPS **« jamais supprimées »** refuse la suppression, mais un
> fichier existant peut encore être réécrit, et les sauvegardes de **fichiers**
> (restic) n'y sont pas possibles. Pour une copie vraiment non effaçable,
> utilisez un **bucket S3 versionné**.

## Activer le backup d'un projet

Dans l'onglet **Backup** du projet :

1. choisissez l'**environnement** à sauvegarder (prod par défaut ; d'autres
   environnements s'ajoutent ensuite, voir ci-dessous) ;
2. les **bases de données** (et, pour Supabase, les fichiers et la clé de
   chiffrement) sont détectées automatiquement depuis le `docker-compose` et les
   secrets — vérifiez et ajustez la liste ;
3. réglez la **planification** : heure UTC et intervalle en jours, ou une
   fréquence **toutes les N heures** pour une entrée donnée ;
4. réglez la **rétention** : toutes les sauvegardes des H dernières heures, puis
   une par jour, par semaine et par mois. Un tableau permet des valeurs
   **différentes par destination** (vide = valeur du projet) ;
5. enregistrez.

La sauvegarde démarre au **prochain déploiement** de l'environnement (l'agent
est injecté à ce moment-là). La rétention par destination est prise en compte au
redéploiement suivant.

## Plusieurs environnements

Un projet peut sauvegarder **plusieurs environnements**, par exemple une pile
Supabase et une instance n8n déployées à côté. Chacun a **son propre agent**,
dans sa pile, avec ses entrées, sa planification, sa rétention et son
chiffrement : un agent ne voit jamais les bases ni les volumes d'une autre pile.

- L'onglet **Backup** affiche **un onglet par environnement sauvegardé**. Sa
  pastille donne l'état de la dernière sauvegarde : verte (réussie), rouge (en
  échec), grise (pas encore de sauvegarde, ou désactivée).
- Un **bandeau** signale une sauvegarde en échec sur un autre environnement que
  celui affiché.
- **« + Ajouter un environnement »** propose les environnements qui n'ont pas
  encore de sauvegarde. Une nouvelle sauvegarde démarre en **GPG** : passez-la
  en **Enveloppe KMS** (onglet Infos) **avant** de redéployer l'environnement.
- L'environnement d'une sauvegarde **ne se change pas** : pour en sauvegarder un
  autre, ajoutez-le.
- **Sur les destinations**, les archives d'un environnement ajouté vont dans
  `<projet>/envs/<environnement>/`. Les sauvegardes créées avant cette
  fonctionnalité restent dans `<projet>/`.
- **Renommer** un environnement sauvegardé (Paramètres du projet) : la sauvegarde
  suit le nouveau nom, mais ses archives changent de préfixe au déploiement
  suivant. L'agent n'élague plus les anciennes ; la rétention de la destination
  s'en charge.
- **Supprimer** un environnement désactive sa sauvegarde sans l'effacer :
  l'historique reste consultable.
- L'historique et les restaurations de chaque onglet ne montrent que son
  environnement.

## Dépôt Git

L'agent peut garder une copie du **dépôt Git** du projet (GitHub, GitLab,
Bitbucket) : il en tient un miroir sur le VPS, le met à jour juste avant chaque
sauvegarde, le contrôle (`git fsck`) et en archive un **bundle** complet,
chiffré comme les autres sauvegardes et copié sur les mêmes destinations.

**Ce qui est sauvegardé** : les branches, les tags et les notes. **Pas** les
pull requests, issues, wiki ni releases (ce ne sont pas des données du dépôt
Git). Git LFS : seuls les pointeurs sont sauvegardés.

**1. Créez un token dédié, en lecture seule** — jamais le token de la connexion
CI, qui peut écrire sur tous vos dépôts :

- **GitHub** : Settings → Developer settings → *Fine-grained tokens* → *Generate
  new token*. Propriétaire : l'organisation du dépôt ; *Only select
  repositories* → ce dépôt ; permission **Contents : Read-only**, rien d'autre.
  Si l'organisation l'exige, un de ses propriétaires doit **approuver** le token
  (*Settings → Personal access tokens → Pending requests*) : tant qu'il ne l'est
  pas, le token ne lit pas un dépôt privé.
- **GitLab** : projet → Settings → *Access tokens*, rôle *Reporter*, portée
  **read_repository**.
- **Bitbucket** : dépôt → Repository settings → *Access tokens*, permission
  **Repositories : Read**.

Un token a une date d'expiration (un an au plus chez GitHub) : notez-la. À
l'expiration, la sauvegarde échoue avec une **alerte** ; créez-en un nouveau et
remplacez le secret.

**2. Rangez-le comme secret** de l'environnement qui portera la sauvegarde (par
exemple `GIT_BACKUP_TOKEN`). Choisissez un environnement dont le
`docker-compose` **ne charge pas tout le `.env`** dans ses services
(`env_file: .env`) : sinon le token entrerait aussi dans le conteneur de
l'application.

**3. Ajoutez l'entrée** (Modifier → Ajouter une base, type **« Dépôt Git »**) :

| Champ | Exemple |
|---|---|
| Nom | `mon-app` |
| Hôte | `github.com`, `gitlab.com`, `bitbucket.org` ou votre GitLab |
| Chemin | `/organisation/mon-app.git` |
| Secret | `GIT_BACKUP_TOKEN` (vide pour un dépôt public) |
| Utilisateur HTTP | vide : celui de l'hôte (`x-access-token`, `oauth2`, `x-token-auth`) |

« Détecter » propose le dépôt lié au projet (GitHub, GitLab) dans
l'environnement par défaut, **inactif** tant que le secret n'est pas renseigné.

**4. Redéployez l'environnement**, puis forcez une sauvegarde. L'URL reste
**sans identifiants** : le token ne passe que par un en-tête HTTP, il n'est
écrit ni dans le miroir ni dans l'archive. Si l'hôte est injoignable ou refuse
le token, la sauvegarde **échoue** : jamais de copie de l'ancien état présentée
comme réussie. Un dépôt renommé ou déplacé (redirection) échoue aussi : mettez
le chemin à jour.

**Vérifier** une archive (Historique → « Vérifier ») : l'agent la déchiffre, la
clone et la contrôle, et ne remonte que des **comptes** (branches, tags,
commits), jamais un nom de branche ni un message.

**Remettre le dépôt en place** (à la main : l'agent n'a aucun droit d'écriture
sur vos dépôts) :

```bash
# 1. déchiffrer : en Enveloppe KMS avec la clé de secours (commande $R de la
#    section « Clé de secours » ci-dessous) ; en GPG, `gpg --decrypt` sur le VPS.
$R open --key physalis-recovery.key mon-projet-production-mon-app-20261029030000.bundle.penv
# 2. vérifier et cloner le bundle
git bundle verify mon-projet-production-mon-app-20261029030000.bundle
git clone --mirror mon-projet-production-mon-app-20261029030000.bundle mon-app.git
# 3. pousser vers un dépôt NEUF (jamais par-dessus l'original)
git -C mon-app.git push --mirror https://github.com/organisation/mon-app-restaure.git
```

## Chiffrement : GPG ou Enveloppe KMS

Deux modes, choisis par projet via le bouton **« Activer le chiffrement KMS »** /
**« Repasser en GPG »** :

- **GPG (legacy)** : l'agent génère une paire de clés **sur votre VPS**, la clé
  privée n'en sort jamais. Simple, mais une clé par serveur (pas de gestion
  centralisée, pas de restauration orchestrée).
- **Enveloppe KMS** (recommandé) : chaque archive est chiffrée par une **clé de
  données unique**, elle-même scellée par une **clé maître** qui ne quitte
  jamais le coffre cryptographique (OpenBao). Avantages : rotation, révocation
  et **audit** centralisés, robustesse **post-quantique** (chiffrement
  symétrique AES‑256), et surtout la **restauration en un clic** depuis Physalis.

Le changement de mode prend effet au **prochain déploiement**. Il **ne touche pas
aux accès** de votre base (utilisateurs, mots de passe). Les sauvegardes déjà
produites en GPG restent restaurables.

## Niveau de protection des destinations

« Tester les destinations » mesure aussi ce que la clé posée sur votre serveur
pourrait détruire si ce serveur était piraté. Chaque destination affiche un
niveau, et l'organisation affiche le meilleur :

| Niveau | Ce que cela veut dire |
|---|---|
| **0 · exposée** | La clé donne accès au-delà des sauvegardes (un shell sur le serveur de destination). |
| **1 · effaçable** | Accès limité aux sauvegardes, mais une suppression ordinaire les détruit. Protège d'une panne, pas d'un pirate. |
| **2 · limitée** | Une suppression ordinaire ne détruit rien ; seule une attaque ciblée le peut (purge des versions, reconfiguration du bucket, contournement de la gouvernance, écrasement). |
| **3 · non destructible par la clé** | Versioning actif, purge refusée, bucket non reconfigurable. |
| **4 · immuable** | Object Lock avec une rétention par défaut : chaque copie est indestructible pendant sa durée. |

**Réglage « Protection contre l'effacement »** (dans chaque destination) :

- **Standard** : l'agent supprime lui-même les anciennes sauvegardes, selon la rétention de chaque projet.
- **Renforcée** :
  - en **SSH**, le compte de sauvegarde ne peut plus rien supprimer, et c'est le serveur de destination qui fait le ménage au-delà de la durée choisie (30 jours par défaut). Physalis installe ce ménage avec la clé dédiée : après le changement, réinstallez la clé dédiée, puis redéployez les projets ;
  - en **S3**, une suppression ne fait que masquer la sauvegarde : le bucket doit être versionné. Le badge indique ce qu'il manque au bucket pour monter encore.

Aucune destination n'est refusée pour son niveau : cliquez sur le badge pour voir
les raisons et l'étape suivante. Quand un droit ne peut pas être vérifié, le
niveau le plus prudent est retenu.

> **Chez OVH** (constaté en octobre 2026) : la politique d'un utilisateur S3
> n'accepte pas `s3:DeleteObjectVersion`, et le rôle par défaut « ObjectStore
> operator » peut reconfigurer le bucket et **contourner le verrou de
> gouvernance**. Seul le mode **conformité** de l'Object Lock résiste à cette clé.

## Clé de secours : rouvrir une copie sans Physalis

En mode **Enveloppe KMS**, une archive ne s'ouvre qu'avec le coffre de Physalis.
La **clé de secours** lève cette dépendance : chaque sauvegarde est **aussi**
chiffrée pour une clé qui n'appartient qu'à vous. Une copie (bucket, NAS au
bureau, disque) se rouvre alors **sans Physalis, sans réseau**, par exemple si
Physalis était indisponible.

- **Une clé par organisation**, définie par un **propriétaire (OWNER)**
  seulement. Chaque changement est journalisé et notifié aux administrateurs.
- La paire est **générée chez vous** ; Physalis ne reçoit que la clé
  **publique**. Algorithme hybride X25519 + ML-KEM-768 (résistant au calcul
  quantique).
- Sont couvertes les sauvegardes produites **après** le prochain redéploiement
  de chaque projet, et les dépôts de fichiers **en entier**.

**Mise en place** (Compte → Backup automatisé → Clé de secours) :

1. Sur un poste avec Docker, générez la paire. Une phrase de passe vous est
   demandée :
   ```bash
   docker run --rm -it --user "$(id -u):$(id -g)" -v "$PWD:/work" -w /work \
     ghcr.io/physalis-cloud/physalis-backup-agent:<version> physalis-recovery keygen
   ```
2. Collez le contenu de `physalis-recovery.pub` dans Physalis, puis vérifiez que
   l'empreinte affichée est celle de `physalis-recovery fingerprint`.
3. Redéployez chaque projet sauvegardé.
4. Rangez `physalis-recovery.key` et sa phrase de passe **hors ligne** (coffre,
   papier, gestionnaire de mots de passe), **jamais** sur le NAS ni sur le
   serveur.

**Rouvrir une copie** (la commande exacte, avec la bonne version, est affichée
dans Physalis) :

```bash
R='docker run --rm -it --user "$(id -u):$(id -g)" -v "$PWD:/work" -w /work ghcr.io/physalis-cloud/physalis-backup-agent:<version> physalis-recovery'
# une base de données
$R open --key physalis-recovery.key projet-production-postgres-20261012030000.sql.gz.penv
# des fichiers (dépôt restic + son fichier de secours, déposé à côté)
$R restic --key physalis-recovery.key --recovery restic.physalis-recovery.json --repo ./restic -- restore latest --target ./restaure
```

L'outil exige OpenSSL 3.5 ou plus, que l'image apporte et qui manque à beaucoup
de systèmes (Ubuntu 24.04, Debian 12, Synology DSM). **Gardez une copie de
l'image avec vos sauvegardes** (`docker save`), au cas où le registre serait
injoignable le jour où vous en aurez besoin.

**Copie automatique sur un NAS** : faites lire le bucket S3 par le NAS (Synology
Cloud Sync, par exemple) avec un utilisateur S3 **en lecture seule**. Recopiez
le préfixe des archives **et** le dossier `restic/` : le fichier de secours d'un
dépôt est à côté de celui-ci (`restic/<préfixe>.physalis-recovery.json`).

## Forcer une sauvegarde

Le bouton **« Forcer maintenant »** demande une sauvegarde immédiate : l'agent
l'exécute à son prochain passage (sous une minute). Le résultat apparaît dans
l'historique.

## Historique

L'onglet **Backup** liste les sauvegardes (statut, fichier, taille, date),
**paginées par 10**. Une entrée en succès est restaurable (mode enveloppe).

## Restaurer une sauvegarde

Depuis l'historique, sur une sauvegarde réussie : bouton **« Restaurer »**. Deux
modes :

- **Nouvelle DB** (sûr, par défaut) : restaure dans une base **fraîche et vide**
  que vous créez au préalable. Idéal pour **vérifier** une sauvegarde ou repartir
  d'une copie sans toucher à la production.
- **Remplacer en place** : remplace le **contenu de la base courante** par la
  sauvegarde — la vraie **reprise après incident**. ⚠️ Les données actuelles de
  cette base sont **écrasées** ; à faire de préférence application à l'arrêt.

> **La restauration ne touche pas aux accès** (rôles, utilisateurs, mots de
> passe) : seul le **contenu** est restauré. Votre application se reconnecte
> normalement, avec les mêmes identifiants.

La restauration est **orchestrée** : Physalis demande à l'agent de tirer
l'archive, de la déchiffrer (via le coffre, à la demande et audité) et de la
restaurer **en local** sur votre serveur. Le contenu en clair ne transite jamais
par Physalis.

## Bon à savoir

- La restauration **« nouvelle DB »** exige une base cible **vide** (sinon elle
  est refusée, pour éviter tout écrasement accidentel).
- La restauration **« en place »** s'appuie sur les sauvegardes du mode
  **enveloppe** : utilisez une sauvegarde **récente** (forcez-en une au besoin).
- Si le coffre cryptographique est momentanément indisponible, une sauvegarde est
  **sautée** (reprise à la suivante) — **jamais** de sauvegarde en clair.
- Les archives **Redis**, **SQLite**, de **fichiers** et **Git** se
  **vérifient** depuis Physalis ; leur remise en place est manuelle (application
  arrêtée, ou nouveau dépôt pour Git).

## Sécurité

- Seul du **chiffré** quitte votre serveur ; les destinations ne stockent que
  des archives inexploitables sans le coffre ou votre clé de secours.
- Avec une **clé SSH dédiée**, une clé volée ne donne ni shell ni accès au reste
  du serveur ; avec un **bucket S3 versionné**, elle ne peut rien effacer
  définitivement.
- En mode **Enveloppe KMS**, la **clé maître ne quitte jamais** le coffre, et
  chaque client est **isolé** : la clé d'un client ne peut pas déchiffrer les
  sauvegardes d'un autre.
- Voir aussi : [Rotation des secrets](rotations) — qui utilise le même agent.
