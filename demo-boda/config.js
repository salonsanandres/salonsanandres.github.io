// ====== INVITACIÓN: cambia solo este archivo para cada cliente ======
// Los textos con ejemplo se reemplazan por los del cliente. Lo que no se use, se borra o se deja vacío.
window.CONFIG = {
  DEMO: true,               // true: muestra la franja "EJEMPLO DE INVITACIÓN". Para clientes: false
  TEMA: 'boda',             // diseño: boda, xv, findeano, graduacion

  EVENTO: {
    TIPO: 'Nuestra boda',                       // aparece en el sobre y en el calendario
    INICIALES: 'A & L',                         // dentro del círculo del sobre
    ARRIBA: 'Con la bendición de Dios y de nuestros padres, tenemos el honor de invitarte a la celebración de nuestro matrimonio',
    GRANDE: 'Ana & Luis',                       // letras grandes
    ABAJO: '',                                  // línea en mayúsculas debajo (opcional)
    FRASE: '"El amor es paciente, es bondadoso." 1 Corintios 13:4',
    MENSAJE: 'la boda de Ana y Luis',           // para los mensajes de WhatsApp: "Confirmo mi asistencia a ..."
    FECHA: '2027-04-17T17:00:00-06:00',         // inicio (año-mes-díaThora, hora del centro de México)
    FIN: '2027-04-18T02:00:00-06:00',
    PORTADA: ''                                 // foto de fondo (ej. 'img/portada.jpg'); vacío: foto del salón
  },

  FAMILIA_TITULO: 'Con la bendición de',
  FAMILIA: [
    {titulo: 'Padres de la novia', nombres: ['Sra. María López Díaz', 'Sr. Jorge Ramírez Soto']},
    {titulo: 'Padres del novio', nombres: ['Sra. Laura Méndez Ruiz', 'Sr. Roberto Castillo Vega']},
    {titulo: 'Padrinos de velación', nombres: ['Sra. Patricia Hernández', 'Sr. Miguel Ángel Torres']}
  ],

  PROGRAMA: [
    {hora: '5:00 p.m.', texto: 'Ceremonia religiosa', nota: 'Parroquia de ejemplo'},
    {hora: '7:00 p.m.', texto: 'Recepción', nota: 'Salón de Eventos San Andrés'},
    {hora: '8:30 p.m.', texto: 'Cena'},
    {hora: '9:30 p.m.', texto: 'Primer baile y fiesta'}
  ],

  // Lugares. El último es el salón (ya trae dirección, foto y mapa). Para agregar la iglesia, ponla antes.
  LUGARES: [
    {titulo: 'Ceremonia religiosa', nombre: 'Parroquia de ejemplo', hora: '5:00 P.M.', direccion: 'Centro', ciudad: 'Puente de Ixtla, Morelos', salon: false},
    {titulo: 'Recepción', hora: '7:00 P.M.'}
  ],

  VESTIMENTA: {texto: 'Formal', nota: 'Con cariño reservamos el color blanco para la novia.'},
  REGALOS: {texto: 'Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros:',
    opciones: [{nombre: 'Mesa de regalos', detalle: 'Liverpool · evento 00000000 (ejemplo)'}, {nombre: 'Lluvia de sobres', detalle: 'El día del evento'}]},

  GALERIA: {titulo: 'El lugar', texto: 'Así luce el Salón de Eventos San Andrés.'},  // fotos: [{src:'img/1.jpg', alt:'...'}] para usar las del cliente
  CONFIRMAR_TEXTO: 'Por favor confírmanos antes del 1 de abril.',
  LIBRO_TEXTO: 'Déjanos unas palabras para este nuevo comienzo.',
  GRACIAS: '¡Gracias por acompañarnos!',

  // ---- funciones ----
  SHEETS_URL: '',          // liga /exec del Apps Script (ver GUIA). Vacía: modo de prueba
  CLAVE_PANEL: 'demo',     // solo vale en modo de prueba; con Sheets vale la del script
  URL_PUBLICA: 'https://salonsanandres.github.io/demo-boda/',
  WHATSAPP: '527331518168',// número que recibe los avisos por WhatsApp (52 + 10 dígitos)
  MAX_SIN_PASE: 6,
  SOLO_CON_PASE: false,
  RIFA: false,
  FOTOS: true,             // subir fotos (necesita Sheets con el script de fotos)
  LIBRO: true,
  ESTACIONAMIENTO: '',
  REFERENCIAS: ''
};
