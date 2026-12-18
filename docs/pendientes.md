# Angopi — pendientes y preguntas (16 dic 2026)

## Falta hacer
**Kaiva (nosotros)**
- [ ] Crear la hoja de Google en la cuenta de Angopi, pegar `docs/contactos-apps-script.gs`, ejecutar `preparar`, publicar como app web y poner la URL en `SITE.formEndpoint`.
- [ ] Unir el PR a `main`; luego activar la publicación (secretos `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`; variable `FTP_DIR=/`; variable `DEPLOY_ACTIVO=true`).
- [ ] Confirmar licencia de las fotos de Moto, Viaje y Estudiantil (Magnific); foto propia del SOAT; las 8 del carrusel.
- [ ] Añadir enlace de X al pie (falta la URL); acortar la descripción del inicio (~160 caracteres); orden del carrusel (Auto, Arrendamiento, Viaje primero).
- [ ] Vincular Analytics con Search Console; enviar `sitemap.xml` el día del lanzamiento; conectar Angopi en el panel de Kaiva OS.
- [ ] Google Maps: web, horario y fotos en la ficha; reseñas reales (fase 2: páginas por búsqueda grande).

**Cuenta de Angopi / cPanel (con OK)**
- [x] `public_html/.htaccess` a permisos 0644 (hecho el 16 dic).
- [ ] Cuenta FTP `deploy@angopi.co` con directorio `public_html` (campos llenos; falta generar la contraseña y pulsar Crear).
- [ ] Verificar Search Console (propiedad `angopi.co`).
- [ ] Google Form de Hogar en "Restringido" (urgente, 71 respuestas con identificación).
- [ ] DMARC (después del lanzamiento): un Gmail no recibe reportes de `angopi.co`. Crear el buzón `dmarc@angopi.co` y publicar TXT `_dmarc` = `v=DMARC1; p=none; rua=mailto:dmarc@angopi.co`.

**Ronald (técnico)**
- [ ] Mover o borrar `19052025.zip` (152 MB, público) y decidir sobre `old/` (WordPress 2021, PHP 7.0).
- [ ] Aclarar quién cambió `.htaccess` el 11 dic; DNS inverso; subir PHP con pruebas.

## Formularios en la página
Cinco propios (Vida, Salud, Hogar, Estudiantil, Autos) y uno general `cotizar/otros/` (moto, viaje, mascotas, bicicleta, rentas, exequias, vida crédito, hogar deudor y los seguros de empresa; elige el seguro con `?seguro=`). Todos guardan en la hoja (pestañas: Contactos, Vida, Salud, Hogar, Estudiantil, Autos, Otros seguros). Siguen por WhatsApp a propósito: los botones de «No sé qué necesito», los de asesoría al final de cada página y el de arrendamiento (cotizador SURA).

## Preguntas para Angopi
1. ¿Pueden validar la política de datos (David / Andrés) y dar la dirección para reclamos?
2. ¿Quién puede ver la hoja de solicitudes y cuánto tiempo guardan los datos?
3. ¿Se descartan Pyme, Daños y Lucro y los demás formularios internos? (la lista pedida: Vida, Salud, Hogar, Estudiantil, Autos)
4. ¿Los datos del "niñ@" de la lista son del formulario Estudiantil?
5. ¿Cuál es el enlace de X y es el WhatsApp de la agencia `573013631792`? ¿Es WhatsApp Business?
6. ¿Quién usa `soporte@`, `web@` y `sync.systems@`?
7. ¿Siguen `about.html`, `pagos.html`, `login.html` y `form-to-email.php`, o se pueden retirar?
8. ¿Quién es el dueño de `angopi.ltda@gmail.com`? Cambiar su contraseña (viajó por correo) y activar verificación en dos pasos.
9. Enlace vigente del sitio: el de `theo272004.github.io`; el del 3 dic fue de `14022025.github.io`.
