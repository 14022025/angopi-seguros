# Respaldo del formulario de contacto

El formulario de `/contacto/` abre WhatsApp con el mensaje armado. Para que ninguna solicitud se pierda, además se guarda una copia en una hoja de Google de **Angopi** y se avisa por correo.

```
Persona → formulario ─┬─► WhatsApp +57 301 363 1792 (como siempre)
                      └─► Apps Script de Angopi ─┬─► Hoja "Contactos" (Google Sheets)
                                                 └─► Correo de aviso a AVISAR_A
```

Solo se envía si la persona marca la **autorización de tratamiento de datos**. Si falla el respaldo, WhatsApp se abre igual.

## Instalación (con la cuenta de Google de Angopi)

1. Crear una hoja de cálculo nueva en la cuenta de Angopi, llamada «Contactos angopi.co».
2. Extensiones → Apps Script. Pegar el contenido de `docs/contactos-apps-script.gs`.
3. Cambiar `AVISAR_A` por el/los correos que Angopi defina.
4. Elegir la función **preparar** en la barra de arriba y pulsar **Ejecutar** (autorizar permisos). Deja la hoja «Contactos» lista: encabezado azul, filas alternadas, filtros, menú de Estado con colores y un enlace «Escribir» a WhatsApp por cada persona.
5. Implementar → Nueva implementación → tipo **Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. Autorizar los permisos.
6. Copiar la URL de la aplicación web (termina en `/exec`) en `SITE.formEndpoint` de `scripts/build.mjs`.
7. `node scripts/build.mjs --prod` y volver a subir `dist/` al cPanel.

## Quién ve los datos
Los ve quien tenga acceso a la hoja y a la cuenta de Google de Angopi. Revisar y limitar ese acceso. Conviene compartir la hoja solo con quien atiende las solicitudes.

## Pendientes antes de activarlo
- Angopi define quién recibe los avisos (`AVISAR_A`).
- La política de datos debe mencionar que la solicitud se guarda en una hoja de Google y a quién se transmite.
- Definir cuánto tiempo se conservan los contactos y quién los borra cuando alguien lo pida.

## Cómo se lee la hoja
| Columna | Qué es |
|---|---|
| Fecha | Cuándo llegó |
| Qué necesita | Carro o moto, vida o salud, hogar, arriendo, empresa u otra cosa |
| Nombre, Celular, Correo, Ciudad, Mensaje | Lo que escribió la persona |
| WhatsApp | Enlace «Escribir» que abre el chat con esa persona |
| Estado | Menú: Nuevo → Contactado → Cotizando → Cerrado / No interesa (cada uno con su color) |
| Responsable, Notas | Para que el equipo anote quién la atiende y qué pasó |
| Autorizó datos | «Sí» siempre: no se guarda nada sin autorización |

## Medición
Con Analytics activo, cada clic hacia SURA, Agente Motor, los formularios de Google, Calendly y WhatsApp queda como evento (`clic_proveedor`, `clic_formulario`, `clic_cita`, `clic_whatsapp`). Los enlaces a proveedores llevan `rel="sponsored"`.

## Preseleccionar la necesidad
`/contacto/?necesidad=vida` (también `salud`, `hogar`, `auto`, `arriendo`, `empresa`, `otro`) abre el formulario con esa opción marcada. Sirve para reemplazar un formulario externo por contacto personal.
