# Santé agent: published versions

The Santé agent reads a server's configuration for the Physalis Santé service. It changes no
settings, opens no ports and collects no secrets. Its code is public:
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

This page gives the reference address and fingerprint of the installer. Before pasting the command
shown by Physalis, compare them: they must be identical.

| Version | SHA-256 fingerprint of `install.sh` |
|---|---|
| 0.2.0 | `be6e630dc5a81ab8dc74f8579e837796cb39ed6d4b3cd006913276e4cd073f4e` |

Address: `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.2.0/install.sh`

**If the address or the fingerprint differs, do not install** and write to us at
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Check on the server

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.2.0/install.sh &&
echo "be6e630dc5a81ab8dc74f8579e837796cb39ed6d4b3cd006913276e4cd073f4e  install.sh" | sha256sum -c
```

The expected answer is `install.sh: OK`. The installer then checks that the package is signed with
the Physalis key, and stops if it is not. Fingerprint of that key:
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Watch access (optional)

The watch is off after installation. You turn it on, and off, on the server:

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --activer-veille
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --arreter-veille
```

Every 15 minutes, it sends Physalis what is new:

- successful SSH logins: account, method, key fingerprint, **IP address** and time;
- what would let an intruder stay: accounts, SSH keys, administrator rights, scheduled tasks and
  services;
- programs started from a temporary folder or from memory, or named after a known miner.

It never sends a key comment, a command line or the contents of a file.

Physalis deletes a login 90 days after it was last seen, and a confirmed incident one year after it
was handled. To see what would be sent: `sudo /usr/local/lib/physalis-sante/physalis-sante-veille --lisible`.

The watch observes and alerts; it blocks nothing.

## Uninstall

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
