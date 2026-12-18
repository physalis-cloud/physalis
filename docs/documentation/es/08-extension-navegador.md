---
title: Extensión de navegador
order: 8
icon: RiPuzzle2Line
summary: Rellena credenciales, códigos 2FA, passkeys, perfil y tarjetas bancarias desde tu bóveda Physalis.
---

# Extensión de navegador

La extensión Physalis (Chrome / Firefox) lleva tu bóveda a la web: rellena
tus credenciales y tus códigos 2FA, propone guardar las cuentas que creas,
genera contraseñas seguras, gestiona las passkeys de los sitios y rellena
tus datos de contacto y tus tarjetas bancarias en los formularios.

> ✅ **Estado**: la extensión está **publicada en las tiendas** — Chrome
> Web Store y Firefox Add-ons. Esta página describe la **versión 0.9.5**.
> Instálala desde el aviso de tu panel o directamente desde la tienda de
> tu navegador.

## Instalación

El **aviso de instalación** aparece en tu panel de Physalis mientras no se
detecta la extensión, con el enlace a la tienda de tu navegador.
Desaparece en cuanto está instalada.

Atajo de teclado para abrir la extensión: **Alt + Mayús + P**.

## Inicio de sesión

Dos maneras de conectar la extensión a tu cuenta:

- **Desde la web**: inicia sesión en `<tu-slug>.physalis.cloud`. Si la
  extensión está instalada, **recupera tu sesión automáticamente**. Es la
  única vía para las cuentas SSO de empresa o de inicio de sesión social
  (sin contraseña Physalis).
- **Desde la ventana de la extensión**: correo y contraseña de Physalis,
  más el código de doble autenticación **si tu cuenta la tiene activada**.

### Duración de la conexión

Se elige al iniciar sesión (en la extensión o en la página de inicio de
sesión web):

| Duración | Comportamiento |
|---|---|
| **1 h / 4 h / 8 h** | Cierre de sesión tras ese tiempo **sin usar** la extensión, y como máximo 24 h después de conectarse |
| **Hasta el bloqueo** | Cierre de sesión al bloquear el ordenador o al ponerlo en reposo, y como máximo tras 24 h |

Elige 1 h en un ordenador compartido. Cerrar el navegador siempre
desconecta la extensión.

Una sesión por **instalación**: conectarse en Chrome no cierra la sesión
de Firefox, pero una nueva conexión en el mismo navegador sustituye a la
anterior.

### Gestionar las sesiones

En Physalis: **Mi cuenta** → sección **Seguridad y acceso** → **Sesiones
de extensión activas**. Ves las sesiones abiertas y puedes revocar una,
por ejemplo si olvidaste cerrar sesión en un ordenador.

## Rellenar una credencial

En un formulario de inicio de sesión, la extensión coloca su **icono** en
el campo. Al hacer clic se abre, **bajo el campo**, el menú de las
credenciales guardadas para este sitio (bóveda personal, bóvedas de
equipo, cuentas y servicios de tus proyectos). Elige una línea: la
extensión rellena y luego envía el formulario.

- **Inicio de sesión en dos pasos** (usuario primero, contraseña en la
  pantalla siguiente): la extensión continúa sola con el paso siguiente.
- **Código 2FA**: si la entrada tiene doble autenticación, el código se
  rellena en la pantalla que lo pide, justo después.
- **Banner de inicio rápido**: cuando tu bóveda tiene una credencial para
  el sitio, un banner en la parte superior de la página de inicio de
  sesión propone conectarte con un clic. Las demás cuentas del sitio están
  en su cajón «Otras cuentas».
- **«Continuar con Google»** y otros inicios de sesión de terceros: la
  extensión recuerda que un sitio se abre con tal proveedor y hace clic en
  el botón por ti la próxima vez.
- **Formularios dentro de un marco** (vista previa de un editor, widget de
  inicio de sesión): compatibles cuando el marco es del mismo sitio que la
  página.

El menú solo pide la contraseña a tu bóveda cuando eliges una línea, y
solo se abre con una acción tuya. Nunca propone la credencial de otro
sitio que el de la pestaña.

## La ventana de la extensión

Haz clic en el icono de Physalis de la barra de herramientas:

- **Búsqueda** y pestañas **Este sitio**, **Cofre**, **Servicios**,
  **Cuentas**; favoritos y entradas recientes primero;
- ficha de la entrada a la derecha: mostrar, copiar, editar, **Rellenar
  la página** (solo para una entrada del sitio de la pestaña);
- **generador de contraseñas** y alta de una entrada;
- **Código QR 2FA**: en una entrada de tu bóveda personal, un botón lee el
  código QR que aparece en pantalla y añade la doble autenticación a la
  entrada. La imagen se lee dentro de la extensión y nunca se envía;
- 🔔 **notificaciones** y novedades de tu panel;
- 👤 **perfil** y 💳 **tarjetas bancarias** (ver más abajo).

## Crear una cuenta en un sitio

En un formulario de registro, el menú bajo el campo propone:

- **Generar una contraseña segura**: se rellena en el o los campos de
  contraseña y se copia al portapapeles;
- **Usar mi usuario** y **Usar mi correo electrónico**: los de tu perfil
  por defecto, mostrados antes de rellenarlos. El menú se abre tanto en el
  campo de correo como en el de nombre de usuario.

Al enviar el formulario, la extensión propone **guardar** la cuenta —
también en los sitios que crean la cuenta sin recargar la página.

## Guardar una contraseña

Cuando inicias sesión o creas una cuenta con una credencial que tu bóveda
no conoce, un **banner** propone guardarla en tu bóveda personal. Si la
contraseña ha cambiado, propone **actualizar** la entrada existente — en
su sitio, también cuando es una cuenta o un servicio de proyecto.

«**No volver a preguntar para este sitio**» añade el sitio a una lista que
puedes consultar y modificar en los **Ajustes** (⚙) de la extensión.

## Códigos 2FA de los sitios

Si una entrada contiene doble autenticación (clave `otpauth://`), la
extensión calcula el código ella misma y lo rellena en el campo del sitio
— sin copiar y pegar. Se respetan los ajustes no estándar (SHA-256,
8 dígitos, periodo de 60 s). El secreto nunca se envía a la página.

Consulta [Bóvedas](bovedas) para añadir doble autenticación a una entrada.

## Passkeys

Cuando un sitio propone crear una **passkey**, la extensión puede
guardarla en tu bóveda Physalis; cuando pide una passkey para iniciar
sesión, propone las de tu bóveda. Cada creación y cada inicio de sesión se
confirman en una ventana de la extensión. Las llaves de seguridad físicas
(YubiKey…) siguen gestionadas por el navegador.

## Perfil

El **perfil** (👤) reúne tus datos de contacto: nombre, apellidos,
**usuario**, correo, teléfono, empresa, cargo, fecha de nacimiento,
dirección y foto. Lo creas y lo modificas en la extensión o en tu bóveda,
y puedes tener varios (personal, trabajo); el **por defecto** aparece al
abrir la extensión.

**Rellenar la página** completa los campos visibles del formulario:
nombre, dirección, teléfono, fecha de nacimiento, foto de perfil… No se
envía nada: tú revisas y validas.

## Tarjetas bancarias

El icono 💳 lista las tarjetas de tu bóveda personal: nombre, marca,
4 últimos dígitos y caducidad. Abre una tarjeta para mostrar o copiar el
titular, el número, la caducidad, el código de seguridad y el PIN
(ocultos por defecto).

**Rellenar la página** completa el titular, el número y la fecha de
caducidad del formulario de pago, incluidos los campos seguros de los
proveedores de pago (Stripe, Adyen, Braintree…).

> 🔒 El **código de seguridad nunca se rellena**: escríbelo tú al pagar.
> Ni él ni el PIN salen de la ventana de la extensión.

Las tarjetas se crean y se modifican en tu bóveda, en Physalis.

## Ajustes

En la extensión, ⚙ **Ajustes**:

- **Inicio de sesión automático**: enviar el formulario tras rellenarlo;
- **Menú en la página**: abrir el menú al hacer clic en un campo de inicio
  de sesión vacío (si no, solo al hacer clic en el icono);
- **Banner de inicio rápido**: mostrarlo o no;
- **Sitios ignorados** para el guardado de contraseñas;
- **Duración de la conexión** e idioma (francés, inglés, español).

## Seguridad de la extensión

| Garantía | Mecanismo |
|---|---|
| Nada se rellena sin ti | El menú, el banner y la ventana solo rellenan con tu clic; una página no puede provocar un relleno |
| Ninguna credencial en un sitio falso | Tu bóveda solo devuelve una contraseña para el sitio al que pertenece |
| Ninguna fuga hacia un marco oculto | Las credenciales solo van a la página principal (y sus marcos del mismo sitio), una tarjeta solo a los marcos de pago admitidos; perfiles y tarjetas solo rellenan campos visibles |
| Nada se escribe en el disco | Contraseñas, perfiles y tarjetas permanecen en memoria, el tiempo de mostrarlos o rellenarlos |
| Menús ilegibles para la página | Menús y banners en un Shadow DOM cerrado |
| Token de sesión protegido | Hasheado (SHA-256) en el servidor; las passkeys exigen además una clave propia de la instalación, no exportable |
| Origen controlado | La API de la extensión solo acepta los orígenes de la extensión Physalis |
| Todo queda registrado | Cada lectura de credencial, perfil o tarjeta y cada guardado figuran en el registro de auditoría |

La política de privacidad de la extensión detalla lo que envía, recibe y
conserva en tu ordenador.

## Ir más lejos

- [Bóvedas](bovedas) — dónde viven las entradas que usa la extensión
- [Primeros pasos](primeros-pasos) — crear tu cuenta y activar la doble
  autenticación
