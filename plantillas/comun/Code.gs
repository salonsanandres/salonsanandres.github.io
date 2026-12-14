// ===== Invitación web · Salón de Eventos San Andrés =====
// Guarda confirmaciones, pases con nombre, mensajes de buenos deseos y fotos de los invitados.
// Las fotos se guardan en una carpeta de Google Drive que el script crea solo.
// Instrucciones en plantillas/LEEME.md (paso 3).

const CLAVE_PANEL = 'cambia-esta-clave';   // la clave del panel del anfitrión
const MAX_SIN_PASE = 10;                    // personas máximas para quien confirma sin pase
const MAX_FOTOS = 500;                      // fotos máximas por evento

const HOJAS = {
  Confirmaciones: ['Id', 'Fecha', 'Pase', 'Nombre', 'Asiste', 'Personas', 'Mensaje', 'Boleto'],
  Firmas: ['Id', 'Fecha', 'Nombre', 'Mensaje', 'Visible'],
  Pases: ['Id', 'Nombre', 'Lugares', 'Creado', 'Boleto'],
  Llegadas: ['Id', 'Hora', 'Nombre', 'Personas', 'Boleto'],
  Ganadores: ['Id', 'Hora', 'Boleto', 'Nombre', 'Regalo'],
  Fotos: ['Id', 'Fecha', 'Nombre', 'Archivo', 'Visible']
};

// Ejecuta esta función una vez desde el editor para crear las hojas y dar permisos.
function preparar() { Object.keys(HOJAS).forEach(hoja_); Logger.log('Carpeta de fotos: ' + carpeta_().getUrl()); }

// Carpeta de Drive para las fotos de los invitados (se crea la primera vez).
function carpeta_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('CARPETA_FOTOS');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  const f = DriveApp.createFolder('Fotos de invitados - ' + SpreadsheetApp.getActive().getName());
  props.setProperty('CARPETA_FOTOS', f.getId());
  return f;
}
function estado_(v) { v = String(v).trim().toLowerCase(); return v === 'sí' || v === 'si' ? 'si' : v === 'no' ? 'no' : 'pendiente'; }
function foto_(x) { return {id: String(x.Id), nombre: x.Nombre, archivo: String(x.Archivo), t: ms_(x.Fecha), visible: estado_(x.Visible)}; }
function buscaFoto_(id) { const f = filas_('Fotos').find(x => String(x.Id) === String(id)); if (!f) throw new Error('foto'); return f; }
// Guarda el archivo en Drive (fuera del candado, porque tarda); la fila se agrega después.
function guardarFoto_(b) {
  const id = id_(b.id), data = String(b.data || '');
  if (data.length > 4000000) throw new Error('grande');
  if (filas_('Fotos').length >= MAX_FOTOS) throw new Error('lleno');
  const bytes = Utilities.base64Decode(data);
  if (bytes.length < 3 || bytes[0] !== -1 || bytes[1] !== -40) throw new Error('formato');  // debe ser JPEG
  const nombre = txt_(b.nombre, 60).replace(/^'/, '') || 'Invitado';
  const archivo = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH.mm.ss') + ' - ' + nombre.replace(/[\\/:*?"<>|]/g, '') + '.jpg';
  const file = carpeta_().createFile(Utilities.newBlob(bytes, 'image/jpeg', archivo));
  return [id, new Date(), txt_(b.nombre, 60) || 'Invitado', file.getId(), 'Pendiente'];
}

function hoja_(nombre) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(nombre);
  if (!sh) { sh = ss.insertSheet(nombre); sh.appendRow(HOJAS[nombre]); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HOJAS[nombre].length).setFontWeight('bold'); }
  return sh;
}
function filas_(nombre) {
  const v = hoja_(nombre).getDataRange().getValues();
  const cab = v.shift();
  return v.map((r, i) => { const o = {_fila: i + 2}; cab.forEach((k, j) => o[k] = r[j]); return o; }).filter(o => o.Id !== '');
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function txt_(s, n) { s = String(s == null ? '' : s).trim().slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function ms_(d) { return d instanceof Date ? d.getTime() : (Number(d) || 0); }
function id_(s) { s = String(s || ''); if (!/^[a-z0-9-]{1,60}$/.test(s)) throw new Error('id'); return s; }
function clave_(k) { if (String(k) !== CLAVE_PANEL) throw new Error('clave'); }
function visible_(v) { return !(v === false || /^(no|false|falso)$/i.test(String(v))); }
function upsert_(nombre, id, fila) {
  const f = filas_(nombre).find(x => String(x.Id) === id);
  const sh = hoja_(nombre);
  if (f) sh.getRange(f._fila, 1, 1, fila.length).setValues([fila]); else sh.appendRow(fila);
}
function borrar_(nombre, id) {
  const f = filas_(nombre).find(x => String(x.Id) === String(id));
  if (f) hoja_(nombre).deleteRow(f._fila);
}
function rsvp_(r) { return {id: String(r.Id), pase: r.Pase, nombre: r.Nombre, asiste: r.Asiste === 'No' ? 'no' : 'si', personas: Number(r.Personas) || 0, mensaje: r.Mensaje, boleto: Number(r.Boleto) || null, t: ms_(r.Fecha)}; }
function pase_(p) { return {id: String(p.Id), nombre: p.Nombre, lugares: Number(p.Lugares) || 1, boleto: Number(p.Boleto) || null, t: ms_(p.Creado)}; }
function llegada_(x) { return {id: String(x.Id), nombre: x.Nombre, personas: Number(x.Personas) || 0, boleto: Number(x.Boleto) || null, t: ms_(x.Hora)}; }
function ganador_(x) { return {id: String(x.Id), boleto: Number(x.Boleto) || 0, nombre: x.Nombre, premio: x.Regalo, t: ms_(x.Hora)}; }
function siguienteBoleto_() {
  const nums = filas_('Pases').concat(filas_('Confirmaciones')).map(x => Number(x.Boleto) || 0);
  return Math.max(0, ...nums) + 1;
}
function firma_(f) { return {id: String(f.Id), nombre: f.Nombre, mensaje: f.Mensaje, t: ms_(f.Fecha), visible: visible_(f.Visible)}; }

function doGet(e) {
  try {
    const p = e.parameter;
    if (p.action === 'firmas') {
      return json_({ok: true, firmas: filas_('Firmas').filter(f => visible_(f.Visible)).map(firma_).reverse().slice(0, 100)});
    }
    if (p.action === 'pase') {
      const id = id_(p.id);
      const pa = filas_('Pases').find(x => String(x.Id) === id);
      const r = filas_('Confirmaciones').find(x => String(x.Id) === id);
      return json_({ok: true, pase: pa ? pase_(pa) : null, rsvp: r ? rsvp_(r) : null});
    }
    if (p.action === 'panel') {
      clave_(p.key);
      let carpeta = ''; try { carpeta = carpeta_().getUrl(); } catch (e) {}
      return json_({ok: true, rsvps: filas_('Confirmaciones').map(rsvp_), firmas: filas_('Firmas').map(firma_), pases: filas_('Pases').map(pase_), llegadas: filas_('Llegadas').map(llegada_), ganadores: filas_('Ganadores').map(ganador_),
        fotos: filas_('Fotos').map(foto_), carpeta: carpeta});
    }
    if (p.action === 'fotos') {
      return json_({ok: true, fotos: filas_('Fotos').map(foto_).filter(f => f.visible === 'si').map(f => ({id: f.id, nombre: f.nombre, archivo: f.archivo, t: f.t})).reverse().slice(0, 300)});
    }
    if (p.action === 'fotoData') {
      clave_(p.key);
      const file = DriveApp.getFileById(String(buscaFoto_(p.id).Archivo));
      let blob = null; try { blob = file.getThumbnail(); } catch (e) {}
      if (!blob) blob = file.getBlob();
      return json_({ok: true, data: 'data:' + (blob.getContentType() || 'image/jpeg') + ';base64,' + Utilities.base64Encode(blob.getBytes())});
    }
    throw new Error('accion');
  } catch (err) { return json_({ok: false, error: String(err.message || err)}); }
}

function doPost(e) {
  let b, filaFoto = null;
  try {
    b = JSON.parse(e.postData.contents);
    if (b.action === 'foto') filaFoto = guardarFoto_(b);
  } catch (err) { return json_({ok: false, error: String(err.message || err)}); }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (b.action === 'foto') {
      hoja_('Fotos').appendRow(filaFoto);
    } else if (b.action === 'fotoVisible') {
      clave_(b.key);
      const f = buscaFoto_(b.id), si = b.visible === 'si';
      const file = DriveApp.getFileById(String(f.Archivo));
      if (si) file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      else file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
      hoja_('Fotos').getRange(f._fila, 5).setValue(si ? 'Sí' : 'No');
    } else if (b.action === 'borrarFoto') {
      clave_(b.key);
      const f = buscaFoto_(b.id);
      try { DriveApp.getFileById(String(f.Archivo)).setTrashed(true); } catch (e2) {}
      hoja_('Fotos').deleteRow(f._fila);
    } else if (b.action === 'rsvp') {
      const id = id_(b.id);
      const pa = filas_('Pases').find(x => String(x.Id) === id);
      let personas = Math.max(0, Math.round(Number(b.personas) || 0));
      if (pa) personas = Math.min(personas, Number(pa.Lugares) || 1);
      else if (id.indexOf('g-') === 0) personas = Math.min(personas, MAX_SIN_PASE);
      else throw new Error('pase');
      const no = b.asiste === 'no';
      const prev = filas_('Confirmaciones').find(x => String(x.Id) === id);
      const boleto = pa ? (Number(pa.Boleto) || '') : (prev && Number(prev.Boleto)) || siguienteBoleto_();
      upsert_('Confirmaciones', id, [id, new Date(), pa ? pa.Nombre : '', txt_(b.nombre, 80), no ? 'No' : 'Sí', no ? 0 : personas, txt_(b.mensaje, 140), boleto]);
      return json_({ok: true, boleto: boleto || null});
    } else if (b.action === 'firma') {
      const nombre = txt_(b.nombre, 60), mensaje = txt_(b.mensaje, 280);
      if (!nombre || !mensaje) throw new Error('vacio');
      hoja_('Firmas').appendRow([id_(b.id), new Date(), nombre, mensaje, 'Sí']);
    } else if (b.action === 'pase') {
      clave_(b.key);
      const id = id_(b.id);
      const prev = filas_('Pases').find(x => String(x.Id) === id);
      const boleto = (prev && Number(prev.Boleto)) || siguienteBoleto_();
      upsert_('Pases', id, [id, txt_(b.nombre, 60), Math.max(1, Math.min(30, Math.round(Number(b.lugares) || 1))), new Date(), boleto]);
    } else if (b.action === 'borrarFirma') {
      clave_(b.key); borrar_('Firmas', b.id);
    } else if (b.action === 'borrarPase') {
      clave_(b.key); borrar_('Pases', b.id);
    } else if (b.action === 'llegada') {
      clave_(b.key);
      const id = id_(b.id);
      upsert_('Llegadas', id, [id, new Date(), txt_(b.nombre, 80), Math.max(0, Math.round(Number(b.personas) || 0)), Number(b.boleto) || '']);
    } else if (b.action === 'ganador') {
      clave_(b.key);
      const id = id_(b.id);
      upsert_('Ganadores', id, [id, new Date(), Number(b.boleto) || 0, txt_(b.nombre, 80), txt_(b.premio, 80)]);
    } else if (b.action === 'borrarGanador') {
      clave_(b.key); borrar_('Ganadores', b.id);
    } else if (b.action === 'borrarLlegada') {
      clave_(b.key); borrar_('Llegadas', b.id);
    } else throw new Error('accion');
    return json_({ok: true});
  } catch (err) {
    return json_({ok: false, error: String(err.message || err)});
  } finally { lock.releaseLock(); }
}
