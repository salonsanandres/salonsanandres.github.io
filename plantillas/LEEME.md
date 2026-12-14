# Invitaciones web del Salón San Andrés

Cada invitación es una carpeta del sitio con solo **dos archivos**: `index.html` y `config.js`.
El diseño, la música y todo el funcionamiento viven en `plantillas/` y se comparten.

| Diseño | Ejemplo | `TEMA` |
|---|---|---|
| Boda | https://salonsanandres.github.io/demo-boda/ | `boda` |
| XV años | https://salonsanandres.github.io/demo-xv/ | `xv` |
| Cena de fin de año (con rifa) | https://salonsanandres.github.io/demo-fin-de-ano/ | `findeano` |
| Graduación | https://salonsanandres.github.io/demo-graduacion/ | `graduacion` |

## Crear la invitación de un cliente

1. **Copia la carpeta del ejemplo** que corresponda (por ejemplo `demo-boda`) y ponle el nombre del cliente,
   sin espacios ni acentos: `boda-ana-luis`. La liga quedará `salonsanandres.github.io/boda-ana-luis/`.
2. **Edita `config.js`**: nombres, fecha, textos, padres, programa, lugares, vestimenta y regalos.
   - Cambia `DEMO: true` por `DEMO: false` (quita la franja de "Ejemplo").
   - `URL_PUBLICA`: la liga nueva.
   - Lo que no se use se borra (por ejemplo `REGALOS` o `FAMILIA`) y esa sección desaparece.
   - Fotos del cliente: súbelas a una carpeta `img/` dentro de su carpeta y ponlas en
     `PORTADA: 'img/portada.jpg'` y en `GALERIA: {titulo: 'Nosotros', texto: '...', fotos: [{src: 'img/1.jpg', alt: 'Ana y Luis'}]}`.
     Fotos de 1600 px de ancho o menos.
   - Música propia: pon el archivo en la carpeta y escribe `MUSICA: 'cancion.mp3'`. Solo música con permiso.
3. **Respuestas en Google Sheets** (una hoja por cliente):
   sheets.new > Extensiones > Apps Script > pega `plantillas/comun/Code.gs` > cambia `CLAVE_PANEL` >
   ejecuta `preparar` y acepta permisos > Implementar > Nueva implementación > Aplicación web
   (Ejecutar como: Yo; Acceso: Cualquier persona) > copia la URL que termina en `/exec` y pégala en `SHEETS_URL`.
   Sin esto, la invitación funciona en modo de prueba y no guarda respuestas en un solo lugar.
4. **Edita `index.html`**: solo el título y las líneas `og:` (lo que se ve al compartir la liga en WhatsApp).
   Si cambias de diseño, cambia también `plantillas/boda/tema.css` por el del tema nuevo.
5. Sube la carpeta al repositorio. En uno o dos minutos la invitación está en línea.

## Funciones (en `config.js`)

- `RIFA: true`: cada pase o confirmación lleva número de boleto y el panel tiene el sorteo (en México los sorteos pueden requerir permiso de Gobernación; lo organiza quien contrata).
- `FOTOS: true`: los invitados suben fotos y el anfitrión las aprueba en el panel (necesita Sheets).
- `LIBRO: false`: quita el libro de buenos deseos.
- `SOLO_CON_PASE: true`: solo confirman quienes tengan liga de pase con nombre.
- `MAX_SIN_PASE`: personas máximas para quien confirma sin pase.
- `ESTACIONAMIENTO`, `REFERENCIAS`: textos de "Cómo llegar".
- Panel del anfitrión: agrega `#panel` al final de la liga. Clave: la del script (con Sheets) o `CLAVE_PANEL` (modo de prueba).

## Música incluida (sin derechos de terceros)

Arreglos propios de obras de dominio público, generados por el salón:
- Boda: Canon en Re (Pachelbel).
- XV años: vals original.
- Fin de año: "Auld Lang Syne" (tradicional).
- Graduación: "Himno a la alegría" (Beethoven).

## Importante

- El repositorio es público: no subas teléfonos, correos ni listas de invitados de los clientes. Las respuestas viven en su hoja de Google, no aquí.
- Las invitaciones de clientes no se enlazan desde la portada del sitio; solo las conoce quien tiene la liga.
- La invitación de la bendición (`/bendicion`) es la versión anterior, independiente de estas plantillas.
