# Cómo se publica (pim, pam, pum)

```
tú/Claude → rama → pull request → main
                                   ├─ GitHub Actions «Verificar sitio»: genera, comprueba enlaces y formularios
                                   ├─ vista previa: https://theo272004.github.io/angopi-seguros/ (GitHub Pages, desde main)
                                   └─ «Publicar en angopi.co»: sube dist/ al cPanel por FTPS (apagado hasta activarlo)
```

## Día a día
1. Se cambia `src/` o `assets/` y se ejecuta `node scripts/build.mjs` (deja la vista previa lista en la raíz).
2. Se sube a una rama y se abre un pull request: **Verificar sitio** corre solo y avisa si hay enlaces rotos, formularios mal armados o la vista previa sin actualizar.
3. Al unir a `main`, la vista previa se actualiza sola.

## Activar la publicación automática en angopi.co
1. En el cPanel: **Cuentas FTP** → crear una cuenta solo para esto, con la carpeta `public_html`.
2. En GitHub (Settings → Secrets and variables → Actions):
   - Secrets: `FTP_SERVER` (por ejemplo `ftp.angopi.co`), `FTP_USERNAME`, `FTP_PASSWORD`.
   - Variable `DEPLOY_ACTIVO` = `true` (para pausar, ponerla en `false`).
   - Variable `FTP_DIR`: si la cuenta FTP ya arranca dentro de `public_html` (como `cpanel@angopi.co`), poner `/`; si arranca en la carpeta personal, dejar `/public_html/`.
   - El `.htaccess` de `public_html` hoy es de solo lectura (0444): antes del primer despliegue hay que dejarlo en 0644 (Administrador de archivos → Permisos). El nuestro ya incluye el bloque de PHP 7.0 del hosting.
3. Probar con Actions → *Publicar en angopi.co* → **Run workflow**.

Las contraseñas nunca van en el repositorio ni en el chat: solo como Secrets de GitHub.

## Antes del primer día en vivo
- Respaldar el `public_html` actual.
- Poner la dirección del script en `SITE.formEndpoint` y confirmar `SITE.gaId` en `scripts/build.mjs`.
- Enviar `https://www.angopi.co/sitemap.xml` en Search Console.

## Plan B sin automatización
`node scripts/build.mjs --prod` y subir el contenido de `dist/` (o el zip `deploy/angopi-publicar.zip`) con el Administrador de archivos del cPanel.

## Primer despliegue (recomendado)
1. Con `DEPLOY_ACTIVO=true`, ir a Actions → «Publicar en angopi.co (cPanel)» → Run workflow con **ensayo marcado**: lista lo que subiría y no sube nada.
2. Si la lista es la esperada, volver a ejecutarlo con el ensayo **desmarcado** (o unir a `main`).
3. Servidor `ftp.angopi.co`, puerto 21, FTPS explícito; cuenta `deploy@angopi.co` (arranca en `public_html`, por eso `FTP_DIR=/`).
4. Si algo sale mal: restaurar `public_html` desde JetBackup (copias diarias).
