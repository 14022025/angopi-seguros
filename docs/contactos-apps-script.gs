/**
 * Respaldo de contactos del formulario de angopi.co.
 * Vive en la cuenta de Google de ANGOPI (dueña de la hoja y del script).
 * Guía de instalación: docs/formulario-contacto.md
 */

// ⚠️ Correos que reciben el aviso. Los define Angopi. Separados por coma.
var AVISAR_A = 'CAMBIAR@angopi.co';

var HOJA = 'Contactos';
var CABECERA = ['Fecha', 'Qué quiere proteger', 'Nombre', 'Celular', 'Correo', 'Ciudad', 'Mensaje', 'Autorizó tratamiento de datos', 'Página', 'Estado'];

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
    var hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(CABECERA);
      hoja.setFrozenRows(1);
    }
    var fila = [
      new Date(),
      String(p.necesidad || '').slice(0, 80),
      nombre,
      telefono,
      String(p.correo || '').slice(0, 120),
      String(p.ciudad || '').slice(0, 80),
      String(p.mensaje || '').slice(0, 1000),
      'Sí',
      String(p.pagina || '').slice(0, 200),
      'Nuevo',
    ];
    // Evita que una celda se interprete como fórmula.
    fila = fila.map(function (v) { return typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; });
    hoja.appendRow(fila);
  } finally {
    lock.releaseLock();
  }
  try {
    MailApp.sendEmail({
      to: AVISAR_A,
      subject: 'Nueva solicitud desde angopi.co: ' + nombre,
      body: 'Llegó una solicitud por el formulario de contacto.\n\n' +
        'Quiere proteger: ' + (p.necesidad || '-') + '\n' +
        'Nombre: ' + nombre + '\n' +
        'Celular: ' + telefono + '\n' +
        'Correo: ' + (p.correo || '-') + '\n' +
        'Mensaje: ' + (p.mensaje || '-') + '\n\n' +
        'Quedó guardada en la hoja "' + HOJA + '". También debió llegar por WhatsApp si la persona envió el mensaje.',
    });
  } catch (err) { /* la fila ya quedó guardada */ }
  return ContentService.createTextOutput('ok');
}
