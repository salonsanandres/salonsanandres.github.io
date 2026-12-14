// ====== INVITACIÓN: cambia solo este archivo para cada cliente ======
window.CONFIG = {
  DEMO: true,
  TEMA: 'graduacion',

  EVENTO: {
    TIPO: 'Graduación',
    INICIALES: '27',
    ARRIBA: 'Con orgullo y alegría te invitamos a celebrar la graduación de la',
    GRANDE: 'Generación',
    ABAJO: '2024 – 2027 · BACHILLERATO DE EJEMPLO',
    FRASE: 'El esfuerzo de hoy es el éxito de mañana.',
    MENSAJE: 'la graduación de la generación 2024-2027',
    FECHA: '2027-07-10T19:00:00-06:00',
    FIN: '2027-07-11T01:00:00-06:00',
    PORTADA: ''
  },

  FAMILIA_TITULO: 'Padrinos de generación',
  FAMILIA: [{titulo: 'Padrino', nombres: ['Ing. Ricardo Flores (ejemplo)']}, {titulo: 'Madrina', nombres: ['Lic. Mariana Cruz (ejemplo)']}],

  PROGRAMA: [
    {hora: '5:00 p.m.', texto: 'Ceremonia de graduación', nota: 'Auditorio de la escuela'},
    {hora: '7:00 p.m.', texto: 'Recepción', nota: 'Salón de Eventos San Andrés'},
    {hora: '8:00 p.m.', texto: 'Cena y entrega de reconocimientos'},
    {hora: '9:30 p.m.', texto: 'Baile'}
  ],

  LUGARES: [
    {titulo: 'Ceremonia', nombre: 'Auditorio de la escuela (ejemplo)', hora: '5:00 P.M.', direccion: 'Centro', ciudad: 'Puente de Ixtla, Morelos', salon: false},
    {titulo: 'Fiesta', hora: '7:00 P.M.'}
  ],

  VESTIMENTA: {texto: 'Formal'},

  GALERIA: {titulo: 'El lugar', texto: 'Así luce el Salón de Eventos San Andrés.'},
  CONFIRMAR_TEXTO: 'Confirma cuántos lugares usará tu familia.',
  LIBRO_TEXTO: 'Deja un mensaje para los graduados.',
  GRACIAS: '¡Felicidades, graduados!',

  SHEETS_URL: '',
  CLAVE_PANEL: 'demo',
  URL_PUBLICA: 'https://salonsanandres.github.io/demo-graduacion/',
  WHATSAPP: '527331518168',
  MAX_SIN_PASE: 4,
  SOLO_CON_PASE: false,     // true: solo confirma quien tenga liga de pase (útil para boletos por alumno)
  RIFA: false,
  FOTOS: true,
  LIBRO: true,
  ESTACIONAMIENTO: '',
  REFERENCIAS: ''
};
