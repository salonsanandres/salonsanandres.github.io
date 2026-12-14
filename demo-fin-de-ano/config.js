// ====== INVITACIÓN: cambia solo este archivo para cada cliente ======
window.CONFIG = {
  DEMO: true,
  TEMA: 'findeano',

  EVENTO: {
    TIPO: 'Cena de fin de año',
    INICIALES: '2027',
    ARRIBA: 'Gracias por un año de trabajo en equipo. Te invitamos a celebrarlo en nuestra',
    GRANDE: 'Cena de Gala',
    ABAJO: 'FIN DE AÑO 2026 · EMPRESA DE EJEMPLO',
    FRASE: 'Cena, música, rifa de regalos y brindis.',
    MENSAJE: 'la cena de fin de año de Empresa de Ejemplo',
    FECHA: '2026-12-30T20:00:00-06:00',
    FIN: '2026-12-31T02:00:00-06:00',
    PORTADA: ''
  },

  PROGRAMA_TITULO: 'Programa',
  PROGRAMA: [
    {hora: '8:00 p.m.', texto: 'Recepción y coctel'},
    {hora: '8:45 p.m.', texto: 'Mensaje de la dirección'},
    {hora: '9:00 p.m.', texto: 'Cena'},
    {hora: '10:30 p.m.', texto: 'Rifa de regalos', nota: 'Tu número de boleto aparece en tu pase al confirmar.'},
    {hora: '11:00 p.m.', texto: 'Brindis y baile'}
  ],

  LUGARES: [{titulo: 'Lugar', hora: '8:00 P.M.'}],

  VESTIMENTA: {texto: 'Etiqueta · negro y dorado', colores: ['#0d0d10', '#dcb862', '#f4efe4']},

  GALERIA: {titulo: 'El lugar', texto: 'Así luce el Salón de Eventos San Andrés.'},
  CONFIRMAR_TEXTO: 'Confirma antes del 20 de diciembre para apartar tu lugar y tu boleto para la rifa.',
  LIBRO_TEXTO: 'Comparte un buen deseo para el año que viene.',
  GRACIAS: '¡Feliz año nuevo!',

  SHEETS_URL: '',
  CLAVE_PANEL: 'demo',
  URL_PUBLICA: 'https://salonsanandres.github.io/demo-fin-de-ano/',
  WHATSAPP: '527331518168',
  MAX_SIN_PASE: 2,
  SOLO_CON_PASE: false,
  RIFA: true,               // cada pase o confirmación lleva un boleto; el panel tiene el sorteo
  FOTOS: true,
  LIBRO: true,
  ESTACIONAMIENTO: '',
  REFERENCIAS: ''
};
