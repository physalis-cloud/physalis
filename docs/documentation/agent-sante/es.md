# Agente Santé: versiones publicadas

El agente Santé lee la configuración de un servidor para el servicio Santé de Physalis. No cambia
ningún ajuste, no abre ningún puerto y no recoge ningún secreto. Su código es público:
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Esta página da la dirección y la huella de referencia del instalador. Antes de pegar el comando que
muestra Physalis, compárelas: deben ser idénticas.

| Versión | Huella SHA-256 de `install.sh` |
|---|---|
| 0.1.0 | `ce42a604055cd4649279584a0521cee8d6abf952575e263c49cfd47f2ff622c2` |

Dirección: `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.0/install.sh`

**Si la dirección o la huella es distinta, no lo instale** y escríbanos a
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Comprobar en el servidor

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.0/install.sh &&
echo "ce42a604055cd4649279584a0521cee8d6abf952575e263c49cfd47f2ff622c2  install.sh" | sha256sum -c
```

La respuesta esperada es `install.sh: OK`. Después, el propio instalador comprueba que el paquete
está firmado con la clave de Physalis, y se detiene si no lo está. Huella de esa clave:
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Desinstalar

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
