# Agente Santé: versiones publicadas

El agente Santé lee la configuración de un servidor para el servicio Santé de Physalis. No cambia
ningún ajuste, no abre ningún puerto y no recoge ningún secreto. Su código es público:
[physalis-sante-agent](https://github.com/physalis-cloud/physalis-sante-agent).

Esta página da la dirección y la huella de referencia del instalador. Antes de pegar el comando que
muestra Physalis, compárelas: deben ser idénticas.

| Versión | Huella SHA-256 de `install.sh` |
|---|---|
| 0.3.0 | `2c9ef003c8c6236c46dd58b7631ff09c60d21f81f5c0c6919535900674f93e41` |

Dirección: `https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.3.0/install.sh`

**Si la dirección o la huella es distinta, no lo instale** y escríbanos a
[contact@argoweb.fr](mailto:contact@argoweb.fr).

## Comprobar en el servidor

```bash
cd "$(mktemp -d)" &&
curl -fsSLO https://github.com/physalis-cloud/physalis-sante-agent/releases/download/v0.3.0/install.sh &&
echo "2c9ef003c8c6236c46dd58b7631ff09c60d21f81f5c0c6919535900674f93e41  install.sh" | sha256sum -c
```

La respuesta esperada es `install.sh: OK`. Después, el propio instalador comprueba que el paquete
está firmado con la clave de Physalis, y se detiene si no lo está. Huella de esa clave:
`SHA256:Uwhxp+DZoM+NMpzxEYYcuZQWPCeTNRL5OZVnF0hCZkE`

## Vigilar los accesos y los contenedores (opcional)

La vigilancia está apagada tras la instalación. Usted la activa, y la detiene, en el servidor:

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --activer-veille
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --arreter-veille
```

Cada 15 minutos, envía a Physalis lo que es nuevo:

- las conexiones SSH con éxito: cuenta, método, huella de la clave, **dirección IP** y hora;
- lo que permitiría a un intruso quedarse: cuentas, claves SSH, derechos de administración, tareas
  programadas y servicios;
- los programas iniciados desde una carpeta temporal o la memoria, o con el nombre de un minero conocido;
- los contenedores, vistos desde el servidor, sin ejecutar nada en ellos: nombre, imagen, fecha de
  creación, derechos sobre el servidor, programas sospechosos, shells y herramientas de descarga,
  direcciones de Internet a las que se conecta una base de datos y, cada seis horas, rutas de los
  archivos ejecutables o sensibles añadidos o modificados, con una huella para los sensibles. El contenido de los volúmenes no se lee.

Una vigilancia activada antes de la versión 0.3.0 solo cubre los accesos, y la actualización no la
amplía. Vuelva a ejecutar `--activer-veille` para añadir los contenedores.

Nunca envía el comentario de una clave, una línea de comandos, una variable de entorno ni el
contenido de un archivo.

Physalis borra una conexión 90 días después de su última aparición, y un incidente confirmado un año
después de su tratamiento. Para ver lo que se enviaría: `sudo /usr/local/lib/physalis-sante/physalis-sante-veille --lisible`.

La vigilancia observa y alerta; no bloquea nada.

## Desinstalar

```bash
sudo /usr/local/lib/physalis-sante/physalis-sante-maj --retirer
```
