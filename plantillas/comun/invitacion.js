/* Invitaciones web · Salón de Eventos San Andrés
   Este archivo es igual para todas las invitaciones. Lo que cambia en cada una está en su config.js. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const RAIZ = (document.currentScript && document.currentScript.src || '').replace(/comun\/invitacion\.js.*$/, '');  // .../plantillas/

// ---------- valores por omisión: el salón ----------
const SALON = {
  nombre: 'Salón de Eventos San Andrés',
  direccion: 'Calle 20 de Noviembre #101, Col. Emiliano Zapata',
  ciudad: 'Puente de Ixtla, Morelos',
  mapa: 'Calle 20 de Noviembre 101, Col. Emiliano Zapata, Puente de Ixtla, Morelos',
  foto: RAIZ + 'comun/salon/fachada-2.jpg',
  pie: 'Busca nuestra fachada azul con el portón blanco.'
};
const C = window.CONFIG;
const E = Object.assign({}, C.EVENTO);
C.WHATSAPP = C.WHATSAPP || '527331518168';
if (C.MAX_SIN_PASE == null) C.MAX_SIN_PASE = 10;
if (C.LIBRO == null) C.LIBRO = true;
if (C.MUSICA === undefined) C.MUSICA = RAIZ + C.TEMA + '/musica.mp3';
const LUGARES = (C.LUGARES && C.LUGARES.length ? C.LUGARES : [{}]).map(l => l.salon === false ? l : Object.assign({titulo: 'Recepción', nombre: SALON.nombre, direccion: SALON.direccion, ciudad: SALON.ciudad, mapa: SALON.mapa, foto: SALON.foto, pie: SALON.pie}, l));
const GALERIA = C.GALERIA || {};
if (!GALERIA.fotos) GALERIA.fotos = [
  ['salon-1.jpg', 'Salón con mesas listas y el letrero de San Andrés'], ['salon-2.jpg', 'Vista desde la entrada hacia el salón'],
  ['salon-3.jpg', 'Mesas con mantel rojo y sillas con el monograma SA'], ['salon-4.jpg', 'Pista y mesas al fondo del salón'],
  ['salon-5.jpg', 'Mesas decoradas junto a las columnas azules'], ['salon-6.jpg', 'Área de pista frente al escenario'],
  ['salon-7.jpg', 'Mesas montadas para un evento']
].map(([f, a]) => ({src: RAIZ + 'comun/salon/' + f, alt: a}));
const MONO = RAIZ + 'comun/salon/monograma.png';

// ---------- fecha ----------
const FECHA = new Date(E.FECHA), FIN = new Date(E.FIN || (FECHA.getTime() + 6 * 3600e3));
const TZ = 'America/Mexico_City';
const parte = (o) => new Intl.DateTimeFormat('es-MX', Object.assign({timeZone: TZ}, o)).format(FECHA);
const F = {
  dia: parte({weekday: 'long'}), num: parte({day: 'numeric'}), mes: parte({month: 'long'}), anio: parte({year: 'numeric'}),
  hora: parte({hour: 'numeric', minute: '2-digit'}).replace(/\s*a\.?\s*m\.?/i, ' a.m.').replace(/\s*p\.?\s*m\.?/i, ' p.m.')
};
F.largo = F.dia + ' ' + F.num + ' de ' + F.mes + ' a las ' + F.hora;
const QUE = E.MENSAJE || E.GRANDE;  // "la boda de Ana y Luis"
window.INV = {F, QUE, MONO, LUGARES, $, esc, C, E};

// ---------- adornos de cada diseño ----------
const ADORNOS = {
  boda: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="15" cy="22" r="9"/><circle cx="25" cy="22" r="9"/><path d="M20 4l3 4-3 3-3-3z" fill="currentColor"/></svg>',
  xv: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M6 30l-3-17 9 8 8-14 8 14 9-8-3 17z"/><rect x="6" y="32" width="28" height="3" rx="1"/></svg>',
  findeano: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M20 2l4.7 11.6L37 14.5l-9.5 8 3 12.3L20 28l-10.5 6.8 3-12.3-9.5-8 12.3-.9z"/></svg>',
  graduacion: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M20 8L1 16l19 8 15-6.3V28h2V16.9L39 16z"/><path d="M9 21.5V29c0 2.5 5 5 11 5s11-2.5 11-5v-7.5l-11 4.6z"/></svg>',
  bendicion: '<svg viewBox="0 0 20 30"><path d="M8 0h4v8h8v4h-8v18h-4V12H0V8h8z" fill="currentColor"/></svg>'
};
const orn = '<div class="orn"><i></i>' + (ADORNOS[C.TEMA] || '') + '<i></i></div>';
const ico = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
};
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const br = s => esc(s).replace(/\n/g, '<br>');

// ---------- secciones ----------
let alt = false;
const sec = (id, titulo, cuerpo, extra) => { alt = !alt; return '<section id="' + id + '"' + (alt ? ' class="alt"' : '') + (extra || '') + '><div class="wrap reveal">' +
  (titulo ? '<h2 class="script gold">' + esc(titulo) + '</h2>' : '') + cuerpo + '</div></section>'; };
const h = [];
if (C.DEMO) h.push('<div class="demo">EJEMPLO DE INVITACIÓN · <a href="https://wa.me/' + esc(C.WHATSAPP) + '?text=' + encodeURIComponent('Hola, vi el ejemplo de invitación web (' + (E.TIPO || '') + ') del Salón San Andrés y quiero una para mi evento.') + '" target="_blank" rel="noopener">PIDE LA TUYA</a></div>');
h.push('<div id="cover" role="dialog" aria-label="Invitación"><div class="seal">' +
  '<div class="ini gold' + (String(E.INICIALES || '').length > 3 ? ' long' : '') + '"><span>' + esc(E.INICIALES || '') + '</span></div>' +
  '<div class="tipo">' + esc(E.TIPO || '') + '</div>' +
  '<h1 class="gold">' + esc(E.GRANDE) + '</h1>' +
  '<p id="coverMsg">Tienes una invitación especial</p>' +
  '<button id="openBtn" type="button">ABRIR INVITACIÓN</button>' +
  '<div class="marca"><img src="' + MONO + '" alt="">SALÓN SAN ANDRÉS</div></div></div>');
h.push('<main id="inicio">');
h.push('<header class="hero" style="--hero:url(\'' + esc(E.PORTADA || RAIZ + 'comun/salon/portada.jpg') + '\')"><div class="bg"></div><div class="frame"></div>' +
  (E.ARRIBA ? '<p class="arriba">' + br(E.ARRIBA) + '</p>' : '') +
  '<div class="grande script gold">' + esc(E.GRANDE) + '</div>' +
  (E.ABAJO ? '<div class="abajo">' + esc(E.ABAJO) + '</div>' : '') + orn +
  (E.FRASE ? '<p class="frase">' + br(E.FRASE) + '</p>' : '') +
  '<div class="scrollhint">DESLIZA ▾</div></header>');
h.push(sec('cuando', E.TITULO_FECHA || 'Te esperamos',
  '<div class="date"><div class="side">' + esc(F.dia) + '</div><div class="day gold">' + esc(F.num) + '</div><div class="side">' + esc(F.hora) + '</div></div>' +
  '<div class="month">' + esc(F.mes) + ' · ' + esc(F.anio) + '</div>' +
  '<div class="count" aria-live="polite"><div><b id="cd-d">0</b><span>DÍAS</span></div><div><b id="cd-h">0</b><span>HORAS</span></div><div><b id="cd-m">0</b><span>MIN</span></div><div><b id="cd-s">0</b><span>SEG</span></div></div>' +
  '<p id="countMsg">para celebrar juntos</p>' +
  '<div class="btns"><a class="btn" id="calBtn" target="_blank" rel="noopener">' + ico.cal + 'AGREGAR AL CALENDARIO</a></div>'));
if (C.FAMILIA && C.FAMILIA.length) h.push(sec('familia', C.FAMILIA_TITULO || 'Con la bendición de',
  '<div class="fam">' + C.FAMILIA.map(g => '<div><h3>' + esc(g.titulo) + '</h3><p>' + g.nombres.map(esc).join('<br>') + '</p></div>').join('') + '</div>'));
if (C.PROGRAMA && C.PROGRAMA.length) h.push(sec('programa', C.PROGRAMA_TITULO || 'Programa',
  '<ol class="prog">' + C.PROGRAMA.map(p => '<li><b>' + esc(p.hora) + '</b><span>' + esc(p.texto) + '</span>' + (p.nota ? '<small>' + esc(p.nota) + '</small>' : '') + '</li>').join('') + '</ol>'));
h.push(sec('donde', 'Cómo llegar', LUGARES.map((l, i) => '<div class="lugar">' +
  (l.titulo ? '<h3>' + esc(l.titulo) + '</h3>' : '') + '<p class="nom">' + esc(l.nombre) + '</p>' + (l.hora ? '<p class="hora">' + esc(l.hora) + '</p>' : '') +
  '<p class="street">' + esc(l.direccion) + '</p><p class="city">' + esc(l.ciudad || '') + '</p>' +
  (l.foto ? '<figure class="facade"><img src="' + esc(l.foto) + '" alt="' + esc(l.nombre) + '" loading="lazy">' + (l.pie ? '<figcaption>' + esc(l.pie) + '</figcaption>' : '') + '</figure>' : '') +
  (i === LUGARES.length - 1 ? '<div class="info" id="infoLlegar"></div>' : '') +
  '<div class="btns"><a class="btn solid" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l.mapa || l.direccion + ', ' + (l.ciudad || '')) + '">' + ico.pin + 'ABRIR EN GOOGLE MAPS</a>' +
  '<div class="two"><a class="btn" target="_blank" rel="noopener" href="https://waze.com/ul?q=' + encodeURIComponent(l.mapa || l.direccion + ', ' + (l.ciudad || '')) + '&navigate=yes">WAZE</a>' +
  '<button class="btn" type="button" data-addr="' + esc(l.mapa || l.direccion + ', ' + (l.ciudad || '')) + '">COPIAR DIRECCIÓN</button></div></div></div>').join('') +
  '<p class="status" id="addrStatus" role="status"></p>'));
if (C.VESTIMENTA || C.REGALOS) {
  let b = '';
  if (C.VESTIMENTA) b += '<div class="box"><h3>' + esc(C.VESTIMENTA.titulo || 'Código de vestimenta') + '</h3><p class="big">' + esc(C.VESTIMENTA.texto) + '</p>' +
    (C.VESTIMENTA.colores ? '<div class="colores">' + C.VESTIMENTA.colores.map(c => '<i style="background:' + esc(c) + '"></i>').join('') + '</div>' : '') +
    (C.VESTIMENTA.nota ? '<p class="sm">' + esc(C.VESTIMENTA.nota) + '</p>' : '') + '</div>';
  if (C.REGALOS) b += '<div class="box"><h3>' + esc(C.REGALOS.titulo || 'Mesa de regalos') + '</h3>' + (C.REGALOS.texto ? '<p>' + br(C.REGALOS.texto) + '</p>' : '') +
    (C.REGALOS.opciones ? '<div class="regalos">' + C.REGALOS.opciones.map(o => '<div><b>' + esc(o.nombre) + '</b><span>' + esc(o.detalle) + '</span></div>').join('') + '</div>' : '') + '</div>';
  h.push(sec('detalles', C.DETALLES_TITULO || 'Detalles', b));
}
if (GALERIA.fotos.length) h.push(sec('galeria', GALERIA.titulo || 'Nuestro salón',
  '<p class="lead">' + esc(GALERIA.texto || 'Un espacio nuevo para tus bodas, XV años y celebraciones.') + '</p>' +
  '<div class="gal"><div class="track" id="track" tabindex="0" aria-label="Galería de fotos"></div><div class="navg"><button type="button" id="prev" aria-label="Foto anterior">‹</button><div class="dots" id="dots"></div><button type="button" id="next" aria-label="Foto siguiente">›</button></div></div>'));
h.push('  <section id="confirmar">\n    <div class="wrap reveal">\n      <h2 class="script gold">Confirma</h2>\n      <div id="paseBox" class="pase" hidden>\n        <span class="cin">PASE PARA</span>\n        <strong id="paseNom"></strong>\n        <span id="paseLug"></span>\n      </div>\n      <p class="lead" id="rsvpLead">' + esc(C.CONFIRMAR_TEXTO || 'Nos ayudas mucho si nos avisas si vienes.') + '</p>\n      <form id="rsvp" novalidate>\n        <div><label for="nom">TU NOMBRE</label><input id="nom" autocomplete="name" maxlength="80" placeholder="Nombre y apellido"></div>\n        <div><label id="asLbl">¿ASISTIRÁS?</label>\n          <div class="choice" role="group" aria-labelledby="asLbl">\n            <button type="button" data-v="si" aria-pressed="true">Sí, ahí estaré</button>\n            <button type="button" data-v="no" aria-pressed="false">No podré ir</button>\n          </div></div>\n        <div id="qtyBox"><label id="qLbl">NÚMERO DE PERSONAS</label>\n          <div class="qty" role="group" aria-labelledby="qLbl">\n            <button type="button" id="minus" aria-label="Menos">−</button>\n            <output id="qty">1</output>\n            <button type="button" id="plus" aria-label="Más">+</button>\n          </div>\n          <p class="hint" id="qtyHint"></p></div>\n        <div><label for="rmsg">MENSAJE (OPCIONAL)</label><input id="rmsg" maxlength="140" placeholder="Ej. llegamos un poco tarde"></div>\n        <button class="btn solid" id="sendRsvp" type="submit">ENVIAR CONFIRMACIÓN</button>\n        <p class="status" id="rsvpStatus" role="status"></p>\n        <div class="ticket" id="ticket" hidden>\n          <p class="cin tk-h">TU PASE DE ENTRADA</p>\n          <img id="tkQr" alt="Código QR de tu pase">\n          <strong id="tkNom"></strong>\n          <span id="tkPer"></span>\n          <div class="tk-bol" id="tkBol" hidden><span class="cin">BOLETO PARA LA RIFA</span><b id="tkNum"></b></div>\n          <p class="tk-n">Muéstralo al llegar. Tómale captura de pantalla para tenerlo a la mano.</p>\n        </div>\n        <a class="btn" id="waBtn" target="_blank" rel="noopener">\n          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>O AVISA POR WHATSAPP</a>\n      </form>\n    </div>\n  </section>\n\n  <section id="firmas"' + (C.LIBRO ? '' : ' hidden') + '>\n    <div class="wrap reveal">\n      <h2 class="script gold">Buenos deseos</h2>\n      <p class="lead">' + esc(C.LIBRO_TEXTO || 'Déjanos unas palabras para este día tan especial.') + '</p>\n      <form id="firmaForm" novalidate>\n        <div><label for="fNom">TU NOMBRE</label><input id="fNom" maxlength="60" placeholder="Nombre"></div>\n        <div><label for="fMsg">TU MENSAJE</label><textarea id="fMsg" maxlength="280" rows="3" placeholder="Escribe aquí tus buenos deseos…"></textarea></div>\n        <button class="btn solid" type="submit" id="fSend">FIRMAR</button>\n        <p class="status" id="fStatus" role="status"></p>\n      </form>\n      <div class="book" id="book" aria-live="polite"></div>\n    </div>\n  </section>\n\n  <section id="fotos" hidden>\n    <div class="wrap reveal">\n      <h2 class="script gold">Fotos de los invitados</h2>\n      <p class="lead">¿Tomaste fotos? Compártelas con nosotros.</p>\n      <div class="fup">\n        <div><label for="fotoNom">TU NOMBRE</label><input id="fotoNom" maxlength="60" placeholder="Nombre"></div>\n        <button class="btn solid" type="button" id="fotoBtn">SUBE TUS FOTOS</button>\n        <input id="fotoFile" type="file" accept="image/*" multiple hidden>\n        <p class="status" id="fotoStatus" role="status"></p>\n      </div>\n      <div class="fgrid" id="fgrid"></div>\n    </div>\n  </section>\n\n');
h.push('<footer><p class="t script gold">' + esc(C.GRACIAS || '¡Gracias por acompañarnos!') + '</p>' +
  '<div class="marca"><img src="' + MONO + '" alt="Monograma del Salón San Andrés">SALÓN DE EVENTOS SAN ANDRÉS<br>PUENTE DE IXTLA, MORELOS</div>' +
  '<p class="promo">¿Te gustó esta invitación? Al rentar el salón para tu evento te hacemos una así, con tus fotos, tu música y tu fecha, por un costo adicional. <a id="promoWa" target="_blank" rel="noopener">Pregúntanos por WhatsApp</a>.</p>' +
  '<p class="modo" id="modo"></p><a class="host" href="#panel">Acceso para anfitriones</a></footer></main>');
h.push('<div id="panel" hidden>\n  <div class="pwrap">\n    <div class="phead">\n      <img data-mono src="' + MONO + '" alt="">\n      <div><h2 class="cin gold">Panel del anfitrión</h2><p>' + esc(E.TIPO + ' · ' + E.GRANDE) + '<br>' + esc(F.largo) + '</p></div>\n      <a class="btn small" href="#inicio">Ver invitación</a>\n    </div>\n    <form id="login" class="card">\n      <label for="clave">CLAVE DEL PANEL</label>\n      <input id="clave" type="password" autocomplete="current-password">\n      <button class="btn solid" type="submit">ENTRAR</button>\n      <p class="status" id="loginStatus" role="status"></p>\n    </form>\n    <div id="dash" hidden>\n      <div class="card scan">\n        <h3 class="cin" style="margin:0">Registrar llegadas</h3>\n        <div class="ptools" style="margin:0">\n          <button class="btn solid small" type="button" id="scanBtn">ESCANEAR QR CON LA CÁMARA</button>\n          <label class="btn small" for="scanFile">TOMAR FOTO DEL QR</label>\n          <input id="scanFile" type="file" accept="image/*" capture="environment" hidden>\n        </div>\n        <div id="camBox" hidden><video id="cam" playsinline muted></video><button class="btn small" type="button" id="camStop">CERRAR CÁMARA</button></div>\n        <div id="scanRes" class="scanres" role="status" hidden></div>\n      </div>\n      <div class="stats" id="stats"></div>\n      <div class="ptools">\n        <button class="btn small" type="button" id="refresh">ACTUALIZAR</button>\n        <button class="btn small" type="button" id="csvR">DESCARGAR CONFIRMACIONES (EXCEL)</button>\n        <button class="btn small" type="button" id="csvF">DESCARGAR MENSAJES</button>\n      </div>\n      <p class="status" id="dlStatus" role="status"></p>\n\n      <h3 class="cin">Confirmaciones</h3>\n      <div class="scroll"><table class="stack"><thead><tr><th>Nombre</th><th>Pase</th><th>Asiste</th><th>Personas</th><th>Mensaje</th><th>Fecha</th><th>Llegada</th></tr></thead><tbody id="tR"></tbody></table></div>\n\n      <h3 class="cin">Pases con nombre</h3>\n      <form id="newPase" class="card row">\n        <div><label for="pNom">FAMILIA O INVITADO</label><input id="pNom" maxlength="60" placeholder="Familia Pérez"></div>\n        <div class="w"><label for="pLug">LUGARES</label><input id="pLug" type="number" min="1" max="30" value="2" inputmode="numeric"></div>\n        <button class="btn solid" type="submit">CREAR PASE</button>\n      </form>\n      <p class="status" id="pStatus" role="status"></p>\n      <div id="pases" class="plist"></div>\n\n      <div id="rifaBox" hidden>\n        <h3 class="cin">Rifa</h3>\n        <div class="card rifa">\n          <p class="note" style="text-align:left">Sale un boleto al azar entre los que ya llegaron. Un boleto que ya ganó no vuelve a salir.</p>\n          <label for="premios">REGALOS (UNO POR RENGLÓN, EN ORDEN)</label>\n          <textarea id="premios" rows="3" placeholder="Pantalla de 32&quot;&#10;Despensa&#10;Vale de gasolina"></textarea>\n          <label class="chk"><input type="checkbox" id="incAll"> Incluir también a quienes no han llegado</label>\n          <div class="ptools" style="margin:0">\n            <button class="btn solid" type="button" id="sortear">SORTEAR</button>\n            <button class="btn small" type="button" id="csvG">DESCARGAR GANADORES</button>\n          </div>\n          <p class="status" id="rifaStatus" role="status"></p>\n        </div>\n        <div id="ganadores" class="plist"></div>\n      </div>\n\n      <div id="fotosBox" hidden>\n        <h3 class="cin">Fotos de los invitados</h3>\n        <p class="note" style="text-align:left">Las fotos nuevas quedan ocultas hasta que tocas MOSTRAR. Para descargarlas todas, abre la carpeta en Google Drive y elige Descargar.</p>\n        <div class="ptools"><a class="btn small" id="driveLink" target="_blank" rel="noopener">ABRIR CARPETA EN GOOGLE DRIVE</a></div>\n        <p class="status" id="fpStatus" role="status"></p>\n        <div id="pFotos" class="pfotos"></div>\n      </div>\n\n      <h3 class="cin">Libro de buenos deseos</h3>\n      <div id="pFirmas" class="plist"></div>\n    </div>\n  </div>\n</div>\n\n<div id="stage" hidden>\n  <img data-mono src="' + MONO + '" alt="">\n  <p class="cin st-h" id="stPremio">RIFA</p>\n  <div class="st-num" id="stNum">000</div>\n  <p class="st-nom" id="stNom"></p>\n  <div class="st-btns">\n    <button class="btn solid" type="button" id="stAgain">SORTEAR OTRO</button>\n    <button class="btn" type="button" id="stClose">CERRAR</button>\n  </div>\n</div>\n\n<div id="fotoView" role="dialog" aria-label="Foto" hidden>\n  <img id="fvImg" alt="">\n  <p id="fvCap"></p>\n  <button class="btn small" type="button" id="fvClose">CERRAR</button>\n</div>\n\n<audio id="bgm" loop preload="none"></audio>\n<button id="music" type="button" aria-pressed="false" aria-label="Activar música">\n  <svg id="icoOff" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V6l10-2v11.5A2.5 2.5 0 1 1 17 13V7.4l-6 1.2v9.9A2.5 2.5 0 1 1 9 18z" opacity=".55"/><path d="M3 3l18 18" stroke="currentColor" stroke-width="1.8"/></svg>\n  <svg id="icoOn" viewBox="0 0 24 24" fill="currentColor" style="display:none"><path d="M9 18V6l10-2v11.5A2.5 2.5 0 1 1 17 13V7.4l-6 1.2v9.9A2.5 2.5 0 1 1 9 18z"/></svg>\n</button>\n\n');
document.body.insertAdjacentHTML('afterbegin', h.join(''));
document.querySelectorAll('main > section').forEach((s, i) => s.classList.toggle('alt', i % 2 === 1));

// ---------- comportamiento ----------
const CONFIG = C;
const PHONE = C.WHATSAPP;
// sobre
$('openBtn').addEventListener('click', () => { $('cover').classList.add('open'); });

// enlaces
const utc = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const LUG = LUGARES[LUGARES.length - 1];
$('calBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + encodeURIComponent(E.TIPO + ' · ' + E.GRANDE)
  + '&dates=' + utc(FECHA) + '/' + utc(FIN)
  + '&location=' + encodeURIComponent(LUG.nombre + ', ' + (LUG.mapa || LUG.direccion))
  + '&details=' + encodeURIComponent('Invitación: ' + (C.URL_PUBLICA || location.href.split('#')[0]));
$('promoWa').href = 'https://wa.me/' + C.WHATSAPP + '?text=' + encodeURIComponent('Hola, vi una invitación web del Salón San Andrés y me interesa una para mi evento.');

// cuenta regresiva
const pad = n => String(n).padStart(2, '0');
function tick() {
  const now = new Date(), ms = FECHA - now;
  if (ms <= 0) {
    ['d','h','m','s'].forEach(k => $('cd-' + k).textContent = '00');
    $('countMsg').textContent = now < FIN ? '¡Es hoy! Te estamos esperando.' : '¡Gracias por acompañarnos en este día!';
    return;
  }
  const s = Math.floor(ms / 1000);
  $('cd-d').textContent = Math.floor(s / 86400);
  $('cd-h').textContent = pad(Math.floor(s % 86400 / 3600));
  $('cd-m').textContent = pad(Math.floor(s % 3600 / 60));
  $('cd-s').textContent = pad(s % 60);
}
tick(); setInterval(tick, 1000);

// galería
const PHOTOS = GALERIA.fotos, track = $('track');
if (track) {
track.innerHTML = PHOTOS.map((p, i) => '<figure><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '"' + (i ? ' loading="lazy"' : '') + '></figure>').join('');
$('dots').innerHTML = PHOTOS.map(() => '<i></i>').join('');
const figs = [...track.children], dots = [...$('dots').children];
let cur = 0;
const go = i => { cur = (i + figs.length) % figs.length; figs[cur].scrollIntoView({behavior: 'smooth', block: 'nearest', inline: 'center'}); };
$('prev').addEventListener('click', () => go(cur - 1));
$('next').addEventListener('click', () => go(cur + 1));
track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
const galObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cur = figs.indexOf(e.target); dots.forEach((d, j) => d.classList.toggle('on', j === cur)); } }), {root: track, threshold: .6});
figs.forEach(f => galObs.observe(f));
dots[0].classList.add('on');
}

// aparición
const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));


// copiar dirección
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-addr]'); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.addr); say('addrStatus', 'Dirección copiada.'); }
  catch (err) { say('addrStatus', b.dataset.addr); }
});

// ---------- utilidades ----------
const esc0 = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmtDate = t => t ? new Date(t).toLocaleString('es-MX', {day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit'}) : '';
const rid = () => Math.random().toString(36).slice(2, 8);
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'invitado';
const say = (id, msg, err) => { const el = $(id); el.textContent = msg; el.classList.toggle('err', !!err); };
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const rows = s => s.docs.map(d => Object.assign({id: d.id}, d.data()));
const num3 = n => String(n).padStart(3, '0');
const maxBoleto = d => Math.max(0, ...d.pases.map(p => Number(p.boleto) || 0), ...d.rsvps.map(r => Number(r.boleto) || 0));

// ---------- dónde se guardan los datos ----------
// 1) Google Sheets (si hay SHEETS_URL), 2) base de datos de la página en Claude, 3) solo este navegador (prueba)
const sheets = {
  name: 'sheets',
  async get(params) {
    const r = await fetch(CONFIG.SHEETS_URL + '?' + new URLSearchParams(params));
    const j = await r.json(); if (!j.ok) throw new Error(j.error || 'error'); return j;
  },
  async post(body) {
    const r = await fetch(CONFIG.SHEETS_URL, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(body)});
    const j = await r.json(); if (!j.ok) throw new Error(j.error || 'error'); return j;
  },
  async pase(id) { const j = await this.get({action: 'pase', id}); return {pase: j.pase, rsvp: j.rsvp}; },
  saveRsvp(r) { return this.post(Object.assign({action: 'rsvp'}, r)); },
  ganador(key, g) { return this.post(Object.assign({action: 'ganador', key}, g)); },
  delGanador(key, id) { return this.post({action: 'borrarGanador', key, id}); },
  async firmas() { return (await this.get({action: 'firmas'})).firmas; },
  addFirma(f) { return this.post(Object.assign({action: 'firma'}, f)); },
  panel(key) { return this.get({action: 'panel', key}); },
  addPase(key, p) { return this.post(Object.assign({action: 'pase', key}, p)); },
  delFirma(key, id) { return this.post({action: 'borrarFirma', key, id}); },
  delPase(key, id) { return this.post({action: 'borrarPase', key, id}); },
  llegada(key, x) { return this.post(Object.assign({action: 'llegada', key}, x)); },
  delLlegada(key, id) { return this.post({action: 'borrarLlegada', key, id}); },
  async fotos() { return (await this.get({action: 'fotos'})).fotos; },
  addFoto(f) { return this.post(Object.assign({action: 'foto'}, f)); },
  async fotoData(key, id) { return (await this.get({action: 'fotoData', key, id})).data; },
  fotoVisible(key, id, visible) { return this.post({action: 'fotoVisible', key, id, visible}); },
  delFoto(key, id) { return this.post({action: 'borrarFoto', key, id}); }
};
const dbStore = db => ({
  name: 'claude',
  async pase(id) {
    const [p, r] = await Promise.all([db.doc('pases/' + id).get(), db.doc('rsvp/' + id).get()]);
    return {pase: p.exists ? Object.assign({id}, p.data()) : null, rsvp: r.exists ? r.data() : null};
  },
  saveRsvp(r) { return db.doc('rsvp/' + r.id).set(r); },
  async firmas() { return rows(await db.collection('firmas').orderBy('t', 'desc').limit(100).get()); },
  addFirma(f) { return db.doc('firmas/' + f.id).set(f); },
  async panel() {
    const [r, f, p, g, w] = await Promise.all(['rsvp', 'firmas', 'pases', 'llegadas', 'ganadores'].map(c => db.collection(c).limit(1000).get()));
    return {rsvps: rows(r), firmas: rows(f), pases: rows(p), llegadas: rows(g), ganadores: rows(w)};
  },
  async nextBoleto() {
    const [r, p] = await Promise.all(['rsvp', 'pases'].map(c => db.collection(c).limit(1000).get()));
    return maxBoleto({rsvps: rows(r), pases: rows(p)}) + 1;
  },
  addPase(k, p) { return db.doc('pases/' + p.id).set({nombre: p.nombre, lugares: p.lugares, boleto: p.boleto, t: p.t}); },
  ganador(k, g) { return db.doc('ganadores/' + g.id).set(g); },
  delGanador(k, id) { return db.doc('ganadores/' + id).delete(); },
  delFirma(k, id) { return db.doc('firmas/' + id).delete(); },
  delPase(k, id) { return db.doc('pases/' + id).delete(); },
  llegada(k, x) { return db.doc('llegadas/' + x.id).set(x); },
  delLlegada(k, id) { return db.doc('llegadas/' + id).delete(); }
});
const local = {
  name: 'local', K: 'inv' + location.pathname.replace(/[^a-z0-9]+/gi, '-') + 'datos',
  load() { let d = null; try { d = JSON.parse(localStorage.getItem(this.K)); } catch (e) {} d = d || {}; ['rsvps', 'firmas', 'pases', 'llegadas', 'ganadores'].forEach(k => d[k] = d[k] || {}); return d; },
  save(d) { try { localStorage.setItem(this.K, JSON.stringify(d)); } catch (e) {} },
  async pase(id) { const d = this.load(); return {pase: d.pases[id] ? Object.assign({id}, d.pases[id]) : null, rsvp: d.rsvps[id] || null}; },
  async saveRsvp(r) { const d = this.load(); d.rsvps[r.id] = r; this.save(d); },
  async firmas() { return Object.entries(this.load().firmas).map(([id, f]) => Object.assign({id}, f)); },
  async addFirma(f) { const d = this.load(); d.firmas[f.id] = f; this.save(d); },
  async panel() { const d = this.load(); const m = o => Object.entries(o).map(([id, x]) => Object.assign({id}, x)); return {rsvps: m(d.rsvps), firmas: m(d.firmas), pases: m(d.pases), llegadas: m(d.llegadas), ganadores: m(d.ganadores)}; },
  async nextBoleto() { return maxBoleto(await this.panel()) + 1; },
  async ganador(k, g) { const d = this.load(); d.ganadores[g.id] = g; this.save(d); },
  async delGanador(k, id) { const d = this.load(); delete d.ganadores[id]; this.save(d); },
  async addPase(k, p) { const d = this.load(); d.pases[p.id] = {nombre: p.nombre, lugares: p.lugares, boleto: p.boleto, t: p.t}; this.save(d); },
  async delFirma(k, id) { const d = this.load(); delete d.firmas[id]; this.save(d); },
  async delPase(k, id) { const d = this.load(); delete d.pases[id]; this.save(d); },
  async llegada(k, x) { const d = this.load(); d.llegadas[x.id] = x; this.save(d); },
  async delLlegada(k, id) { const d = this.load(); delete d.llegadas[id]; this.save(d); }
};
let store = null;
const storeReady = (async () => {
  if (CONFIG.SHEETS_URL) return store = sheets;
  for (let i = 0; i < 20 && !(window.claude && window.claude.use); i++) await new Promise(r => setTimeout(r, 100));
  if (window.claude && window.claude.use) {
    try {
      const db = await Promise.race([window.claude.use('db'), new Promise(r => setTimeout(() => r(null), 10000))]);
      if (db) return store = dbStore(db);
    } catch (e) {}
  }
  return store = local;
})();
storeReady.then(s => {
  $('modo').textContent = '';
});

// ---------- confirmación ----------
let attend = 'si', qty = 1, maxQty = CONFIG.MAX_SIN_PASE, pase = null;
let rsvpId = ls.get('inv-rsvp-id');
const QR_PREFIX = 'SANANDRES:';
function showTicket(r) {
  if (!r || r.asiste === 'no') { $('ticket').hidden = true; return; }
  try {
    const q = qrcode(0, 'M'); q.addData(QR_PREFIX + r.id); q.make();
    $('tkQr').src = q.createDataURL(8, 2);
  } catch (e) { $('ticket').hidden = true; return; }
  $('tkNom').textContent = r.pase || r.nombre;
  $('tkPer').textContent = r.personas + (Number(r.personas) === 1 ? ' persona' : ' personas');
  $('tkBol').hidden = !(CONFIG.RIFA && r.boleto);
  $('tkNum').textContent = r.boleto ? 'Nº ' + num3(r.boleto) : '';
  $('ticket').hidden = false;
}
function syncRsvp() {
  qty = Math.min(Math.max(1, qty), maxQty);
  $('qty').textContent = qty;
  $('qtyBox').style.display = attend === 'si' ? '' : 'none';
  document.querySelectorAll('.choice button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === attend));
  $('qtyHint').textContent = pase ? 'Tu pase es para ' + pase.lugares + (pase.lugares === 1 ? ' lugar.' : ' lugares.') : '';
  waLink();
}
function waLink() {
  const name = $('nom').value.trim() || '(escribe tu nombre)';
  const msg = attend === 'si'
    ? 'Hola, soy ' + name + '. ¡Confirmo mi asistencia a ' + QUE + ', el ' + F.largo + '! Vamos ' + qty + (qty === 1 ? ' persona.' : ' personas.')
    : 'Hola, soy ' + name + '. Muchas gracias por la invitación a ' + QUE + '; esta vez no podré asistir. ¡Muchas felicidades!';
  $('waBtn').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
}
const paseId = () => { const m = location.hash.match(/^#pase-([a-z0-9-]{1,60})$/); return m ? m[1] : null; };
async function loadPase() {
  const id = paseId();
  if (!id) {
    if (CONFIG.SOLO_CON_PASE) { $('rsvpLead').textContent = 'Para confirmar, abre la liga personal que te enviamos.'; $('sendRsvp').disabled = true; }
    let mine = null; try { mine = JSON.parse(ls.get('inv-rsvp') || 'null'); } catch (e) {}
    if (mine && mine.id === rsvpId) {
      $('nom').value = mine.nombre || ''; attend = mine.asiste === 'no' ? 'no' : 'si'; qty = Number(mine.personas) || 1; $('rmsg').value = mine.mensaje || '';
      $('rsvpLead').textContent = 'Ya recibimos tu respuesta. Si algo cambia, puedes actualizarla aquí.';
      $('sendRsvp').textContent = 'ACTUALIZAR RESPUESTA';
      syncRsvp(); showTicket(mine);
    }
    return;
  }
  await storeReady;
  try {
    const res = await store.pase(id);
    if (!res.pase) { say('rsvpStatus', 'No encontramos ese pase. Revisa tu liga o avísanos por WhatsApp.', true); return; }
    pase = res.pase; pase.lugares = Number(pase.lugares) || 1; maxQty = pase.lugares;
    $('paseBox').hidden = false;
    $('paseNom').textContent = pase.nombre;
    $('paseLug').textContent = pase.lugares + (pase.lugares === 1 ? ' lugar reservado' : ' lugares reservados');
    $('coverMsg').textContent = pase.nombre + ', tienes una invitación especial';
    if (!$('nom').value) $('nom').value = pase.nombre;
    if (res.rsvp) {
      attend = res.rsvp.asiste === 'no' ? 'no' : 'si';
      qty = Number(res.rsvp.personas) || 1;
      $('rmsg').value = res.rsvp.mensaje || '';
      $('rsvpLead').textContent = 'Ya recibimos tu respuesta. Si algo cambia, puedes actualizarla aquí.';
      showTicket(Object.assign({id: pase.id, pase: pase.nombre}, res.rsvp, {boleto: res.rsvp.boleto || pase.boleto}));
    } else qty = pase.lugares;
    syncRsvp();
  } catch (e) { say('rsvpStatus', 'No pudimos leer tu pase. Intenta más tarde o avísanos por WhatsApp.', true); }
}
document.querySelectorAll('.choice button').forEach(b => b.addEventListener('click', () => { attend = b.dataset.v; syncRsvp(); }));
$('minus').addEventListener('click', () => { qty--; syncRsvp(); });
$('plus').addEventListener('click', () => { qty++; syncRsvp(); });
$('nom').addEventListener('input', waLink);
$('rsvp').addEventListener('submit', async e => {
  e.preventDefault();
  const nombre = $('nom').value.trim();
  if (!nombre) { say('rsvpStatus', 'Escribe tu nombre, por favor.', true); $('nom').focus(); return; }
  if (CONFIG.SOLO_CON_PASE && !pase) return;
  const btn = $('sendRsvp'); btn.disabled = true; say('rsvpStatus', 'Enviando…');
  await storeReady;
  if (!pase && !rsvpId) { rsvpId = 'g-' + slug(nombre) + '-' + rid(); }
  const r = {id: pase ? pase.id : rsvpId, pase: pase ? pase.nombre : '', nombre, asiste: attend,
    personas: attend === 'si' ? qty : 0, mensaje: $('rmsg').value.trim().slice(0, 140), t: Date.now()};
  let mine = null; try { mine = JSON.parse(ls.get('inv-rsvp') || 'null'); } catch (e2) {}
  if (CONFIG.RIFA) r.boleto = pase ? pase.boleto : (mine && mine.id === r.id ? mine.boleto : null);
  try {
    if (CONFIG.RIFA && !r.boleto && store.nextBoleto) r.boleto = await store.nextBoleto();
    const res = await store.saveRsvp(r);
    if (res && res.boleto) r.boleto = res.boleto;
    if (!pase) { ls.set('inv-rsvp-id', rsvpId); ls.set('inv-rsvp', JSON.stringify(r)); }
    showTicket(r);
    say('rsvpStatus', attend === 'si' ? '¡Gracias, ' + nombre + '! Ya quedó tu confirmación. Te esperamos.' : 'Gracias por avisarnos, ' + nombre + '.');
    btn.textContent = 'ACTUALIZAR RESPUESTA';
  } catch (err) {
    say('rsvpStatus', err.message === 'pase' ? 'Tu pase ya no es válido. Avísanos por WhatsApp.' : 'No se pudo guardar. Intenta de nuevo o avísanos por WhatsApp.', true);
  }
  btn.disabled = false;
});
syncRsvp();

// ---------- libro de buenos deseos ----------
async function loadFirmas() {
  await storeReady;
  try {
    const list = (await store.firmas()).sort((a, b) => b.t - a.t);
    $('book').innerHTML = list.length
      ? list.map(f => '<article><p>' + esc(f.mensaje) + '</p><span class="by">— ' + esc(f.nombre) + ' · ' + esc(fmtDate(f.t)) + '</span></article>').join('')
      : '<p class="empty">Sé el primero en dejar tus buenos deseos.</p>';
  } catch (e) { $('book').innerHTML = '<p class="empty">No se pudieron cargar los mensajes.</p>'; }
}
$('firmaForm').addEventListener('submit', async e => {
  e.preventDefault();
  const nombre = $('fNom').value.trim(), mensaje = $('fMsg').value.trim();
  if (!nombre || !mensaje) { say('fStatus', 'Escribe tu nombre y tu mensaje.', true); return; }
  const btn = $('fSend'); btn.disabled = true; say('fStatus', 'Enviando…');
  await storeReady;
  try {
    await store.addFirma({id: 'f-' + Date.now().toString(36) + rid(), nombre: nombre.slice(0, 60), mensaje: mensaje.slice(0, 280), t: Date.now()});
    $('fMsg').value = '';
    say('fStatus', '¡Gracias por tus buenos deseos!');
    loadFirmas();
  } catch (err) { say('fStatus', 'No se pudo guardar tu mensaje. Intenta de nuevo.', true); }
  btn.disabled = false;
});
loadFirmas();

// ---------- fotos de los invitados (solo con Google Sheets) ----------
const fotoSrc = archivo => 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(archivo) + '&sz=w1600';
let fotosPub = [];
async function loadFotos() {
  await storeReady;
  if (!CONFIG.FOTOS || !store.fotos) return;
  try { fotosPub = await store.fotos(); } catch (e) { return; }  // script sin fotos: la sección no aparece
  $('fotos').hidden = false;
  $('fgrid').innerHTML = fotosPub.map((f, i) => '<button type="button" data-fi="' + i + '" aria-label="Ver foto de ' + esc(f.nombre) + '"><img loading="lazy" src="' +
    esc(fotoSrc(f.archivo)) + '" alt="Foto de ' + esc(f.nombre) + '"></button>').join('');
}
function verFoto(f) {
  $('fvImg').src = fotoSrc(f.archivo); $('fvImg').alt = 'Foto de ' + f.nombre;
  $('fvCap').textContent = f.nombre + ' · ' + fmtDate(f.t);
  $('fotoView').hidden = false; $('fvClose').focus();
}
const cerrarFoto = () => { $('fotoView').hidden = true; $('fvImg').removeAttribute('src'); };
$('fgrid').addEventListener('click', e => { const b = e.target.closest('button'); if (b) verFoto(fotosPub[b.dataset.fi]); });
$('fvClose').addEventListener('click', cerrarFoto);
$('fotoView').addEventListener('click', e => { if (e.target.id === 'fotoView') cerrarFoto(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('fotoView').hidden) cerrarFoto(); });
async function achicar(file, max = 1600) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = url; });
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .82).split(',')[1];
  } finally { URL.revokeObjectURL(url); }
}
$('fotoBtn').addEventListener('click', () => {
  if (!$('fotoNom').value.trim()) { say('fotoStatus', 'Escribe tu nombre primero.', true); $('fotoNom').focus(); return; }
  $('fotoFile').click();
});
$('fotoFile').addEventListener('change', async e => {
  const files = [...e.target.files].slice(0, 10); e.target.value = '';
  if (!files.length) return;
  const nombre = $('fotoNom').value.trim().slice(0, 60), btn = $('fotoBtn');
  btn.disabled = true; let ok = 0, mal = 0;
  for (let i = 0; i < files.length; i++) {
    say('fotoStatus', 'Subiendo ' + (i + 1) + ' de ' + files.length + '…');
    try { await store.addFoto({id: 'p-' + Date.now().toString(36) + rid(), nombre, data: await achicar(files[i])}); ok++; }
    catch (err) { mal++; }
  }
  btn.disabled = false;
  say('fotoStatus', ok ? '¡Gracias, ' + nombre + '! Recibimos ' + ok + (ok === 1 ? ' foto' : ' fotos') + '. Aparecerán aquí cuando el anfitrión las apruebe.' +
    (mal ? ' ' + mal + (mal === 1 ? ' no se pudo' : ' no se pudieron') + ' subir.' : '') : 'No se pudieron subir tus fotos. Intenta de nuevo.', !ok);
});
loadFotos();

// ---------- panel del anfitrión ----------
let key = '', data = null;
const base = () => CONFIG.URL_PUBLICA || location.href.split('#')[0];
const paseLink = id => base() + '#pase-' + id;
async function refresh() {
  try { data = await store.panel(key); renderPanel(); }
  catch (e) { say('dlStatus', 'No se pudieron cargar los datos.', true); }
}
function renderPanel() {
  const R = data.rsvps.slice().sort((a, b) => b.t - a.t);
  const si = R.filter(r => r.asiste !== 'no'), no = R.filter(r => r.asiste === 'no');
  const byId = Object.fromEntries(R.map(r => [r.id, r]));
  const pend = data.pases.filter(p => !byId[p.id]);
  const L = Object.fromEntries((data.llegadas || []).map(x => [x.id, x]));
  const llegaron = Object.values(L).reduce((n, x) => n + (Number(x.personas) || 0), 0);
  const stats = [[si.reduce((n, r) => n + (Number(r.personas) || 0), 0), 'personas confirmadas'], [si.length, 'respuestas que sí vienen'],
    [no.length, 'no podrán asistir'], [pend.length, 'pases sin responder'], [llegaron, 'personas que ya llegaron'], [data.firmas.length, 'mensajes de buenos deseos']];
  if (data.fotos) stats.push([data.fotos.filter(f => f.visible === 'pendiente').length, 'fotos por revisar']);
  $('stats').innerHTML = stats.map(s => '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>').join('');
  $('tR').innerHTML = R.length ? R.map(r => '<tr><td data-l="NOMBRE">' + esc(r.nombre) + '</td><td data-l="PASE">' + esc(r.pase || '—') + '</td><td data-l="ASISTE" class="' + (r.asiste === 'no' ? 'no' : '') + '">' + (r.asiste === 'no' ? 'No' : 'Sí') +
    '</td><td data-l="PERSONAS">' + esc(r.personas) + '</td><td data-l="MENSAJE">' + esc(r.mensaje) + '</td><td data-l="FECHA">' + esc(fmtDate(r.t)) + '</td><td data-l="LLEGADA">' + (L[r.id]
      ? esc(fmtDate(L[r.id].t)) + ' <button class="btn small" type="button" data-undo="' + esc(r.id) + '">DESHACER</button>'
      : '<button class="btn small" type="button" data-in="' + esc(r.id) + '">MARCAR LLEGADA</button>') + '</td></tr>').join('')
    : '<tr><td colspan="7">Aún no hay confirmaciones.</td></tr>';
  const P = data.pases.slice().sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es'));
  $('pases').innerHTML = P.length ? P.map(p => {
    const r = byId[p.id];
    const tag = !r ? '<span class="tag">Sin respuesta</span>' : r.asiste === 'no' ? '<span class="tag no">No asistirá</span>' : '<span class="tag ok">Confirmó ' + esc(r.personas) + '</span>';
    const wa = 'https://wa.me/?text=' + encodeURIComponent('¡Hola, ' + p.nombre + '! Te invitamos a ' + QUE + ', el ' + F.largo + '. Esta es tu invitación con ' + p.lugares + (Number(p.lugares) === 1 ? ' lugar' : ' lugares') + ': ' + paseLink(p.id));
    return '<div class="it"><div class="tx"><strong>' + esc(p.nombre) + '</strong><small>' + esc(p.lugares) + ' lugares' + (CONFIG.RIFA && p.boleto ? ' · boleto ' + num3(p.boleto) : '') + ' · #pase-' + esc(p.id) + '</small></div>' + tag +
      '<button class="btn small" type="button" data-copy="' + esc(p.id) + '">COPIAR LIGA</button><a class="btn small" target="_blank" rel="noopener" href="' + esc(wa) + '">ENVIAR</a>' +
      '<button class="btn small" type="button" data-delp="' + esc(p.id) + '">BORRAR</button></div>';
  }).join('') : '<p class="note">Crea un pase por familia para controlar cuántos lugares tiene cada una.</p>';
  $('rifaBox').hidden = !CONFIG.RIFA;
  const G = (data.ganadores || []).slice().sort((a, b) => a.t - b.t);
  $('ganadores').innerHTML = G.length ? G.map((g, i) => '<div class="it"><div class="tx"><strong>' + (i + 1) + '. Boleto ' + esc(num3(g.boleto)) + ' · ' + esc(g.nombre) + '</strong><small>' +
    esc(g.premio || 'Sin regalo asignado') + ' · ' + esc(fmtDate(g.t)) + '</small></div><button class="btn small" type="button" data-delg="' + esc(g.id) + '">QUITAR</button></div>').join('')
    : '<p class="note">Todavía no hay ganadores.</p>';
  const F = data.firmas.slice().sort((a, b) => b.t - a.t);
  $('pFirmas').innerHTML = F.length ? F.map(f => '<div class="it"><div class="tx"><strong>' + esc(f.nombre) + '</strong><small>' + esc(f.mensaje) + ' · ' + esc(fmtDate(f.t)) + '</small></div>' +
    '<button class="btn small" type="button" data-delf="' + esc(f.id) + '">BORRAR</button></div>').join('') : '<p class="note">Todavía no hay mensajes.</p>';
  renderFotosPanel();
}
const miniCache = {};
function renderFotosPanel() {
  $('fotosBox').hidden = !data.fotos;
  if (!data.fotos) return;
  if (data.carpeta) $('driveLink').href = data.carpeta; else $('driveLink').hidden = true;
  const orden = {pendiente: 0, si: 1, no: 2};
  const F = data.fotos.slice().sort((a, b) => orden[a.visible] - orden[b.visible] || b.t - a.t);
  const est = {pendiente: 'Por revisar', si: 'Se muestra', no: 'Oculta'};
  $('pFotos').innerHTML = F.length ? F.map(f => '<div class="pf"><img data-mini="' + esc(f.id) + '" alt="Foto de ' + esc(f.nombre) + '"' + (miniCache[f.id] ? ' src="' + miniCache[f.id] + '"' : '') + '>' +
    '<small>' + esc(f.nombre) + ' · ' + esc(fmtDate(f.t)) + '<br><span class="tag' + (f.visible === 'si' ? ' ok' : f.visible === 'no' ? ' no' : '') + '">' + est[f.visible] + '</span></small>' +
    (f.visible === 'si' ? '<button class="btn small" type="button" data-fvis="' + esc(f.id) + '" data-v="no">OCULTAR</button>'
      : '<button class="btn small solid" type="button" data-fvis="' + esc(f.id) + '" data-v="si">MOSTRAR</button>') +
    '<button class="btn small" type="button" data-delfo="' + esc(f.id) + '">BORRAR</button></div>').join('')
    : '<p class="note">Todavía no hay fotos.</p>';
  cargarMinis();
}
let minisBusy = false;
async function cargarMinis() {
  if (minisBusy) return; minisBusy = true;
  try {
    for (;;) {
      const pend = [...document.querySelectorAll('#pFotos img[data-mini]:not([src])')].slice(0, 3);
      if (!pend.length) break;
      await Promise.all(pend.map(async img => {
        const id = img.dataset.mini;
        try { miniCache[id] = miniCache[id] || await store.fotoData(key, id); } catch (e) { miniCache[id] = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; }
        document.querySelectorAll('#pFotos img[data-mini="' + id + '"]').forEach(x => x.src = miniCache[id]);
      }));
    }
  } finally { minisBusy = false; }
}
function twoTap(btn, fn) {
  if (btn.dataset.armed) { fn(); return; }
  btn.dataset.armed = '1'; const t = btn.textContent; btn.textContent = '¿SEGURO? TOCA OTRA VEZ';
  setTimeout(() => { delete btn.dataset.armed; btn.textContent = t; }, 3500);
}
$('dash').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.copy) {
    const link = paseLink(b.dataset.copy);
    try { await navigator.clipboard.writeText(link); say('pStatus', 'Liga copiada: ' + link); }
    catch (err) { say('pStatus', 'Copia esta liga: ' + link); }
  }
  if (b.dataset.in) checkIn(QR_PREFIX + b.dataset.in, true);
  if (b.dataset.undo) twoTap(b, async () => { try { await store.delLlegada(key, b.dataset.undo); refresh(); } catch (err) { say('dlStatus', 'No se pudo deshacer.', true); } });
  if (b.dataset.force) registrar(b.dataset.force);
  if (b.dataset.delg) twoTap(b, async () => { try { await store.delGanador(key, b.dataset.delg); refresh(); } catch (err) { say('rifaStatus', 'No se pudo quitar.', true); } });
  if (b.dataset.delp) twoTap(b, async () => { try { await store.delPase(key, b.dataset.delp); refresh(); } catch (err) { say('pStatus', 'No se pudo borrar.', true); } });
  if (b.dataset.fvis) {
    b.disabled = true; say('fpStatus', 'Guardando…');
    try { await store.fotoVisible(key, b.dataset.fvis, b.dataset.v); say('fpStatus', b.dataset.v === 'si' ? 'La foto ya se muestra en la invitación.' : 'La foto quedó oculta.'); refresh(); loadFotos(); }
    catch (err) { b.disabled = false; say('fpStatus', 'No se pudo cambiar la foto.', true); }
  }
  if (b.dataset.delfo) twoTap(b, async () => { try { await store.delFoto(key, b.dataset.delfo); say('fpStatus', 'Foto borrada (queda en la papelera de Drive 30 días).'); refresh(); loadFotos(); } catch (err) { say('fpStatus', 'No se pudo borrar.', true); } });
  if (b.dataset.delf) twoTap(b, async () => { try { await store.delFirma(key, b.dataset.delf); refresh(); loadFirmas(); } catch (err) { say('dlStatus', 'No se pudo borrar.', true); } });
});
$('login').addEventListener('submit', async e => {
  e.preventDefault();
  const k = $('clave').value;
  await storeReady;
  if (store.name !== 'sheets' && k !== CONFIG.CLAVE_PANEL) { say('loginStatus', 'Clave incorrecta.', true); return; }
  say('loginStatus', 'Cargando…');
  try {
    data = await store.panel(k); key = k;
    $('login').hidden = true; $('dash').hidden = false; renderPanel();
  } catch (err) { say('loginStatus', err.message === 'clave' ? 'Clave incorrecta.' : 'No se pudo conectar. Intenta de nuevo.', true); }
});
$('refresh').addEventListener('click', refresh);
$('newPase').addEventListener('submit', async e => {
  e.preventDefault();
  const nombre = $('pNom').value.trim(), lugares = Math.round(Number($('pLug').value));
  if (!nombre) { say('pStatus', 'Escribe el nombre de la familia o invitado.', true); return; }
  if (!(lugares >= 1 && lugares <= 30)) { say('pStatus', 'Los lugares van de 1 a 30.', true); return; }
  const p = {id: slug(nombre) + '-' + rid().slice(0, 3), nombre: nombre.slice(0, 60), lugares, boleto: maxBoleto(data) + 1, t: Date.now()};
  try { await store.addPase(key, p); $('pNom').value = ''; say('pStatus', 'Pase creado para ' + nombre + '.'); refresh(); }
  catch (err) { say('pStatus', 'No se pudo crear el pase.', true); }
});
function csv(list, cols) {
  const q = v => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  return '﻿' + [cols.map(c => q(c[0])).join(','), ...list.map(r => cols.map(c => q(c[1](r))).join(','))].join('\r\n');
}
async function download(name, text) {
  try {
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if (dl) { await dl.save({filename: name, data: text}); say('dlStatus', 'Archivo listo: ' + name); return; }
  } catch (err) { if (err && err.code === 'declined') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type: 'text/csv'})); a.download = name;
  document.body.append(a); a.click(); a.remove();
  say('dlStatus', 'Archivo listo: ' + name);
}
$('csvR').addEventListener('click', () => download('confirmaciones.csv', csv(data.rsvps.slice().sort((a, b) => a.t - b.t), [
  ['Boleto', r => r.boleto ? num3(r.boleto) : ''], ['Nombre', r => r.nombre], ['Pase', r => r.pase], ['Asiste', r => r.asiste === 'no' ? 'No' : 'Sí'], ['Personas', r => r.personas],
  ['Mensaje', r => r.mensaje], ['Fecha', r => fmtDate(r.t)],
  ['Llegó', r => { const x = (data.llegadas || []).find(g => g.id === r.id); return x ? fmtDate(x.t) : ''; }]])));
$('csvF').addEventListener('click', () => download('buenos-deseos.csv', csv(data.firmas.slice().sort((a, b) => a.t - b.t), [
  ['Nombre', f => f.nombre], ['Mensaje', f => f.mensaje], ['Fecha', f => fmtDate(f.t)]])));

// ---------- registro de llegadas con QR ----------
function scanMsg(cls, title, text, extra) {
  const el = $('scanRes'); el.hidden = false; el.className = 'scanres ' + cls;
  el.innerHTML = '<b>' + esc(title) + '</b>' + esc(text || '') + (extra || '');
}
async function registrar(id) {
  const r = data.rsvps.find(x => x.id === id), p = data.pases.find(x => x.id === id);
  const nombre = r ? (r.pase || r.nombre) : p ? p.nombre : id;
  const personas = r && r.asiste !== 'no' ? Number(r.personas) || 1 : p ? Number(p.lugares) || 1 : 1;
  try {
    await store.llegada(key, {id, nombre, personas, boleto: (r && r.boleto) || (p && p.boleto) || null, t: Date.now()});
    scanMsg('ok', '¡Bienvenidos, ' + nombre + '!', personas + (personas === 1 ? ' persona registrada.' : ' personas registradas.'));
    refresh();
  } catch (e) { scanMsg('bad', 'No se pudo registrar', 'Revisa la conexión e intenta otra vez.'); }
}
async function checkIn(code, manual) {
  if (!code.startsWith(QR_PREFIX)) { scanMsg('bad', 'Este QR no es de la invitación', ''); return; }
  const id = code.slice(QR_PREFIX.length);
  try { data = await store.panel(key); } catch (e) {}
  const r = data.rsvps.find(x => x.id === id), p = data.pases.find(x => x.id === id);
  const prev = (data.llegadas || []).find(x => x.id === id);
  const nombre = r ? (r.pase || r.nombre) : p ? p.nombre : '';
  if (!r && !p) { scanMsg('bad', 'Pase no encontrado', 'Puede ser de otro evento o ya se borró.'); return; }
  if (prev) { scanMsg('warn', nombre + ' ya estaba registrado', 'Llegó: ' + fmtDate(prev.t)); return; }
  if (!r || r.asiste === 'no') {
    scanMsg('warn', nombre, r ? 'Había dicho que no podría asistir.' : 'No había confirmado.',
      '<button class="btn small" type="button" data-force="' + esc(id) + '">REGISTRAR DE TODOS MODOS</button>');
    return;
  }
  registrar(id);
}
let camStream = null, camBusy = false;
const cv = document.createElement('canvas'), cx = cv.getContext('2d', {willReadFrequently: true});
function decode(src, w, h) {
  const s = Math.min(1, 900 / Math.max(w, h)); cv.width = Math.round(w * s); cv.height = Math.round(h * s);
  cx.drawImage(src, 0, 0, cv.width, cv.height);
  const img = cx.getImageData(0, 0, cv.width, cv.height);
  const r = jsQR(img.data, img.width, img.height, {inversionAttempts: 'attemptBoth'});
  return r ? r.data : null;
}
function stopCam() { if (camStream) camStream.getTracks().forEach(t => t.stop()); camStream = null; $('camBox').hidden = true; }
function camLoop() {
  if (!camStream) return;
  const v = $('cam');
  if (!camBusy && v.readyState >= 2) {
    const code = decode(v, v.videoWidth, v.videoHeight);
    if (code) { camBusy = true; checkIn(code); setTimeout(() => camBusy = false, 2500); }
  }
  requestAnimationFrame(camLoop);
}
$('scanBtn').addEventListener('click', async () => {
  try {
    camStream = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'environment'}, audio: false});
    $('cam').srcObject = camStream; await $('cam').play(); $('camBox').hidden = false; camLoop();
  } catch (e) {
    stopCam();
    scanMsg('warn', 'La cámara en vivo no está disponible aquí', 'Usa "Tomar foto del QR": se abre la cámara del celular, tomas la foto y se registra.');
  }
});
$('camStop').addEventListener('click', stopCam);
$('scanFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const bmp = await createImageBitmap(f);
    const code = decode(bmp, bmp.width, bmp.height);
    if (code) checkIn(code); else scanMsg('bad', 'No se encontró un QR en la foto', 'Acércate un poco más y que se vea completo.');
  } catch (err) { scanMsg('bad', 'No se pudo leer la foto', ''); }
});

// ---------- rifa ----------
const premios = () => $('premios').value.split('\n').map(s => s.trim()).filter(Boolean);
if (ls.get('inv-premios')) $('premios').value = ls.get('inv-premios');
$('premios').addEventListener('change', () => ls.set('inv-premios', $('premios').value));
function pool() {
  const won = new Set((data.ganadores || []).map(g => Number(g.boleto)));
  const byB = new Map();
  const add = (b, nombre) => { b = Number(b); if (b && !won.has(b) && !byB.has(b)) byB.set(b, nombre); };
  if ($('incAll').checked) {
    data.rsvps.filter(r => r.asiste !== 'no').forEach(r => add(r.boleto, r.pase || r.nombre));
    data.pases.forEach(p => add(p.boleto, p.nombre));
  } else (data.llegadas || []).forEach(x => add(x.boleto, x.nombre));
  return [...byB.entries()];
}
const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
let drawing = false;
async function sortear() {
  if (drawing) return;
  try { data = await store.panel(key); } catch (e) {}
  const list = pool();
  if (!list.length) {
    say('rifaStatus', (data.ganadores || []).length ? 'Ya salieron todos los boletos disponibles.' : $('incAll').checked ? 'No hay boletos disponibles.' : 'Todavía no hay boletos de personas que hayan llegado.', true);
    $('stage').hidden = true; return;
  }
  drawing = true;
  const premio = premios().at((data.ganadores || []).length) || '';
  $('stage').hidden = false; $('stNom').textContent = '';
  $('stPremio').textContent = premio ? 'RIFA · ' + premio.toUpperCase() : 'RIFA';
  $('stAgain').disabled = true;
  try { if (!document.fullscreenElement) await $('stage').requestFullscreen(); } catch (e) {}
  const [b, nombre] = list.at(rnd(list.length));
  const fast = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t0 = performance.now();
  await new Promise(done => {
    const spin = () => {
      const el = performance.now() - t0;
      if (el >= (fast ? 0 : 2600)) { done(); return; }
      $('stNum').textContent = num3(list.at(rnd(list.length))[0]);
      setTimeout(spin, 40 + el / 20);
    };
    spin();
  });
  $('stNum').textContent = num3(b); $('stNom').textContent = nombre;
  try {
    await store.ganador(key, {id: 'g-' + num3(b), boleto: b, nombre, premio, t: Date.now()});
    say('rifaStatus', 'Ganó el boleto ' + num3(b) + ': ' + nombre + '.');
  } catch (e) { say('rifaStatus', 'Salió el ' + num3(b) + ' pero no se pudo guardar. Anótalo.', true); }
  drawing = false; $('stAgain').disabled = false;
  refresh();
}
$('sortear').addEventListener('click', sortear);
$('stAgain').addEventListener('click', sortear);
$('stClose').addEventListener('click', () => { $('stage').hidden = true; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
$('csvG').addEventListener('click', () => download('ganadores-rifa.csv', csv((data.ganadores || []).slice().sort((a, b) => a.t - b.t), [
  ['Boleto', g => num3(g.boleto)], ['Ganador', g => g.nombre], ['Regalo', g => g.premio], ['Hora', g => fmtDate(g.t)]])));

// ---------- cómo llegar ----------
$('infoLlegar').innerHTML = [['Estacionamiento', CONFIG.ESTACIONAMIENTO], ['Referencias', CONFIG.REFERENCIAS]]
  .filter(x => x[1]).map(x => '<p><b>' + x[0].toUpperCase() + '</b>' + esc(x[1]) + '</p>').join('');

// ---------- rutas: #panel y #pase-... ----------
function route() {
  const isPanel = location.hash === '#panel';
  document.body.classList.toggle('panel', isPanel);
  $('panel').hidden = !isPanel;
  if (!isPanel) stopCam();
  if (isPanel) { window.scrollTo(0, 0); if (key) refresh(); }
  else if (paseId() && (!pase || pase.id !== paseId())) loadPase();
}
window.addEventListener('hashchange', route);
route();
if (!paseId()) loadPase();

// música: CONFIG.MUSICA (archivo de audio) o, si está vacío, campanitas generadas en el navegador
let ctx = null, timer = null, master = null, step = 0;
const NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5, 493.88, 587.33, 783.99, 587.33];
function bell(f, t, v) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 2.6);
  o.connect(g).connect(master); o.start(t); o.stop(t + 2.7);
}
function pad3(root, t) {
  [1, 1.25, 1.5].forEach(m => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = root * m / 2;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.025, t + 1); g.gain.linearRampToValueAtTime(0, t + 4.8);
    o.connect(g).connect(master); o.start(t); o.stop(t + 5);
  });
}
function loop() {
  const t = ctx.currentTime + .05;
  bell(NOTES[step % 16], t, .08);
  bell(NOTES[step % 16] * 2, t, .015);
  if (step % 8 === 0) pad3([261.63, 349.23][step / 8 % 2], t);
  step++;
}
const bgm = $('bgm');
let musicOn = false, musicTouched = false;
async function setMusic(on) {
  const btn = $('music');
  try {
    if (CONFIG.MUSICA) {
      if (on) { if (!bgm.src) bgm.src = CONFIG.MUSICA; bgm.volume = .55; await bgm.play(); } else bgm.pause();
    } else if (on) {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination); }
      await ctx.resume(); clearInterval(timer); loop(); timer = setInterval(loop, 620);
    } else { clearInterval(timer); if (ctx) await ctx.suspend(); }
    musicOn = on;
    btn.setAttribute('aria-pressed', on);
    btn.setAttribute('aria-label', on ? 'Apagar música' : 'Activar música');
    $('icoOn').style.display = on ? '' : 'none'; $('icoOff').style.display = on ? 'none' : '';
  } catch (e) { /* el navegador no permitió el audio */ }
}
$('music').addEventListener('click', () => { musicTouched = true; setMusic(!musicOn); });
// la música empieza al abrir el sobre (los navegadores no dejan iniciarla sola)
$('openBtn').addEventListener('click', () => { if (!musicTouched && !musicOn) setMusic(true); });
window.addEventListener('hashchange', () => { if (location.hash === '#panel' && musicOn) setMusic(false); });
})();
