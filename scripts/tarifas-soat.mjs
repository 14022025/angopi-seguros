// Genera src/pages/tarifas-soat.html a partir de src/data/tarifas-soat-2026.json.
// Las cifras salen del PDF oficial de Angopi (files/TarifasSOAT2026.pdf). Cada fila se comprueba:
// prima + contribución + tasa RUNT = valor total. Si una no cuadra, no se genera la página.
// Uso: node scripts/tarifas-soat.mjs && node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const d = JSON.parse(readFileSync(new URL('../src/data/tarifas-soat-2026.json', import.meta.url), 'utf8'));
const $ = (n) => '$' + n.toLocaleString('es-CO').replace(/\./g, '.');
for (const c of d.clases) for (const t of c.tablas) for (const f of t.filas) {
  if (f[4] - f[2] - f[3] !== d.runt) throw new Error(`Clase ${c.n}, código ${f[0]}: la suma no cuadra`);
}
const tabla = (t) => `
          ${t.t ? `<h3 class="soat-sub">${t.t}</h3>` : ''}
          <table class="soat-table">
            <thead><tr><th scope="col">Código</th><th scope="col">Vehículo</th><th scope="col" class="num">Prima</th><th scope="col" class="num">Contribución</th><th scope="col" class="num">Total a pagar</th></tr></thead>
            <tbody>${t.filas.map(([cod, v, p, c, tot]) => `
              <tr><td class="cod">${cod}</td><td class="veh">${v}</td><td class="num" data-l="Prima">${$(p)}</td><td class="num" data-l="Contribución">${$(c)}</td><td class="num tot" data-l="Total">${$(tot)}</td></tr>`).join('')}
            </tbody>
          </table>`;
const html = `---
title: Tarifas SOAT 2026 | Angopi
description: Cuánto cuesta el SOAT en 2026 según tu vehículo: motos, carros familiares, camionetas, taxis y servicio público. Valor total con contribución y tasa RUNT.
path: tarifas-soat/
nav: personas
crumb: Tarifas SOAT 2026
---
<!-- Página generada con scripts/tarifas-soat.mjs: editar src/data/tarifas-soat-2026.json, no este archivo -->
<section class="frame page-hero" aria-labelledby="titulo">
  <nav class="breadcrumbs" aria-label="Ruta de navegación"><ol><li><a href="{{root}}">Inicio</a></li><li><a href="{{root}}personas/#soat">Personas</a></li><li aria-current="page">Tarifas SOAT 2026</li></ol></nav>
  <h1 id="titulo"><span class="dim">Tarifas</span> SOAT 2026.</h1>
  <p class="lead">Busca la clase de tu vehículo. El total a pagar ya incluye la contribución y la tasa&nbsp;RUNT.</p>
  <div class="btn-row"><a class="btn btn--light" href="{{link:soat}}" target="_blank" rel="noopener">Comprar mi SOAT{{icon:external:icon--sm}}</a><a class="btn btn--outline-light" href="{{root}}files/TarifasSOAT2026.pdf" target="_blank" rel="noopener">{{icon:download:icon--sm}}Descargar en PDF</a></div>
</section>

<section class="section soat">
  <div class="container">
    <nav class="soat-jump" aria-label="Clases de vehículo"><ul class="jump">${d.clases.map((c) => `<li><a class="chip" href="#clase-${c.n}">${c.nombre}</a></li>`).join('')}</ul></nav>
    <div class="soat-list">${d.clases.map((c) => `
      <article class="card soat-card" id="clase-${c.n}" aria-labelledby="clase-${c.n}-t">
        <header class="soat-card__head"><span class="soat-card__icon">{{icon:${c.icono}}}</span><div><p class="soat-card__kicker">Clase ${c.n}</p><h2 id="clase-${c.n}-t">${c.nombre}</h2></div></header>
        <div class="soat-card__body">${c.tablas.map(tabla).join('')}
        </div>
      </article>`).join('')}
    </div>
    <p class="soat-note">Los valores pueden cambiar según disposición del Gobierno. Tasa RUNT incluida: ${$(d.runt)}. ¿Dudas sobre tu clase? <a href="{{wa:¡Hola! Quiero saber cuánto cuesta el SOAT de mi vehículo.}}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>.</p>
  </div>
</section>
`;
writeFileSync(new URL('../src/pages/tarifas-soat.html', import.meta.url), html);
console.log('✓ src/pages/tarifas-soat.html');
