/**
 * Contactos de angopi.co → hoja de Google de ANGOPI + aviso por correo.
 * Va dentro de la hoja (Extensiones → Apps Script). Guía: docs/formulario-contacto.md
 *
 * Pasos: 1) pegar este código  2) cambiar AVISAR_A  3) ejecutar «preparar» una vez
 *        4) Implementar → Aplicación web (Ejecutar como: yo · Acceso: cualquier persona).
 */

// ⚠️ Correos que reciben el aviso (separados por coma). Los define Angopi.
var AVISAR_A = 'CAMBIAR@angopi.co';

var HOJA = 'Contactos';
var ESTADOS = ['Nuevo', 'Contactado', 'Cotizando', 'Cerrado', 'No interesa'];
var COLORES = { 'Nuevo': '#FFE08A', 'Contactado': '#BFD7FF', 'Cotizando': '#D9C8F5', 'Cerrado': '#BDE8C8', 'No interesa': '#E3E3E3' };
//             A        B                C         D          E          F       G          H          I          J              K        L
var CABECERA = ['Fecha', 'Qué necesita', 'Nombre', 'Celular', 'WhatsApp', 'Correo', 'Ciudad', 'Mensaje', 'Estado', 'Responsable', 'Notas', 'Autorizó datos'];
var ANCHOS =   [130,     150,             170,      120,       110,        190,      100,      300,       110,      130,           260,     100];

/** Ejecutar UNA vez: crea y deja bonita la hoja «Contactos». Se puede volver a ejecutar sin perder datos. */
function preparar() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
  var n = CABECERA.length;

  hoja.getRange(1, 1, 1, n).setValues([CABECERA])
    .setBackground('#418EF2').setFontColor('#FFFFFF').setFontWeight('bold')
    .setHorizontalAlignment('center').setVerticalAlignment('middle');
  hoja.setRowHeight(1, 36);
  hoja.setFrozenRows(1);
  hoja.setFrozenColumns(3);
  for (var i = 0; i < n; i++) hoja.setColumnWidth(i + 1, ANCHOS[i]);

  var filas = Math.max(hoja.getMaxRows() - 1, 1);
  var cuerpo = hoja.getRange(2, 1, filas, n);
  cuerpo.setVerticalAlignment('top').setWrap(true).setFontFamily('Arial').setFontSize(10);
  hoja.getRange(2, 1, filas, 1).setNumberFormat('dd/mm/yyyy hh:mm');

  // Menú desplegable del Estado + colores por estado
  hoja.getRange(2, 9, filas, 1).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).setAllowInvalid(false).build());
  var reglas = ESTADOS.map(function (e) {
    return SpreadsheetApp.newConditionalFormatRule()
      .whenTextEqualTo(e).setBackground(COLORES[e]).setRanges([hoja.getRange(2, 9, filas, 1)]).build();
  });
  hoja.setConditionalFormatRules(reglas);

  // Filas alternadas y filtro (quitar los anteriores para poder repetir «preparar»)
  hoja.getBandings().forEach(function (b) { b.remove(); });
  hoja.getRange(1, 1, hoja.getMaxRows(), n).applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, false, false);
  hoja.getRange(1, 1, 1, n).setBackground('#418EF2').setFontColor('#FFFFFF');
  if (hoja.getFilter()) hoja.getFilter().remove();
  hoja.getRange(1, 1, hoja.getMaxRows(), n).createFilter();

  // Recorta las columnas que no se usan y deja la hoja limpia
  if (hoja.getMaxColumns() > n) hoja.deleteColumns(n + 1, hoja.getMaxColumns() - n);
  var primera = libro.getSheets()[0];
  if (primera.getName() !== HOJA && primera.getLastRow() === 0) libro.deleteSheet(primera);
  libro.setActiveSheet(hoja);
  Logger.log('Hoja lista.');
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  var nombre = String(p.nombre || '').trim().slice(0, 120);
  var telefono = String(p.telefono || '').trim().slice(0, 30);
  // Sin nombre, sin teléfono o sin autorización: no se guarda nada.
  if (nombre.length < 2 || !/^[+()\d\s-]{7,20}$/.test(telefono) || p.autorizacion !== 'si') {
    return ContentService.createTextOutput('ignorado');
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var libro = SpreadsheetApp.getActiveSpreadsheet();
    var hoja = libro.getSheetByName(HOJA);
    if (!hoja) { preparar(); hoja = libro.getSheetByName(HOJA); }
    // Enlace directo a WhatsApp (solo dígitos; 10 dígitos = celular colombiano)
    var digitos = telefono.replace(/\D/g, '');
    if (digitos.length === 10) digitos = '57' + digitos;
    var enlace = '=HYPERLINK("https://wa.me/' + digitos + '";"Escribir")';
    var fila = [
      new Date(),
      String(p.necesidad || '').slice(0, 80),
      nombre,
      telefono,
      enlace,
      String(p.correo || '').slice(0, 120),
      String(p.ciudad || '').slice(0, 80),
      String(p.mensaje || '').slice(0, 1000),
      'Nuevo',
      '',
      '',
      'Sí',
    ];
    // Evita que un texto escrito por la persona se interprete como fórmula.
    fila = fila.map(function (v, i) { return i !== 4 && typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; });
    hoja.appendRow(fila);
  } finally {
    lock.releaseLock();
  }
  try {
    MailApp.sendEmail({
      to: AVISAR_A,
      subject: 'Nueva solicitud desde angopi.co: ' + nombre,
      body: 'Llegó una solicitud por el formulario de contacto.\n\n' +
        'Qué necesita: ' + (p.necesidad || '-') + '\n' +
        'Nombre: ' + nombre + '\n' +
        'Celular: ' + telefono + '\n' +
        'Correo: ' + (p.correo || '-') + '\n' +
        'Mensaje: ' + (p.mensaje || '-') + '\n\n' +
        'Quedó guardada en la hoja «' + HOJA + '» con estado «Nuevo». También debió llegar por WhatsApp si la persona envió el mensaje.',
    });
  } catch (err) { /* la fila ya quedó guardada */ }
  return ContentService.createTextOutput('ok');
}
