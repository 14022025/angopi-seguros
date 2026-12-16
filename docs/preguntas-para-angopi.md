# Preguntas abiertas para Angopi

Para cerrar el flujo de datos del sitio. Marcar cada una cuando se responda.

## Quién recibe y quién ve
- [ ] ¿A qué correo(s) deben llegar los avisos de nuevas solicitudes del formulario de contacto? (`AVISAR_A` en el script)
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
- [ ] ¿Existen y se usan las cuentas info@, gerencia@, comercial@, asistente@, tecnico@ y ventas@angopi.co?
- [ ] ¿Quién administra el cPanel y el DNS tras la entrega? (falta el registro DMARC)
- [ ] ¿La landing de WordPress `landing-wp-…angopi.co` sigue en uso?

## Legal
- [ ] Validar el texto final de la **política de tratamiento de datos** (hoy dice «en revisión») y la dirección donde se radican reclamos (se quitó la oficina del sitio).
- [ ] ¿Cuánto tiempo conservan los contactos de la hoja y quién los borra cuando alguien lo pide?
