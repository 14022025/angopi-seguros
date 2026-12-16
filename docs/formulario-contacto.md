# Respaldo del formulario de contacto

El formulario de `/contacto/` abre WhatsApp con el mensaje armado. Para que ninguna solicitud se pierda, además se guarda una copia en una hoja de Google de **Angopi** y se avisa por correo.

```
Persona → formulario ─┬─► WhatsApp +57 301 363 1792 (como siempre)
                      └─► Apps Script de Angopi ─┬─► Hoja "Contactos" (Google Sheets)
                                                 └─► Correo de aviso a AVISAR_A
```

Solo se envía si la persona marca la **autorización de tratamiento de datos**. Si falla el respaldo, WhatsApp se abre igual.

## Instalación (con la cuenta de Google de Angopi)

1. Crear una hoja de cálculo nueva, por ejemplo «Contactos angopi.co».
2. Extensiones → Apps Script. Pegar el contenido de `docs/contactos-apps-script.gs`.
3. Cambiar `AVISAR_A` por el/los correos que Angopi defina.
4. Implementar → Nueva implementación → tipo **Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. Autorizar los permisos.
5. Copiar la URL de la aplicación web (termina en `/exec`) en `SITE.formEndpoint` de `scripts/build.mjs`.
6. `node scripts/build.mjs --prod` y volver a subir `dist/` al cPanel.

## Quién ve los datos
Los ve quien tenga acceso a la hoja y a la cuenta de Google de Angopi. Revisar y limitar ese acceso. Conviene compartir la hoja solo con quien atiende las solicitudes.

## Pendientes antes de activarlo
- Angopi define quién recibe los avisos (`AVISAR_A`).
- La política de datos debe mencionar que la solicitud se guarda en una hoja de Google y a quién se transmite.
- Definir cuánto tiempo se conservan los contactos y quién los borra cuando alguien lo pida.
