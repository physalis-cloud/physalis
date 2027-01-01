# Agent Santé : versions publiées

L'agent Santé relève la configuration d'un serveur pour le service Santé de Physalis. Il ne change
aucun réglage, n'ouvre aucun port et ne relève aucun secret. Son code est public :
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Cette page donne l'adresse et l'empreinte de référence de l'installeur. Avant de coller la commande
affichée par Physalis, comparez-les : elles doivent être identiques.

| Version | Empreinte SHA-256 de `install.sh` |
|---|---|
| 0.1.1 | `1a2e243ec81edd740a07bd0b40fdd6f2e4dcd0956b71d74a72ee2d8b65034f65` |

Adresse : `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.1/install.sh`

**Si l'adresse ou l'empreinte diffère, n'installez pas** et écrivez-nous à
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Vérifier sur le serveur

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.1/install.sh &&
echo "1a2e243ec81edd740a07bd0b40fdd6f2e4dcd0956b71d74a72ee2d8b65034f65  install.sh" | sha256sum -c
```

La réponse attendue est `install.sh: OK`. L'installeur vérifie ensuite lui-même que le paquet est
signé par la clé de Physalis, et s'arrête sinon. Empreinte de cette clé :
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Désinstaller

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
