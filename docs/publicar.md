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
   - Variable opcional `FTP_DIR` si no es `/public_html/`.
3. Probar con Actions → *Publicar en angopi.co* → **Run workflow**.

Las contraseñas nunca van en el repositorio ni en el chat: solo como Secrets de GitHub.

## Antes del primer día en vivo
- Respaldar el `public_html` actual.
- Poner la dirección del script en `SITE.formEndpoint` y confirmar `SITE.gaId` en `scripts/build.mjs`.
- Enviar `https://www.angopi.co/sitemap.xml` en Search Console.

## Plan B sin automatización
`node scripts/build.mjs --prod` y subir el contenido de `dist/` (o el zip `deploy/angopi-publicar.zip`) con el Administrador de archivos del cPanel.
