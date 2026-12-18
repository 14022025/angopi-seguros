/**
 * Solicitudes de angopi.co → hoja de Google de ANGOPI + aviso por correo.
 * Va dentro de la hoja (Extensiones → Apps Script). Guía: docs/formulario-contacto.md
 *
 * Pasos: 1) pegar este código  2) revisar los correos de AVISAR_A (hoy angopi.ltda@gmail.com, según el brief de Angopi)  3) ejecutar «preparar» una vez
 *        4) Implementar → Aplicación web (Ejecutar como: yo · Acceso: cualquier persona).
 * Cada formulario tiene su pestaña: Contactos, Vida, Salud, Hogar, Estudiantil, Autos, Otros seguros.
 */

// ⚠️ Correos que reciben el aviso, por formulario (varios separados por coma). Según el brief de Angopi, todos van a angopi.ltda@gmail.com.
var AVISAR_A = {
  contacto: 'angopi.ltda@gmail.com',
  vida: 'angopi.ltda@gmail.com',
  salud: 'angopi.ltda@gmail.com',
  hogar: 'angopi.ltda@gmail.com',
  estudiantil: 'angopi.ltda@gmail.com',
  autos: 'angopi.ltda@gmail.com',
  otros: 'angopi.ltda@gmail.com',
};

var PESTANAS = { contacto: 'Contactos', vida: 'Vida', salud: 'Salud', hogar: 'Hogar', estudiantil: 'Estudiantil', autos: 'Autos', otros: 'Otros seguros' };
var ESTADOS = ['Nuevo', 'Contactado', 'Cotizando', 'Cerrado', 'No interesa'];
var COLORES = { 'Nuevo': '#FFE08A', 'Contactado': '#BFD7FF', 'Cotizando': '#D9C8F5', 'Cerrado': '#BDE8C8', 'No interesa': '#E3E3E3' };
var AZUL = '#418EF2';

// Columnas fijas (lo que el equipo mira primero). Después van las respuestas, en el orden del formulario.
var FIJAS = ['Fecha', 'Nombre', 'Celular', 'WhatsApp', 'Correo', 'Estado', 'Responsable', 'Notas'];
var ANCHO_FIJAS = [130, 180, 120, 100, 200, 110, 130, 260];
// Pestaña de contacto rápido: columnas propias
var CABECERA_CONTACTO = ['Fecha', 'Qué necesita', 'Nombre', 'Celular', 'WhatsApp', 'Correo', 'Ciudad', 'Mensaje', 'Estado', 'Responsable', 'Notas', 'Autorizó datos'];
var ANCHO_CONTACTO = [130, 150, 170, 120, 100, 190, 100, 300, 110, 130, 260, 100];

/** Ejecutar UNA vez: crea y deja bonitas todas las pestañas. Se puede repetir sin perder datos. */
function preparar() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(PESTANAS).forEach(function (id) {
    var hoja = libro.getSheetByName(PESTANAS[id]) || libro.insertSheet(PESTANAS[id]);
    if (hoja.getLastRow() === 0) {
      var cab = id === 'contacto' ? CABECERA_CONTACTO : FIJAS;
      hoja.getRange(1, 1, 1, cab.length).setValues([cab]);
    }
    formatear(hoja, id);
  });
  var primera = libro.getSheets()[0];
  if (primera.getName().indexOf('Hoja') === 0 && primera.getLastRow() === 0) libro.deleteSheet(primera);
  libro.setActiveSheet(libro.getSheetByName(PESTANAS.contacto));
}

function formatear(hoja, id) {
  var n = hoja.getLastColumn();
  var cab = hoja.getRange(1, 1, 1, n).getValues()[0];
  var anchos = id === 'contacto' ? ANCHO_CONTACTO : ANCHO_FIJAS;
  hoja.getRange(1, 1, 1, n).setBackground(AZUL).setFontColor('#FFFFFF').setFontWeight('bold')
    .setHorizontalAlignment('center').setVerticalAlignment('middle').setWrap(true);
  hoja.setRowHeight(1, 40);
  hoja.setFrozenRows(1);
  hoja.setFrozenColumns(id === 'contacto' ? 3 : 2);
  for (var c = 1; c <= n; c++) hoja.setColumnWidth(c, anchos[c - 1] || 190);
  var filas = Math.max(hoja.getMaxRows() - 1, 1);
  if (hoja.getMaxColumns() < n) hoja.insertColumnsAfter(hoja.getMaxColumns(), n - hoja.getMaxColumns());
  hoja.getRange(2, 1, filas, n).setVerticalAlignment('top').setWrap(true).setFontFamily('Arial').setFontSize(10);
  hoja.getRange(2, 1, filas, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  var colEstado = cab.indexOf('Estado') + 1;
  if (colEstado) {
    hoja.getRange(2, colEstado, filas, 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).setAllowInvalid(false).build());
    var rango = hoja.getRange(2, colEstado, filas, 1);
    hoja.setConditionalFormatRules(ESTADOS.map(function (e) {
      return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(e).setBackground(COLORES[e]).setRanges([rango]).build();
    }));
  }
  hoja.getBandings().forEach(function (b) { b.remove(); });
  hoja.getRange(1, 1, hoja.getMaxRows(), n).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);
  hoja.getRange(1, 1, 1, n).setBackground(AZUL).setFontColor('#FFFFFF');
  if (hoja.getFilter()) hoja.getFilter().remove();
  hoja.getRange(1, 1, hoja.getMaxRows(), n).createFilter();
}

function responder(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function limpio(v, max) {
  v = String(v == null ? '' : v).trim().slice(0, max || 500);
  // Un texto escrito por la persona nunca se interpreta como fórmula.
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function enlaceWhatsapp(telefono) {
  var d = String(telefono).replace(/\D/g, '');
  if (d.length === 10) d = '57' + d;
  return '=HYPERLINK("https://wa.me/' + d + '";"Escribir")';
}

function doPost(e) {
  var cuerpo = (e && e.postData && e.postData.contents) || '';
  if (cuerpo.length > 30000) return responder({ ok: false, error: 'grande' });
  var json = null;
  if (cuerpo.charAt(0) === '{') {
    try { json = JSON.parse(cuerpo); } catch (err) { return responder({ ok: false, error: 'formato' }); }
  }
  return json ? guardarCotizador(json) : guardarContacto((e && e.parameter) || {});
}

/** Cotizadores por pasos (vida, hogar, pyme): una pestaña por formulario. */
function guardarCotizador(d) {
  var id = String(d.formulario || '');
  if (!PESTANAS[id] || id === 'contacto') return responder({ ok: false, error: 'formulario' });
  if (d.trampa) return responder({ ok: true }); // robot: se ignora sin avisarle
  if (d.autorizacion !== 'si' || !Array.isArray(d.campos)) return responder({ ok: false, error: 'autorizacion' });
  var v = {};
  d.campos.forEach(function (c) { if (c && c.k) v[c.k] = c; });
  var nombre = limpio(v.nombre && v.nombre.v, 120);
  var celular = limpio(v.celular && v.celular.v, 30);
  if (nombre.length < 2 || !/^[+()\d\s-]{7,20}$/.test(celular)) return responder({ ok: false, error: 'datos' });

  // Freno a dobles envíos del mismo celular en un minuto
  var cache = CacheService.getScriptCache();
  var llave = id + ':' + celular.replace(/\D/g, '');
  if (cache.get(llave)) return responder({ ok: true });
  cache.put(llave, '1', 60);

  var url = '';
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var libro = SpreadsheetApp.getActiveSpreadsheet();
    var hoja = libro.getSheetByName(PESTANAS[id]);
    if (!hoja) { preparar(); hoja = libro.getSheetByName(PESTANAS[id]); }
    var n = hoja.getLastColumn();
    var cab = hoja.getRange(1, 1, 1, n).getValues()[0];
    // Columnas de respuestas: se crean la primera vez que aparece cada pregunta
    var nuevas = false;
    d.campos.forEach(function (c) {
      if (!c || !c.k || c.k === 'nombre' || c.k === 'celular' || c.k === 'correo') return;
      var et = limpio(c.e || c.k, 120);
      if (cab.indexOf(et) === -1) { cab.push(et); nuevas = true; }
    });
    ['Autorizó tratamiento de datos', 'Autorizó datos sensibles', 'Página'].forEach(function (et) {
      if (cab.indexOf(et) === -1) { cab.push(et); nuevas = true; }
    });
    if (nuevas) {
      hoja.getRange(1, 1, 1, cab.length).setValues([cab]);
      formatear(hoja, id);
    }
    var fila = cab.map(function () { return ''; });
    fila[0] = new Date();
    fila[cab.indexOf('Nombre')] = nombre;
    fila[cab.indexOf('Celular')] = celular;
    fila[cab.indexOf('WhatsApp')] = enlaceWhatsapp(celular);
    fila[cab.indexOf('Correo')] = limpio(v.correo && v.correo.v, 120);
    fila[cab.indexOf('Estado')] = 'Nuevo';
    d.campos.forEach(function (c) {
      if (!c || !c.k || c.k === 'nombre' || c.k === 'celular' || c.k === 'correo') return;
      var i = cab.indexOf(limpio(c.e || c.k, 120));
      if (i > -1) fila[i] = limpio(c.v, 1000);
    });
    fila[cab.indexOf('Autorizó tratamiento de datos')] = 'Sí';
    fila[cab.indexOf('Autorizó datos sensibles')] = d.sensibles === 'si' ? 'Sí' : (d.sensibles === 'no' ? 'No' : '');
    fila[cab.indexOf('Página')] = limpio(d.pagina, 200);
    hoja.appendRow(fila);
    url = libro.getUrl() + '#gid=' + hoja.getSheetId();
  } finally {
    lock.releaseLock();
  }
  // El correo NO incluye documento, salud ni ingresos: eso se ve en la hoja.
  try {
    MailApp.sendEmail({
      to: AVISAR_A[id],
      subject: 'Nueva cotización de ' + limpio(d.producto, 60) + ': ' + nombre,
      body: 'Llegó una solicitud por la página.\n\n' +
        'Producto: ' + limpio(d.producto, 60) + '\n' +
        'Nombre: ' + nombre + '\n' +
        'Celular: ' + celular + '\n' +
        'Correo: ' + limpio(v.correo && v.correo.v, 120) + '\n\n' +
        'Todas las respuestas están en la hoja, pestaña «' + PESTANAS[id] + '», con estado «Nuevo»:\n' + url,
    });
  } catch (err) { /* la fila ya quedó guardada */ }
  return responder({ ok: true });
}

/** Contacto rápido (formulario corto de /contacto/). */
function guardarContacto(p) {
  var nombre = limpio(p.nombre, 120);
  var telefono = limpio(p.telefono, 30);
  if (p.sitio_web) return responder({ ok: true });
  if (nombre.length < 2 || !/^[+()\d\s-]{7,20}$/.test(telefono) || p.autorizacion !== 'si') return responder({ ok: false });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var libro = SpreadsheetApp.getActiveSpreadsheet();
    var hoja = libro.getSheetByName(PESTANAS.contacto);
    if (!hoja) { preparar(); hoja = libro.getSheetByName(PESTANAS.contacto); }
    hoja.appendRow([
      new Date(), limpio(p.necesidad, 80), nombre, telefono, enlaceWhatsapp(telefono),
      limpio(p.correo, 120), limpio(p.ciudad, 80), limpio(p.mensaje, 1000), 'Nuevo', '', '', 'Sí',
    ]);
  } finally {
    lock.releaseLock();
  }
  try {
    MailApp.sendEmail({
      to: AVISAR_A.contacto,
      subject: 'Nueva solicitud desde angopi.co: ' + nombre,
      body: 'Llegó una solicitud por el formulario de contacto.\n\n' +
        'Qué necesita: ' + (p.necesidad || '-') + '\n' +
        'Nombre: ' + nombre + '\n' +
        'Celular: ' + telefono + '\n' +
        'Correo: ' + (p.correo || '-') + '\n' +
        'Mensaje: ' + (p.mensaje || '-') + '\n\n' +
        'Quedó guardada en la pestaña «Contactos» con estado «Nuevo». También debió llegar por WhatsApp si la persona envió el mensaje.',
    });
  } catch (err) { /* la fila ya quedó guardada */ }
  return responder({ ok: true });
}
