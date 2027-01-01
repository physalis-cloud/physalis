# Agent Santé : versions publiées

L'agent Santé relève la configuration d'un serveur pour le service Santé de Physalis. Il ne change
aucun réglage, n'ouvre aucun port et ne relève aucun secret. Son code est public :
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Cette page donne l'adresse et l'empreinte de référence de l'installeur. Avant de coller la commande
affichée par Physalis, comparez-les : elles doivent être identiques.

| Version | Empreinte SHA-256 de `install.sh` |
|---|---|
| 0.1.0 | `ce42a604055cd4649279584a0521cee8d6abf952575e263c49cfd47f2ff622c2` |

Adresse : `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.0/install.sh`

**Si l'adresse ou l'empreinte diffère, n'installez pas** et écrivez-nous à
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Vérifier sur le serveur

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.0/install.sh &&
echo "ce42a604055cd4649279584a0521cee8d6abf952575e263c49cfd47f2ff622c2  install.sh" | sha256sum -c
```

La réponse attendue est `install.sh: OK`. L'installeur vérifie ensuite lui-même que le paquet est
signé par la clé de Physalis, et s'arrête sinon. Empreinte de cette clé :
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Désinstaller

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
