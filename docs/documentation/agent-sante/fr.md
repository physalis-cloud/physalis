# Agent Santé : versions publiées

L'agent Santé relève la configuration d'un serveur pour le service Santé de Physalis. Il ne change
aucun réglage, n'ouvre aucun port et ne relève aucun secret. Son code est public :
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Cette page donne l'adresse et l'empreinte de référence de l'installeur. Avant de coller la commande
affichée par Physalis, comparez-les : elles doivent être identiques.

| Version | Empreinte SHA-256 de `install.sh` |
|---|---|
| 0.3.0 | `2c9ef003c8c6236c46dd58b7631ff09c60d21f81f5c0c6919535900674f93e41` |

Adresse : `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.3.0/install.sh`

**Si l'adresse ou l'empreinte diffère, n'installez pas** et écrivez-nous à
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Vérifier sur le serveur

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.3.0/install.sh &&
echo "2c9ef003c8c6236c46dd58b7631ff09c60d21f81f5c0c6919535900674f93e41  install.sh" | sha256sum -c
```

La réponse attendue est `install.sh: OK`. L'installeur vérifie ensuite lui-même que le paquet est
signé par la clé de Physalis, et s'arrête sinon. Empreinte de cette clé :
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Surveiller les accès et les conteneurs (facultatif)

La veille est éteinte après l'installation. Vous l'activez, et l'arrêtez, sur le serveur :

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --activer-veille
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --arreter-veille
```

Toutes les 15 minutes, elle envoie à Physalis ce qui est nouveau :

- les connexions SSH réussies : compte, méthode, empreinte de la clé, **adresse IP** et heure ;
- ce qui permettrait à un intrus de rester : comptes, clés SSH, droits d'administration, tâches
  planifiées et services ;
- les programmes lancés depuis un dossier temporaire ou la mémoire, ou au nom d'un mineur connu ;
- les conteneurs, vus depuis le serveur, sans rien y exécuter : nom, image, date de création, droits
  sur le serveur, programmes suspects, shells et outils de téléchargement, adresses Internet que
  contacte une base de données et, toutes les six heures, chemins des fichiers exécutables ou
  sensibles ajoutés ou modifiés, avec une empreinte pour les sensibles. Ce qui est dans un volume n'est pas lu.

Une veille activée avant la version 0.3.0 ne porte que sur les accès, et la mise à jour ne l'élargit
pas. Relancez `--activer-veille` pour y ajouter les conteneurs.

Elle n'envoie jamais le commentaire d'une clé, une ligne de commande, une variable
d'environnement ni le contenu d'un fichier.

Physalis efface une connexion 90 jours après sa dernière apparition, et un incident confirmé un an
après son traitement. Pour voir ce qui partirait : `sudo /usr/local/lib/physalis-sante/physalis-sante-veille --lisible`.

La veille observe et alerte ; elle ne bloque rien.

## Désinstaller

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
