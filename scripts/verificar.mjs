// Verificación antes de publicar: `node scripts/build.mjs --prod && node scripts/verificar.mjs`
// Falla (código 1) si hay enlaces internos rotos, formularios mal armados o restos de la vista previa en producción.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const errores = [];
const avisos = [];

if (!existsSync(DIST)) {
  console.error('No existe dist/. Ejecuta primero: node scripts/build.mjs --prod');
  process.exit(1);
}

function* htmls(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* htmls(p);
    else if (f.endsWith('.html')) yield p;
  }
}

// 1) Enlaces y archivos internos
for (const f of htmls(DIST)) {
  const h = readFileSync(f, 'utf8');
  if (h.includes('github.io')) errores.push(`${f.replace(DIST, '')}: contiene «github.io» en la versión de producción`);
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|tel:|data:|#|javascript:)/.test(u)) continue;
    u = u.split('#')[0].split('?')[0];
    if (!u) continue;
    let p = normalize(join(dirname(f), u));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) errores.push(`${f.replace(DIST, '')}: enlace roto → ${m[1]}`);
  }
}

// 2) Formularios propios
const dirForms = join(ROOT, 'src/forms');
for (const f of readdirSync(dirForms).filter((x) => x.endsWith('.json'))) {
  const def = JSON.parse(readFileSync(join(dirForms, f), 'utf8'));
  const claves = new Set();
  const todos = def.steps.flatMap((s) => s.fields);
  for (const q of todos) {
    if (claves.has(q.k)) errores.push(`${f}: pregunta repetida «${q.k}»`);
    claves.add(q.k);
    if (['radio', 'checkbox', 'select'].includes(q.type) && !q.options?.length) errores.push(`${f}: «${q.k}» no tiene opciones`);
  }
  for (const k of ['nombre', 'celular', 'correo']) {
    const q = todos.find((x) => x.k === k);
    if (!q) errores.push(`${f}: falta «${k}»`);
    else if (!q.required) errores.push(`${f}: «${k}» debe ser obligatoria`);
  }
  const page = join(DIST, def.path, 'index.html');
  if (!existsSync(page)) errores.push(`${f}: no se generó ${def.path}`);
  else if (!readFileSync(page, 'utf8').includes('name="autorizacion"')) errores.push(`${f}: la página no tiene la casilla de autorización`);
  const sm = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  if (!sm.includes(def.path)) errores.push(`${f}: falta en el sitemap`);
}

// 3) Pendientes de configuración (avisos, no bloquean)
const build = readFileSync(join(ROOT, 'scripts/build.mjs'), 'utf8');
if (/formEndpoint: ''/.test(build)) avisos.push('formEndpoint está vacío: los formularios aún no guardan en la hoja de Google.');
if (/gaId: ''/.test(build)) avisos.push('gaId está vacío: Analytics no se carga.');

avisos.forEach((a) => console.log('⚠ ', a));
if (errores.length) {
  errores.forEach((e) => console.error('✗', e));
  console.error(`\n${errores.length} problema(s).`);
  process.exit(1);
}
console.log('✓ Verificación correcta.');
