---
title: Extension navigateur
order: 8
icon: RiPuzzle2Line
summary: Remplissage des identifiants, codes 2FA, passkeys, profil et cartes bancaires depuis votre coffre Physalis.
---

# Extension navigateur

L'extension Physalis (Chrome / Firefox) met votre coffre à portée de main
sur le web : elle remplit vos identifiants et vos codes 2FA, propose
d'enregistrer les comptes que vous créez, génère des mots de passe sûrs,
gère les passkeys des sites, et remplit vos coordonnées et vos cartes
bancaires dans les formulaires.

> ✅ **Statut** : l'extension est **publiée sur les stores** — Chrome Web
> Store et Firefox Add-ons. Cette page décrit la **version 0.9.5**.
> Installez-la depuis l'encart affiché dans votre tableau de bord ou
> directement depuis le store de votre navigateur.

## Installation

L'**encart d'installation** apparaît dans votre tableau de bord Physalis
tant que l'extension n'est pas détectée, avec le lien vers le store de
votre navigateur. Il disparaît dès qu'elle est installée.

Raccourci clavier pour ouvrir l'extension : **Alt + Maj + P**.

## Connexion

Deux façons de connecter l'extension à votre compte :

- **Depuis le web** : connectez-vous sur `<votre-slug>.physalis.cloud`.
  Si l'extension est installée, elle **récupère automatiquement** votre
  session. C'est le seul chemin pour les comptes SSO d'entreprise ou de
  connexion sociale (sans mot de passe Physalis).
- **Depuis la fenêtre de l'extension** : e-mail et mot de passe Physalis,
  plus le code de double authentification **si votre compte l'a activée**.

### Durée de connexion

Choisie au moment de la connexion (dans l'extension, ou sur la page de
connexion web) :

| Durée | Comportement |
|---|---|
| **1 h / 4 h / 8 h** | Déconnexion après cette durée **sans utiliser** l'extension, et au plus tard 24 h après la connexion |
| **Jusqu'au verrouillage** | Déconnexion au verrouillage de l'ordinateur ou à sa mise en veille, et au plus tard après 24 h |

Choisissez 1 h sur un poste partagé. La fermeture du navigateur
déconnecte toujours l'extension.

Une session par **installation** : se connecter sur Chrome ne ferme pas la
session de Firefox, mais une nouvelle connexion dans le même navigateur
remplace l'ancienne.

### Gérer ses sessions

Sur Physalis : **Mon compte** → section **Sécurité & accès** → **Sessions
plugin actives**. Vous y voyez les sessions ouvertes et pouvez en révoquer
une, par exemple après avoir oublié de vous déconnecter d'un poste.

## Remplir un identifiant

Dans un formulaire de connexion, l'extension place son **icône** dans le
champ. Un clic dessus ouvre, **sous le champ**, le menu des identifiants
enregistrés pour ce site (coffre personnel, coffres d'équipe, comptes et
services de vos projets). Choisissez une ligne : l'extension remplit, puis
valide le formulaire.

- **Connexion en deux étapes** (identifiant d'abord, mot de passe sur
  l'écran suivant) : l'extension enchaîne d'elle-même l'étape suivante.
- **Code 2FA** : si l'entrée a une double authentification, le code est
  rempli à l'écran qui le demande, juste après.
- **Bannière de connexion rapide** : quand votre coffre a un identifiant
  pour le site, une bannière en haut de la page de connexion propose de
  vous connecter en un clic. Les autres comptes du site sont dans son
  tiroir « Autres comptes ».
- **« Se connecter avec Google »** et autres connexions tierces :
  l'extension retient qu'un site s'ouvre avec tel fournisseur, et clique le
  bouton à votre place la fois suivante.
- **Formulaires dans un cadre** (aperçu d'un éditeur, widget de
  connexion) : pris en charge quand le cadre est du même site que la page.

Le menu ne demande le mot de passe à votre coffre qu'au moment où vous
choisissez une ligne, et ne s'ouvre que sur un geste de votre part. Il ne
propose jamais l'identifiant d'un autre site que celui de l'onglet.

## La fenêtre de l'extension

Cliquez l'icône Physalis de la barre d'outils :

- **Recherche** et onglets **Ce site**, **Coffre**, **Services**,
  **Comptes** ; favoris et entrées récentes en tête ;
- fiche de l'entrée à droite : afficher, copier, modifier, **Remplir la
  page** (seulement pour une entrée du site de l'onglet) ;
- **générateur de mot de passe** et ajout d'une entrée ;
- **QR code 2FA** : sur la fiche d'une entrée de votre coffre personnel,
  un bouton lit le QR code affiché à l'écran et ajoute la double
  authentification à l'entrée. L'image est lue dans l'extension et n'est
  jamais envoyée ;
- 🔔 **notifications** et nouveautés de votre tableau de bord ;
- 👤 **profil** et 💳 **cartes bancaires** (voir plus bas).

## Créer un compte sur un site

Sur un formulaire d'inscription, le menu sous le champ propose :

- **Générer un mot de passe sûr** : rempli dans le ou les champs « mot de
  passe » et copié dans le presse-papiers ;
- **Utiliser mon identifiant** et **Utiliser mon e-mail** : ceux de votre
  profil par défaut, affichés avant d'être remplis. Le menu s'ouvre sur le
  champ e-mail comme sur le champ nom d'utilisateur.

À l'envoi du formulaire, l'extension propose d'**enregistrer** le compte
— y compris sur les sites qui créent le compte sans recharger la page.

## Enregistrer un mot de passe

Quand vous vous connectez ou créez un compte avec un identifiant que votre
coffre ne connaît pas, une **bannière** propose de l'enregistrer dans votre
coffre personnel. Si le mot de passe a changé, elle propose de **mettre à
jour** l'entrée existante — à sa place, y compris quand c'est un compte ou
un service de projet.

« **Ne plus demander pour ce site** » ajoute le site à une liste que vous
retrouvez et modifiez dans les **Paramètres** (⚙) de l'extension.

## Codes 2FA des sites

Si une entrée contient une double authentification (clé `otpauth://`),
l'extension calcule le code elle-même et le remplit dans le champ du site
— sans copier-coller. Les réglages non standard (SHA-256, 8 chiffres,
période de 60 s) sont respectés. Le secret ne part jamais vers la page.

Voir [Coffres](coffres) pour ajouter une double authentification à une
entrée.

## Passkeys

Quand un site propose de créer une **passkey**, l'extension peut la ranger
dans votre coffre Physalis ; quand il demande une passkey pour vous
connecter, elle propose celles de votre coffre. Chaque création et chaque
connexion se confirment dans une fenêtre de l'extension. Les clés de
sécurité physiques (YubiKey…) restent gérées par le navigateur.

## Profil

Le **profil** (👤) regroupe vos coordonnées : prénom, nom, **identifiant**,
e-mail, téléphone, société, fonction, date de naissance, adresse et photo.
Vous le créez et le modifiez dans l'extension ou dans votre coffre, et
pouvez en avoir plusieurs (perso, pro) ; celui **par défaut** s'affiche à
l'ouverture de l'extension.

**Remplir la page** complète les champs visibles du formulaire : nom,
adresse, téléphone, date de naissance, photo de profil… Rien n'est
envoyé : vous relisez et validez vous-même.

## Cartes bancaires

L'icône 💳 liste les cartes de votre coffre personnel : nom, marque,
4 derniers chiffres et expiration. Ouvrez une carte pour afficher ou
copier le titulaire, le numéro, l'expiration, le cryptogramme et le code
PIN (masqués par défaut).

**Remplir la page** complète le titulaire, le numéro et la date
d'expiration du formulaire de paiement, y compris dans les champs sécurisés
des prestataires de paiement (Stripe, Adyen, Braintree…).

> 🔒 Le **cryptogramme n'est jamais rempli** : saisissez-le vous-même au
> moment de payer. Ni lui ni le code PIN ne quittent la fenêtre de
> l'extension.

Les cartes se créent et se modifient dans votre coffre, sur Physalis.

## Paramètres

Dans l'extension, ⚙ **Paramètres** :

- **Connexion automatique** : valider le formulaire après le remplissage ;
- **Menu dans la page** : ouvrir le menu au clic dans un champ de
  connexion vide (sinon, seulement au clic sur l'icône) ;
- **Bannière de connexion rapide** : l'afficher ou non ;
- **Sites ignorés** pour l'enregistrement des mots de passe ;
- **Durée de connexion** et langue (français, anglais, espagnol).

## Sécurité de l'extension

| Garantie | Mécanisme |
|---|---|
| Rien n'est rempli sans vous | Le menu, la bannière et la fenêtre ne remplissent qu'à votre clic ; une page ne peut pas déclencher de remplissage |
| Pas d'identifiant sur un faux site | Votre coffre ne rend un mot de passe que pour le site auquel il est rattaché |
| Pas de fuite vers un cadre caché | Les identifiants ne vont qu'à la page principale (et ses cadres de même site), une carte qu'aux cadres de paiement admis ; fiches et cartes ne remplissent que des champs visibles |
| Rien d'écrit sur le disque | Mots de passe, fiches et cartes restent en mémoire, le temps de les afficher ou de les remplir |
| Menus illisibles par la page | Menus et bannières dans un Shadow DOM fermé |
| Jeton de session protégé | Haché (SHA-256) côté serveur ; les passkeys exigent en plus une clé propre à l'installation, non exportable |
| Origine contrôlée | L'API de l'extension n'accepte que les origines de l'extension Physalis |
| Tout est journalisé | Chaque lecture d'identifiant, de fiche ou de carte et chaque enregistrement figurent dans le journal d'audit |

La politique de confidentialité de l'extension détaille ce qu'elle
envoie, reçoit et garde sur votre poste.

## Aller plus loin

- [Coffres](coffres) — où vivent les entrées que l'extension exploite
- [Premiers pas](premiers-pas) — créer son compte et activer la double
  authentification
