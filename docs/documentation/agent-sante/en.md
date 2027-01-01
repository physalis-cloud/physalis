# Santé agent: published versions

The Santé agent reads a server's configuration for the Physalis Santé service. It changes no
settings, opens no ports and collects no secrets. Its code is public:
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

This page gives the reference address and fingerprint of the installer. Before pasting the command
shown by Physalis, compare them: they must be identical.

| Version | SHA-256 fingerprint of `install.sh` |
|---|---|
| 0.1.1 | `1a2e243ec81edd740a07bd0b40fdd6f2e4dcd0956b71d74a72ee2d8b65034f65` |

Address: `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.1/install.sh`

**If the address or the fingerprint differs, do not install** and write to us at
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Check on the server

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.1.1/install.sh &&
echo "1a2e243ec81edd740a07bd0b40fdd6f2e4dcd0956b71d74a72ee2d8b65034f65  install.sh" | sha256sum -c
```

The expected answer is `install.sh: OK`. The installer then checks that the package is signed with
the Physalis key, and stops if it is not. Fingerprint of that key:
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Uninstall

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
