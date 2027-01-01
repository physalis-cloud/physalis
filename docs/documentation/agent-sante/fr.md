# Agent Santé : versions publiées

L'agent Santé relève la configuration d'un serveur pour le service Santé de Physalis. Il ne change
aucun réglage, n'ouvre aucun port et ne relève aucun secret. Son code est public :
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Cette page donne l'adresse et l'empreinte de référence de l'installeur. Avant de coller la commande
affichée par Physalis, comparez-les : elles doivent être identiques.

| Version | Empreinte SHA-256 de `install.sh` |
|---|---|
| 0.2.0 | `be6e630dc5a81ab8dc74f8579e837796cb39ed6d4b3cd006913276e4cd073f4e` |

Adresse : `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.2.0/install.sh`

**Si l'adresse ou l'empreinte diffère, n'installez pas** et écrivez-nous à
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Vérifier sur le serveur

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.2.0/install.sh &&
echo "be6e630dc5a81ab8dc74f8579e837796cb39ed6d4b3cd006913276e4cd073f4e  install.sh" | sha256sum -c
```

La réponse attendue est `install.sh: OK`. L'installeur vérifie ensuite lui-même que le paquet est
signé par la clé de Physalis, et s'arrête sinon. Empreinte de cette clé :
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Surveiller les accès (facultatif)

La veille est éteinte après l'installation. Vous l'activez, et l'arrêtez, sur le serveur :

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --activer-veille
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --arreter-veille
```

Toutes les 15 minutes, elle envoie à Physalis ce qui est nouveau :

- les connexions SSH réussies : compte, méthode, empreinte de la clé, **adresse IP** et heure ;
- ce qui permettrait à un intrus de rester : comptes, clés SSH, droits d'administration, tâches
  planifiées et services ;
- les programmes lancés depuis un dossier temporaire ou la mémoire, ou au nom d'un mineur connu.

Elle n'envoie jamais le commentaire d'une clé, une ligne de commande ni le contenu d'un fichier.

Physalis efface une connexion 90 jours après sa dernière apparition, et un incident confirmé un an
après son traitement. Pour voir ce qui partirait : `sudo /usr/local/lib/physalis-sante/physalis-sante-veille --lisible`.

La veille observe et alerte ; elle ne bloque rien.

## Désinstaller

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
