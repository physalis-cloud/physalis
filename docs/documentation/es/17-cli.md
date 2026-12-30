---
title: CLI y el fin de los archivos .env
order: 17
icon: RiTerminalBoxLine
summary: Inyecta tus secretos en tus comandos de desarrollo, sin archivo .env en el disco.
---

# CLI y el fin de los archivos .env

La CLI `physalis` sustituye los archivos `.env` de tus proyectos. En lugar de
leer un archivo en claro, tu aplicación recibe sus secretos **al arrancar**,
en las variables de entorno de su proceso. No se escribe nada en el disco.

```bash
physalis run -- npm run dev
```

## Instalación

```bash
npm install -g physalis-cli
```

Node.js 18 o posterior. La CLI no tiene ninguna dependencia.

`physalis --version` muestra la versión instalada. Como mucho una vez al día,
la CLI comprueba si existe una más reciente y lo indica al final de tus
comandos, con el comando de actualización (`npm install -g
physalis-cli@latest`). No lo hace en CI, en un script ni en el shell de un
agente IA; `PHYSALIS_NO_UPDATE_CHECK=1` lo desactiva. La página **Cuenta →
Seguridad → Sesiones CLI** muestra también la versión de cada sesión y señala
las que necesitan actualizar la CLI (a partir de la CLI 0.5.2).

## Conectarse: una sesión para todos tus proyectos

```bash
physalis login --url https://<tu-slug>.physalis.cloud
```

1. La CLI muestra un **código** (por ejemplo `BCDF-GHJK`) y abre tu navegador
   en la página **Conectar un terminal**.
2. Comprueba que el código de la página es **el mismo** que el de tu
   terminal y haz clic en **Aprobar**.
3. La CLI recibe una sesión válida durante **12 horas**, que da acceso a
   **todos los proyectos** a los que tienes acceso en la interfaz, con los
   mismos derechos.

> ⚠️ Aprueba una conexión solo si acabas de lanzar `physalis login` tú mismo.
> Quien te envía un enlace de aprobación intenta acceder a tu cuenta.

En una máquina sin navegador (servidor, SSH), añade `--no-browser` y abre la
dirección mostrada desde otro dispositivo.

Tus sesiones aparecen en **Cuenta → Seguridad → Sesiones CLI**, con el
dispositivo, la dirección IP y la fecha de caducidad. Puedes cerrar una sesión
en cualquier momento. `physalis logout` cierra la sesión del terminal actual.

## Vincular un proyecto: `.physalis.json`

En la raíz de cada proyecto, un archivo **sin ningún secreto**, que puedes
incluir en git:

```json
{
  "url": "https://<tu-slug>.physalis.cloud",
  "project": "mi-proyecto",
  "env": "development"
}
```

La CLI lo busca en la carpeta actual **y después en sus carpetas padre**, como
git busca `.git`: `physalis run` funciona desde cualquier subcarpeta del
proyecto.

## Lanzar tus comandos

Sustituye tus scripts por su versión `physalis run`:

```json
{
  "scripts": {
    "dev": "physalis run -- next dev",
    "db:migrate": "physalis run -- prisma migrate dev",
    "test": "physalis run -- vitest run"
  }
}
```

Con Docker Compose, declara las variables sin valor para que vengan del shell:

```yaml
services:
  app:
    environment:
      - DATABASE_URL
      - API_KEY
```

```bash
physalis run -- docker compose up
```

Si la obtención de los secretos falla (sesión caducada, permisos
insuficientes, red), **el comando no se lanza**: una aplicación nunca arranca
con secretos ausentes.

## Migrar un proyecto que usa un `.env`

1. Crea un entorno **development** en el proyecto, solo con valores de
   desarrollo. No pongas secretos de producción en un equipo de desarrollo.
2. Importa tu `.env` desde la página del entorno (**Importar**).
3. Sustituye el archivo por un `.env.example` que contenga **solo los
   nombres** de las variables y borra el `.env`.
4. Si un `.env` llegó a incluirse en git, borrarlo no basta: búscalo en el
   historial (`git log --all -- .env`) y **renueva** los secretos que
   contenía.

> ⚠️ Next.js y otros frameworks siguen cargando `.env.local` y los archivos
> `.env*` vecinos si existen, y sus valores tienen entonces prioridad sin
> avisar. Bórralos todos.

> ⚠️ `physalis export > .env` vuelve a crear justo el archivo en claro que
> `physalis run` evita. Reserva `export` para los casos que de verdad lo
> exijan.

## Trabajar sin conexión: `physalis pull`

`physalis run` necesita la red. Para programar sin conexión, `physalis pull`
escribe el `.env` del proyecto. Es el único comando, junto con
`physalis accounts --output`, que escribe secretos en claro en el disco, así que
está acotado:

- **solo entornos de desarrollo** (`development`, `dev`, `local`, `test`,
  `testing`, `sandbox`): producción y `staging` se rechazan, en la CLI y en
  Physalis;
- **el archivo debe estar ignorado por git**: si no, la CLI se niega a
  escribirlo, para que no acabe en un commit;
- se escribe legible solo por ti (`0600`), y cada `pull` aparece en el
  registro de auditoría como una **exportación**.

```bash
physalis pull                 # .env en la raíz del proyecto
physalis pull --output .env.local
```

Borra el archivo en cuanto ya no lo necesites.

## Cuentas de prueba: `physalis accounts`

Las cuentas de la pestaña **Acceso** de un proyecto (admin de demo, cuentas de
prueba por rol…) se obtienen con `physalis accounts`, por ejemplo para recrear
en un equipo nuevo el archivo de cuentas que usan tus pruebas de extremo a
extremo.

Solo salen las cuentas marcadas **"Legible por la CLI"**. Por defecto, ninguna
lo está: la pestaña Acceso también guarda cuentas de producción, que una
sesión CLI no debe llevarse. Para autorizar varias a la vez, pestaña Acceso →
**Acceso CLI**, marca las cuentas (o añade todas las de una etiqueta) y luego
**Autorizar la CLI**.

```bash
physalis accounts                         # JSON en la salida estándar
physalis accounts --tag test              # solo las cuentas con la etiqueta "test"
physalis accounts --format env            # ADMIN_USERNAME=… / ADMIN_PASSWORD=…
physalis accounts --output e2e/accounts.json
```

El JSON contiene un objeto por cuenta: `name`, `username`, `password`. Con
`--output`, se aplican las mismas protecciones que con `physalis pull`: el
archivo debe estar ignorado por git y se escribe legible solo por ti (`0600`).

- Hace falta una sesión `physalis login`: un token de máquina (`sv_…`) no lee
  estas cuentas. Una sesión de agente IA no las lee en claro; puede
  **usarlas** con `physalis run --accounts` (ver más abajo).
- Mismos derechos que el botón "Revelar" de la interfaz; cada cuenta devuelta
  aparece en el registro de auditoría (`ACCOUNT_REVEAL`, vía la sesión CLI).
- Las cuentas no autorizadas nunca se devuelven: la CLI solo indica cuántas
  hay, para que sepas qué marcar.

### Inyectar las cuentas en un comando: `physalis run --accounts`

En lugar de escribir un archivo, `physalis run --accounts` añade las cuentas
legibles por la CLI a las variables del comando, junto a los secretos:

```bash
physalis run --accounts -- npm run test:e2e
physalis run --accounts --tag test -- npx playwright test
```

Cada cuenta da dos variables, `<CUENTA>_USERNAME` y `<CUENTA>_PASSWORD`
("Admin CR" → `ADMIN_CR_USERNAME`, `ADMIN_CR_PASSWORD`). Un secreto con el mismo
nombre tiene prioridad, y la CLI lo indica. Las contraseñas se ocultan junto con
los secretos cuando el enmascaramiento está activo (`--mask`, siempre para un
agente IA). Si ninguna cuenta está autorizada, el comando no se lanza.

Es **la única forma de que un agente IA use estas cuentas**, y solo si lo
permitiste al aprobar su sesión (ver más abajo).

## Trabajar con un agente IA (Claude Code, Hermes, Codex…)

Un agente de código tiene **su propia sesión**, distinta de la tuya.

```bash
physalis login --ai          # lánzalo desde TU terminal
```

En el navegador, la solicitud aparece como **Agente IA**. Marcas los proyectos
y entornos que el agente puede leer:

- **solo entornos de desarrollo**: producción y `staging` ni siquiera se
  proponen;
- solo puedes abrir lo que tú mismo lees, y tus permisos siguen aplicándose:
  si pierdes el acceso a un proyecto, el agente también;
- el agente lee **en solo lectura** y **nunca** puede descargar un `.env`;
- cada lectura queda registrada como hecha por el agente, y la sesión (12 h) se
  cierra por separado desde **Cuenta → Seguridad → Sesiones CLI**, que muestra
  lo que puede leer.

En el shell del agente, la CLI **solo usa la sesión IA**, nunca la tuya, y
rechaza todo lo que mostraría un valor: `physalis export`, `pull`, `accounts`,
`secrets get` y `secrets --reveal` (`physalis secrets` solo muestra los
nombres). El agente **usa** los secretos con `physalis run`, no los lee.

La CLI reconoce de entrada estos agentes, por la variable que definen en los
comandos que lanzan; `physalis whoami` muestra cuál ha reconocido:

| Agente | Variable |
|---|---|
| Claude Code | `CLAUDECODE=1` |
| Hermes Agent | `HERMES_AGENT=true`, `AI_AGENT=hermes-agent` |
| OpenCode | `OPENCODE=1`, `AI_AGENT=opencode` |
| Codex CLI | `CODEX_THREAD_ID` |
| Gemini CLI | `GEMINI_CLI=1` |
| Goose | `GOOSE_TERMINAL=1` |
| Cline (terminal de VS Code) | `CLINE_ACTIVE=true` |
| Cursor | `CURSOR_AGENT=1` |

Para otro agente (Aider, Copilot, Windsurf…), define `PHYSALIS_AGENT=1` en el
entorno de su terminal y compruébalo con `physalis whoami`.

Si tu agente tiene una lista de denegación, añade al menos la lectura de
`~/.physalis/`. Para Claude Code, `physalis ai-rules` da las reglas para
`.claude/settings.json`; para Hermes, es `approvals.deny` en
`~/.hermes/config.yaml`. Si el agente ejecuta sus comandos fuera de tu equipo
(contenedor Docker, servidor SSH), la CLI y `physalis login --ai` deben estar
allí.

No abras tu propia sesión en la cuenta del sistema donde corre el agente: le
bastaría con quitar su variable para usarla.

Para el agente, `physalis run` **oculta** los valores en la salida por
defecto: un `printenv` accidental solo muestra `<masqué par Physalis>`. Puedes
activar el mismo enmascaramiento para ti con `physalis run --mask` (el comando
pierde entonces sus colores y sus preguntas interactivas).

> ⚠️ Un agente que **transforma** un valor antes de mostrarlo (base64,
> troceado) lo seguiría viendo: ninguna herramienta de inyección puede
> impedirlo. El enmascaramiento y las reglas de denegación evitan accidentes;
> lo que realmente limita al agente es su perímetro, elegido por ti y limitado
> al desarrollo.

**Cuentas de prueba para el agente.** Bajo cada proyecto marcado, la página de
aprobación propone también **"Cuentas de aplicación"**, desmarcada por defecto
(solo aparece si el proyecto tiene cuentas legibles por la CLI). Marcada, el
agente puede lanzar `physalis run --accounts -- <comando>`: recibe las cuentas
"Legible por la CLI" del proyecto, salvo las vinculadas a un entorno que no sea
de desarrollo, con las contraseñas ocultas en su salida. No puede lanzar
`physalis accounts`, que las mostraría en claro. Cada cuenta recibida queda
registrada como leída por el agente. Una sesión aprobada sin esta casilla no
tiene acceso: para añadirla, vuelve a lanzar `physalis login --ai`.

Como con los secretos, el enmascaramiento evita accidentes; no impide que un
agente decidido lea estas contraseñas. Marca "Legible por la CLI" solo en
cuentas de prueba.

## Agente SSH: conectarse sin clave en el disco

Genera una clave en **Cofre → Claves SSH** (o importa la tuya y bórrala de
`~/.ssh`), copia su clave pública en tus servidores o en GitHub, y después:

```bash
physalis ssh-agent start
```

y, en `~/.ssh/config`, para los hosts afectados:

```
Host github.com prod-*
  IdentityAgent ~/.physalis/agent.sock
```

`ssh`, `git push` y la firma de commits pasan entonces por Physalis: **la clave
privada nunca sale de Physalis**, es él quien firma, y cada firma queda
registrada (clave, dispositivo, cuenta SSH de destino). Cerrar tu sesión corta
el agente en la siguiente conexión.

> ⚠️ Sin conexión con Physalis, el agente no puede firmar. Guarda siempre una
> clave de respaldo fuera de Physalis para tus servidores críticos.

## Varias organizaciones, varias instancias

Las sesiones se guardan **por instancia**. Si trabajas para dos
organizaciones en dos instancias de Physalis, conéctate una vez a cada una: el
campo `url` del `.physalis.json` elige la sesión correcta.

## En la CI

En integración continua, usa un **token de máquina** (`sv_…`), creado en la
interfaz y limitado a un proyecto y un entorno, pasado por la variable
`PHYSALIS_TOKEN`. Tiene prioridad sobre la sesión guardada.

```bash
PHYSALIS_TOKEN=sv_… physalis run -p mi-proyecto -e production -- npm run build
```

Un token de máquina sigue siendo válido hasta que se revoca en la interfaz,
salvo que le ponga una **fecha de fin** (un año como máximo), al crearlo o más
tarde. Pasada esa fecha, se rechaza: sustitúyalo antes. En self-host, la fecha
de fin llega con la versión 1.8.

## Lo que la CLI protege, y lo que no

- ✅ **Se acabaron los `.env` olvidados**: nada que robar en un repositorio,
  una copia de seguridad del equipo o un portátil perdido.
- ✅ **Acceso revocable y trazado**: cada lectura aparece en el registro de
  auditoría, atribuida a tu cuenta y a la sesión CLI; cerrar la sesión corta
  el acceso en la siguiente petición.
- ✅ **Los mismos permisos que en la interfaz**, comprobados en cada lectura:
  un proyecto que se te oculta, o una organización que abandonas, deja de ser
  legible.
- ⚠️ **Los secretos inyectados siguen siendo legibles por tu usuario**
  mientras el comando se ejecuta (como con cualquier herramienta de
  inyección): la CLI protege de los archivos olvidados, no de un software
  malicioso activo en tu equipo.
- ✅ **Tu sesión se guarda en el llavero del sistema** (macOS; Linux con GNOME
  Keyring o KWallet): un agente IA que leyera `~/.physalis/config.json` no
  encuentra ahí tu acceso. Sin llavero (servidor, WSL, contenedor, Windows por
  ahora), se queda en ese archivo, legible solo por ti (`0600`), y
  `physalis login` te lo indica.
- ⚠️ El llavero protege de la lectura de un archivo, no de un software
  malicioso activo: en Linux, un programa lanzado por tu usuario puede
  consultarlo. La corta duración de la sesión y su revocación limitan el
  efecto de un robo.
