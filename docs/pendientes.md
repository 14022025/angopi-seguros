# Angopi — pendientes y preguntas (16 dic 2026)

## Falta hacer
**Kaiva (nosotros)**
- [x] Hoja «Solicitudes sitio web Angopi» creada, script publicado como app web y URL en `SITE.formEndpoint` (18 dic). Se prueba desde el sitio de angopi.co; la vista previa github.io no envía, a propósito.
- [ ] Unir el PR a `main`; luego activar la publicación (secretos `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`; variable `FTP_DIR=/`; variable `DEPLOY_ACTIVO=true`).
- [ ] Confirmar licencia de las fotos de Moto, Viaje y Estudiantil (Magnific); foto propia del SOAT; las 8 del carrusel.
- [ ] Añadir enlace de X al pie (falta la URL).
- [x] Descripción del inicio acortada y carrusel en orden (Carro, Arrendamiento, Viaje primero).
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

## Encontrado en la web vieja (16 dic)
- Página `pagos.html` con portales de pago de 8 aseguradoras; casi todos los enlaces ya no sirven (404). Decidir si hay sección de pagos y pedir los enlaces actuales.
- Segundo WhatsApp `573022268682` (Pagos, Formatos, Nosotros) vs `573013631792`: ¿cuál es el oficial?
- Enlace a una carpeta de Drive en el pie viejo y Linktree `linktr.ee/AgenciaSegurosAngopi`: ¿se conservan?

## SOAT (portal de Agente Motor)
- El botón «Comprar mi SOAT» abre `angopi.co.agentemotor.com`, plataforma de un tercero con login propio; no se puede editar ni integrar. Por ahora se deja así.
- Más adelante: preguntar a Agente Motor si permite logo y colores de Angopi o un subdominio propio (p. ej. `soat.angopi.co`, que crearía Ronald en el cPanel). Si no, evaluar que un asesor gestione el SOAT con formulario propio.
- [x] Fotos: Sarah puso los créditos (licencia gratuita con atribución). Falta confirmar que ninguna sea «Premium» en Magnific.
