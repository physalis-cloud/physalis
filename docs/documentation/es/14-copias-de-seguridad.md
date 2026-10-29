---
title: Copias de seguridad
order: 14
icon: RiDatabase2Line
summary: Haz copias de seguridad automáticas de las bases de datos, archivos y repositorio Git de tus proyectos, cifradas, en tus servidores o en un almacenamiento S3 — entorno por entorno.
---

# Copias de seguridad

Physalis hace copias de seguridad automáticas de las **bases de datos**, los
**archivos** y el **repositorio Git** de tus proyectos, **cifradas**, en los
destinos que tú eliges. El principio:
solo sale de tu VPS **contenido cifrado** — Physalis nunca ve tus datos ni posee
la clave de descifrado.

## Cómo funciona

Al desplegar un proyecto, Physalis añade un **agente** (contenedor acompañante)
junto a tu aplicación. Este agente:

1. se conecta a tu base de datos y hace un `dump`;
2. lo **comprime y cifra** localmente;
3. lo envía a **cada uno de tus destinos**: un VPS (por SFTP) o un
   almacenamiento compatible con S3.

Todas las conexiones son **salientes**: el agente llama a Physalis y al destino,
nada entra. El dump en claro nunca sale del servidor de tu proyecto.

## Requisito: los destinos

Los destinos se configuran **por organización**, en **Cuenta → Backup**
(propietarios y administradores de la organización). Hasta **5**: cada archivo,
cifrado una sola vez, se copia en **todos** los destinos activos, cada proyecto
en su subcarpeta.

- **VPS (SSH)**: uno de los servidores de la organización y una ruta.
- **S3**: cualquier almacenamiento compatible (OVH, Scaleway, AWS, MinIO…) —
  endpoint, bucket, región, prefijo y claves de acceso.

En cada destino eliges quién borra las copias antiguas:

- **el agente**, según la retención del proyecto (la clave debe poder borrar);
- **el bucket** (S3) o **nadie** (SSH): el agente nunca borra nada;
- **el agente, en un bucket versionado** (S3, recomendado): una copia borrada
  solo queda oculta, y la clave no puede borrar una versión de forma definitiva.
  Aunque la roben, no puede destruir nada.

El botón **«Probar los destinos»** (pestaña Backup de un proyecto) escribe,
relee y borra un pequeño archivo en cada destino. También avisa de una clave con
más poder del necesario: una clave que puede borrar cuando el bucket se encarga
de ello, o una clave que abre un shell en el servidor.

### Clave SSH dedicada (recomendado)

Por defecto, un destino VPS usa la clave de **despliegue** del servidor, que da
acceso completo al servidor. Esa clave acaba en la configuración de cada
proyecto respaldado.

El botón **«Clave dedicada»** de un destino VPS la sustituye por una clave
**propia del destino**, generada por Physalis. En el servidor solo abre una
cuenta sin shell, **confinada** en la carpeta de copias (solo SFTP): aunque la
roben, no da acceso al servidor, a otros proyectos ni a las copias de otra
organización.

- **«Instalar automáticamente»**: Physalis se conecta al servidor con su clave de
  despliegue y ejecuta un script de instalación (visible en el comando manual):
  cuenta dedicada, carpeta confinada, configuración SSH comprobada antes de
  recargar. La cuenta de despliegue debe ser `root` o poder usar `sudo` sin
  contraseña. La huella del servidor se registra en el primer contacto y luego
  se comprueba.
- **«Comando manual»**: si Physalis no puede alcanzar el servidor (cortafuegos,
  `sudo` con contraseña), haz tú mismo la instalación, sin cambiar el script:
  1. en el servidor, crea el archivo: `nano install-physalis-backup.sh`;
  2. pega todo el script mostrado, guarda y sal;
  3. ejecuta el comando mostrado bajo el script (contiene los valores del
     destino): `sudo bash install-physalis-backup.sh pbk-… rw …`;
  4. el script debe terminar con `OK physalis-backup …`; pulsa entonces **«He
     ejecutado el comando»**.
- **Copias ya existentes**: se mueven a la cuenta dedicada y el historial se
  actualiza; las restauraciones siguen funcionando. Las demás carpetas de la ruta
  no se tocan.
- **Después**: **vuelve a desplegar enseguida** los proyectos respaldados (hasta
  entonces su agente conserva la clave antigua y sus copias fallan) y ejecuta
  **«Probar los destinos»**: el resultado debe ser «OK», sin aviso de shell.

> Un destino VPS **«nunca borradas»** rechaza el borrado, pero un archivo
> existente aún puede reescribirse, y las copias de **archivos** (restic) no son
> posibles en él. Para una copia realmente imborrable, usa un **bucket S3
> versionado**.

## Activar las copias de un proyecto

En la pestaña **Backup** del proyecto:

1. elige el **entorno** a respaldar (prod por defecto; se pueden añadir otros
   entornos después, ver más abajo);
2. las **bases de datos** (y, en Supabase, los archivos y la clave de cifrado)
   se detectan automáticamente a partir del `docker-compose` y los secretos —
   revisa y ajusta la lista;
3. ajusta la **planificación**: hora UTC e intervalo en días, o una frecuencia
   **cada N horas** para una entrada concreta;
4. ajusta la **retención**: todas las copias de las últimas H horas y después
   una por día, por semana y por mes. Una tabla permite valores **distintos por
   destino** (vacío = valor del proyecto);
5. guarda.

La copia empieza en el **próximo despliegue** del entorno (el agente se inyecta
en ese momento). La retención por destino se aplica en el siguiente despliegue.

## Varios entornos

Un proyecto puede respaldar **varios entornos**, por ejemplo una pila Supabase y
una instancia n8n desplegada a su lado. Cada uno tiene **su propio agente**, en su
pila, con sus entradas, su planificación, su retención y su cifrado: un agente
nunca ve las bases ni los volúmenes de otra pila.

- La pestaña **Backup** muestra **una pestaña por entorno respaldado**. Su punto
  indica el estado de la última copia: verde (correcta), rojo (fallida), gris
  (aún sin copia, o desactivada).
- Un **aviso** señala una copia fallida en otro entorno distinto del mostrado.
- **«+ Añadir un entorno»** propone los entornos que aún no tienen copia. Una
  copia nueva empieza en **GPG**: pásala a **Sobre KMS** (pestaña Infos) **antes**
  de volver a desplegar el entorno.
- El entorno de una copia **no se puede cambiar**: para respaldar otro, añádelo.
- **En los destinos**, los archivos de un entorno añadido van a
  `<proyecto>/envs/<entorno>/`. Las copias creadas antes de esta función siguen
  en `<proyecto>/`.
- **Renombrar** un entorno respaldado (ajustes del proyecto): la copia sigue el
  nuevo nombre, pero sus archivos cambian de prefijo en el siguiente despliegue.
  El agente deja de podar los antiguos; se encarga la retención del destino.
- **Eliminar** un entorno desactiva su copia sin borrarla: el historial sigue
  disponible.
- El historial y las restauraciones de cada pestaña solo muestran su entorno.

## Repositorio Git

El agente puede guardar una copia del **repositorio Git** del proyecto (GitHub,
GitLab, Bitbucket): mantiene un espejo en el VPS, lo actualiza justo antes de
cada copia, lo comprueba (`git fsck`) y archiva un **bundle** completo, cifrado
como las demás copias y enviado a los mismos destinos.

**Qué se respalda**: ramas, etiquetas y notas. **No** las pull requests, issues,
wiki ni releases (no son datos del repositorio Git). Git LFS: solo los punteros.

**1. Crea un token dedicado, de solo lectura** — nunca el token de la conexión
CI, que puede escribir en todos tus repositorios:

- **GitHub**: Settings → Developer settings → *Fine-grained tokens* → *Generate
  new token*. Propietario: la organización del repositorio; *Only select
  repositories* → este repositorio; permiso **Contents: Read-only**, nada más. Si
  la organización lo exige, uno de sus propietarios debe **aprobar** el token
  (*Settings → Personal access tokens → Pending requests*): mientras tanto, el
  token no puede leer un repositorio privado.
- **GitLab**: proyecto → Settings → *Access tokens*, rol *Reporter*, alcance
  **read_repository**.
- **Bitbucket**: repositorio → Repository settings → *Access tokens*, permiso
  **Repositories: Read**.

Un token caduca (como máximo al año en GitHub): anota la fecha. Al caducar, la
copia falla con una **alerta**; crea uno nuevo y sustituye el secreto.

**2. Guárdalo como secreto** del entorno que llevará la copia (por ejemplo
`GIT_BACKUP_TOKEN`). Elige un entorno cuyo `docker-compose` **no cargue todo el
`.env`** en sus servicios (`env_file: .env`): si no, el token llegaría también al
contenedor de la aplicación.

**3. Añade la entrada** (Modificar → Añadir una base, tipo **«Repositorio Git»**):

| Campo | Ejemplo |
|---|---|
| Nombre | `mi-app` |
| Host | `github.com`, `gitlab.com`, `bitbucket.org` o tu GitLab |
| Ruta | `/organizacion/mi-app.git` |
| Secreto | `GIT_BACKUP_TOKEN` (vacío para un repositorio público) |
| Usuario HTTP | vacío: el del host (`x-access-token`, `oauth2`, `x-token-auth`) |

«Detectar» propone el repositorio vinculado al proyecto (GitHub, GitLab) en el
entorno por defecto, **inactivo** hasta que se indique el secreto.

**4. Vuelve a desplegar el entorno** y fuerza una copia. La URL queda **sin
credenciales**: el token solo viaja en una cabecera HTTP, no se escribe ni en el
espejo ni en el archivo. Si el host no responde o rechaza el token, la copia
**falla**: nunca una copia del estado anterior presentada como correcta. Un
repositorio renombrado o movido (redirección) también falla: actualiza la ruta.

**Verificar** un archivo (Historial → «Verificar»): el agente lo descifra, lo
clona y lo comprueba, y solo devuelve **recuentos** (ramas, etiquetas, commits),
nunca un nombre de rama ni un mensaje.

**Volver a poner el repositorio** (a mano: el agente no tiene permiso de
escritura en tus repositorios):

```bash
# 1. descifrar: con Sobre KMS, con la clave de recuperación (comando $R de la
#    sección «Clave de recuperación» más abajo); con GPG, `gpg --decrypt` en el VPS.
$R open --key physalis-recovery.key mi-proyecto-production-mi-app-20261029030000.bundle.penv
# 2. verificar y clonar el bundle
git bundle verify mi-proyecto-production-mi-app-20261029030000.bundle
git clone --mirror mi-proyecto-production-mi-app-20261029030000.bundle mi-app.git
# 3. enviar a un repositorio NUEVO (nunca encima del original)
git -C mi-app.git push --mirror https://github.com/organizacion/mi-app-restaurada.git
```

## Cifrado: GPG o Sobre KMS

Dos modos, elegidos por proyecto mediante el botón **«Activar el cifrado KMS»** /
**«Volver a GPG»**:

- **GPG (legacy)**: el agente genera un par de claves **en tu VPS**; la clave
  privada nunca sale de él. Sencillo, pero una clave por servidor (sin gestión
  centralizada, sin restauración orquestada).
- **Sobre KMS** (recomendado): cada archivo se cifra con una **clave de datos
  única**, a su vez sellada por una **clave maestra** que nunca abandona la
  bóveda criptográfica (OpenBao). Ventajas: rotación, revocación y **auditoría**
  centralizadas, robustez **poscuántica** (cifrado simétrico AES‑256) y, sobre
  todo, la **restauración con un clic** desde Physalis.

El cambio de modo surte efecto en el **siguiente despliegue**. **No afecta a los
accesos** de tu base (usuarios, contraseñas). Las copias ya hechas con GPG siguen
siendo restaurables.

## Nivel de protección de los destinos

«Probar los destinos» mide también lo que la clave guardada en tu servidor podría
destruir si ese servidor fuera atacado. Cada destino muestra un nivel, y la
organización muestra el mejor:

| Nivel | Qué significa |
|---|---|
| **0 · expuesta** | La clave da acceso más allá de las copias (un shell en el servidor de destino). |
| **1 · borrable** | Acceso limitado a las copias, pero un borrado normal las destruye. Protege de una avería, no de un atacante. |
| **2 · limitada** | Un borrado normal no destruye nada; solo un ataque dirigido puede (purga de versiones, reconfiguración del bucket, elusión de la gobernanza, sobrescritura). |
| **3 · no destruible por la clave** | Versionado activo, purga denegada, bucket no reconfigurable. |
| **4 · inmutable** | Object Lock con retención por defecto: cada copia es indestructible durante su periodo. |

**Ajuste «Protección contra el borrado»** (en cada destino):

- **Estándar**: el agente borra él mismo las copias antiguas, según la retención de cada proyecto.
- **Reforzada**:
  - por **SSH**, la cuenta de copias ya no puede borrar nada, y es el servidor de destino quien hace la limpieza más allá del periodo elegido (30 días por defecto). Physalis instala esta limpieza con la clave dedicada: tras el cambio, vuelve a instalar la clave dedicada y redespliega los proyectos;
  - en **S3**, un borrado solo oculta la copia: el bucket debe estar versionado. La insignia indica lo que le falta al bucket para subir más.

Ningún destino se rechaza por su nivel: haz clic en la insignia para ver los
motivos y el siguiente paso. Cuando un derecho no puede comprobarse, se conserva
el nivel más prudente.

> **En OVH** (constatado en octubre de 2026): la política de un usuario S3 no
> acepta `s3:DeleteObjectVersion`, y el rol por defecto «ObjectStore operator»
> puede reconfigurar el bucket y **eludir el bloqueo de gobernanza**. Solo el
> modo **cumplimiento** del Object Lock resiste a esta clave.

## Clave de recuperación: abrir una copia sin Physalis

En modo **Sobre KMS**, un archivo solo se abre con la bóveda de Physalis. La
**clave de recuperación** elimina esa dependencia: cada copia se cifra
**también** para una clave que solo tú posees. Una copia (bucket, NAS en la
oficina, disco) se puede abrir entonces **sin Physalis y sin red**, por ejemplo
si Physalis no estuviera disponible.

- **Una clave por organización**, definida solo por un **propietario
  (OWNER)**. Cada cambio queda registrado y se notifica a los administradores.
- El par de claves se **genera en tu equipo**; Physalis solo recibe la clave
  **pública**. Algoritmo híbrido X25519 + ML-KEM-768 (resistente a la
  computación cuántica).
- Se cubren las copias producidas **después** del próximo redespliegue de cada
  proyecto, y los repositorios de ficheros **por completo**.

**Puesta en marcha** (Cuenta → Copias automáticas → Clave de recuperación):

1. En un equipo con Docker, genera el par de claves. Se te pedirá una frase de
   contraseña:
   ```bash
   docker run --rm -it --user "$(id -u):$(id -g)" -v "$PWD:/work" -w /work \
     ghcr.io/physalis-cloud/physalis-backup-agent:<version> physalis-recovery keygen
   ```
2. Pega el contenido de `physalis-recovery.pub` en Physalis y comprueba que la
   huella mostrada coincide con `physalis-recovery fingerprint`.
3. Redespliega cada proyecto respaldado.
4. Guarda `physalis-recovery.key` y su frase de contraseña **fuera de línea**
   (caja fuerte, papel, gestor de contraseñas), **nunca** en el NAS ni en el
   servidor.

**Abrir una copia** (el comando exacto, con la versión correcta, aparece en
Physalis):

```bash
R='docker run --rm -it --user "$(id -u):$(id -g)" -v "$PWD:/work" -w /work ghcr.io/physalis-cloud/physalis-backup-agent:<version> physalis-recovery'
# una base de datos
$R open --key physalis-recovery.key proyecto-production-postgres-20261012030000.sql.gz.penv
# ficheros (repositorio restic + su fichero de recuperación, junto a él)
$R restic --key physalis-recovery.key --recovery restic.physalis-recovery.json --repo ./restic -- restore latest --target ./restaurado
```

La herramienta requiere OpenSSL 3.5 o superior, que la imagen incluye y que
falta en muchos sistemas (Ubuntu 24.04, Debian 12, Synology DSM). **Guarda una
copia de la imagen junto a tus copias** (`docker save`), por si el registro no
estuviera accesible el día que la necesites.

**Copia automática en un NAS**: haz que el NAS lea el bucket S3 (Synology Cloud
Sync, por ejemplo) con un usuario S3 **de solo lectura**. Copia el prefijo de
los archivos **y** la carpeta `restic/`: el fichero de recuperación de un
repositorio está junto a él (`restic/<prefijo>.physalis-recovery.json`).

## Forzar una copia

El botón **«Forzar ahora»** solicita una copia inmediata: el agente la ejecuta en
su siguiente sondeo (en menos de un minuto). El resultado aparece en el historial.

## Historial

La pestaña **Backup** lista las copias (estado, archivo, tamaño, fecha),
**paginadas de 10 en 10**. Una entrada con éxito es restaurable (modo sobre).

## Restaurar una copia

Desde el historial, sobre una copia con éxito: botón **«Restaurar»**. Dos modos:

- **Nueva BD** (seguro, por defecto): restaura en una base **nueva y vacía** que
  creas previamente. Ideal para **verificar** una copia o partir de un duplicado
  sin tocar producción.
- **Reemplazar en el sitio**: reemplaza el **contenido de la base actual** por la
  copia — la verdadera **recuperación ante incidentes**. ⚠️ Los datos actuales de
  esa base se **sobrescriben**; mejor con la aplicación detenida.

> **La restauración no afecta a los accesos** (roles, usuarios, contraseñas):
> solo se restaura el **contenido**. Tu aplicación se reconecta con normalidad,
> con las mismas credenciales.

La restauración es **orquestada**: Physalis pide al agente que descargue el
archivo, lo descifre (vía la bóveda, bajo demanda y auditado) y lo restaure
**localmente** en tu servidor. El contenido en claro nunca pasa por Physalis.

## Conviene saber

- La restauración **«nueva BD»** requiere una base destino **vacía** (si no, se
  rechaza, para evitar sobrescrituras accidentales).
- La restauración **«en el sitio»** se apoya en las copias del modo **sobre**:
  usa una copia **reciente** (fuerza una si hace falta).
- Si la bóveda criptográfica no está disponible momentáneamente, una copia se
  **omite** (se retoma en la siguiente) — **nunca** una copia sin cifrar.
- Los archivos **Redis**, **SQLite**, de **ficheros** y **Git** se **verifican**
  desde Physalis; volver a ponerlos es manual (aplicación detenida, o un
  repositorio nuevo para Git).

## Seguridad

- Solo sale de tu servidor contenido **cifrado**; los destinos solo almacenan
  archivos inservibles sin la bóveda o tu clave de recuperación.
- Con una **clave SSH dedicada**, una clave robada no da shell ni acceso al resto
  del servidor; con un **bucket S3 versionado**, no puede borrar nada de forma
  definitiva.
- En modo **Sobre KMS**, la **clave maestra nunca sale** de la bóveda, y cada
  cliente está **aislado**: la clave de un cliente no puede descifrar las copias
  de otro.
- Véase también: [Rotación de secretos](rotaciones) — que usa el mismo agente.
