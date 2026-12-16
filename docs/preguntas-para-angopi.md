# Preguntas abiertas para Angopi

## 🔴 Urgente (hallazgo de la auditoría del 15 dic 2026)
- [ ] El formulario de **hogar** (dueño `angopi.ltda@gmail.com`) permite **editar a cualquiera que tenga el enlace**. Con cambiar `/viewform` por `/edit` se ven las **71 respuestas** (nombres, identificación, dirección, valores de bienes). Poner el acceso general en **Restringido** (Compartir → Acceso general). Después, revisar quién lo abrió (historial de actividad) y evaluar con su asesor legal si debe tratarse como incidente de datos personales (Ley 1581).
- [ ] Revisar lo mismo en los formularios de **vida** y **pyme**, y en las hojas de respuestas y las carpetas donde caen los archivos subidos (Cámara de Comercio, RUT, cédulas, estados financieros).
- [ ] Marcar como **obligatoria** la casilla «Autorizo» del formulario de hogar (en vida y pyme ya lo es).

Para cerrar el flujo de datos del sitio. Marcar cada una cuando se responda.

## Formularios que existen en la cuenta de Angopi (según el video del 16 dic)
Cotización: **Hogar** (71 respuestas), **Pyme** (20), **Vida** (15), **Salud** (1), **Daños y Lucro**. Otros: «Actualización Estratégica de Información – Programa Integral de Seguros», «Formulario de información», «Formulario límites de contenidos» (2023, ya incluido dentro de Hogar), «Encuesta de satisfacción» (para funcionarios de Angopi) y copias antiguas de Vida y Hogar.
- [x] **Hogar** y **Vida** ya están rehechos en la página (`/cotizar/hogar/`, `/cotizar/vida/`).
- [ ] ¿**Pyme**, **Salud** y **Daños y Lucro** van en la página? Falta leer sus preguntas completas: que el dueño, en cada formulario, abra ⋮ → **Imprimir** → guardar como PDF y los envíe, o que dé acceso de **Editor** a kaivastudio30@gmail.com.
- [ ] ¿La «Actualización Estratégica» (para clientes actuales) y la «Encuesta de satisfacción» (interna) van en el sitio público o se quedan como formularios internos?
- [ ] La autorización actual dice que Angopi «queda autorizada… a no ser que Usted nos manifieste lo contrario». Es una autorización por silencio. El sitio nuevo usa una casilla que la persona marca (autorización expresa). Que el asesor legal confirme el texto.
- [ ] Archivos que hoy piden los formularios (avalúos y facturas en Hogar; Cámara de Comercio, RUT, cédula del representante y estados financieros en Pyme): en el sitio no se suben, el asesor los pide por canal seguro. ¿Confirman?

## Quién recibe y quién ve
- [x] Avisos de formularios: respondido en el brief (3 dic) — llegan a angopi.ltda@gmail.com, sincronizado con Outlook de gerencia y comercial. Ya está en `AVISAR_A`.
- [ ] El enlace `wa.me/573013631792` muestra el nombre de una **persona** («Andres Gonzalez de P»), no de la empresa, y sin señal de WhatsApp Business. ¿Es una línea personal? Conviene un perfil de empresa con el nombre «Angopi».
- [ ] ¿Quién atiende el WhatsApp +57 301 363 1792? ¿Es WhatsApp Business? ¿Cuántas personas lo usan?
- [ ] ¿Quién puede ver la hoja «Contactos» (nombres y teléfonos)? Idealmente solo quien atiende solicitudes.
- [ ] ¿Quién es el responsable del tratamiento de datos (nombre y cargo) para la política?

## Formularios
- [ ] **Vida** (Google Form): pide cédula, fecha de nacimiento, ingresos, familia, peso y estatura. ¿Lo mantienen o prefieren que un asesor pida estos datos personalmente? Propuesta: botón «Habla con un asesor» → `/contacto/?necesidad=vida`.
- [ ] **Hogar** (Google Form): al abrirlo sin sesión pide iniciar sesión (error 401). ¿Está restringido a la organización? Hay que dejarlo público o reemplazarlo por contacto.
- [ ] **Pyme** (Google Form): existe pero no está enlazado en el sitio. ¿Se usa? ¿Lo publicamos o se archiva?
- [ ] Para cada Google Form: ¿quién es el dueño, adónde llegan las respuestas, quién recibe aviso por correo y cuánto tiempo se guardan?
- [ ] Formatos de **conocimiento de cliente** (persona natural y jurídica, PDF): ¿la persona los devuelve por correo? ¿A cuál? ¿Quién los custodia?
- [ ] ¿Qué otros formularios consideran «muy personales» y prefieren manejar por contacto directo?

## Aliados y proveedores
- [ ] Confirmar que el código de asesor **10218** de SURA sigue vigente y es el de Angopi.
- [ ] Confirmar con SURA si los enlaces de **viajes** (`codigoAsesor=10218`) y de **motos** (que hoy redirige a sura.co) siguen siendo los correctos.
- [ ] Portal SOAT de Agente Motor (`angopi.co.agentemotor.com`): ¿sigue activo para Angopi? ¿Quién lo administra?
- [ ] Cotizador de arrendamiento (Arriendy, canal `angopi.co`): ¿está activo?
- [ ] ¿Hay otros aliados con enlace de asesor que deban incluirse?

## Correo y dominio
- [ ] Además existen `soporte@`, `web@` y `sync.systems@`: ¿de quién son y se usan? `gerencia@` tiene 2,45 GB y buzón sin límite.
- [ ] **DMARC:** falta el registro `_dmarc`. Necesitamos un correo que reciba los reportes. cPanel también marca un problema de **DNS inverso (PTR)** del servidor: lo corrige quien administra el hosting.
- [ ] Calendly: ¿de quién es la cuenta y a qué correo avisa cada cita? Hoy solo hay un tipo de evento («Asesoría»).
- [ ] ¿Existen y se usan las cuentas info@, gerencia@, comercial@, asistente@, tecnico@ y ventas@angopi.co?
- [ ] ¿Quién administra el cPanel y el DNS tras la entrega? (falta el registro DMARC)
- [ ] ¿La landing de WordPress `landing-wp-…angopi.co` sigue en uso?

## Legal
- [ ] Validar el texto final de la **política de tratamiento de datos** (hoy dice «en revisión») y la dirección donde se radican reclamos (se quitó la oficina del sitio).
- [ ] ¿Cuánto tiempo conservan los contactos de la hoja y quién los borra cuando alguien lo pide?
