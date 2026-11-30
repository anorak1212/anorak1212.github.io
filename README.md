# Invitación · El último baile

Versión final del 26 de noviembre de 2026. Todo lo que necesita la página está dentro de esta carpeta, salvo el mapa incrustado de Google Maps.

El fondo azul se conserva. Sobre él se repiten en toda la página las imágenes de la carpeta `fondos`, con el fondo blanco exterior eliminado, escaladas sin recortar y centradas en un lienzo transparente común; las pequeñas se aumentan. Las figuras son pequeñas y están muy dispersas. Se compone un mosaico por ancho para escritorio, tableta y celular con las siete imágenes restantes, una aparición cada una y área igualada en cinco bandas. Se retiró `palemras.png` y no se duplica la cámara: ninguna figura tiene prioridad. El generador lee esa carpeta en cada build; acepta PNG, JPG, JPEG, WEBP y AVIF, usa entre 4 y 8 imágenes, guarda las piezas sueltas como `patron-andy.png`, `patron-andy-2.png` y sucesivos, y compone `fondo-escritorio.png`, `fondo-tableta.png` y `fondo-celular.png`. Las posiciones son deterministas, con semillas 22, 23 y 24, y el mosaico se repite por todo el documento sin tapar el contenido. Las figuras se recortan con un fundido suave en la zona del título principal para que ninguna imagen quede detrás de `estás invitado a`, `eL / úlTimO / BailE` ni `mi cumpleaños`; el azul y el punteado siguen intactos y el patrón continúa alrededor.

## Uso

Abre `index.html`. No requiere servidor ni instalación. La confirmación con asistencia necesita el Worker; sin él, el panel lo avisa y no guarda nada.

Si el mapa no carga, el botón **Abrir en el mapa** y la descarga KML funcionan con los datos de `assets/js/config.js`.

## Jerarquía

```
invitacion/
├─ index.html
├─ README.md
├─ assets/
│  ├─ css/        estilos y @font-face locales
│  ├─ audio/      19 MP3, LEEME.txt y NOMBRES.txt con la correspondencia
│  ├─ fonts/      DTMF, Google Fonts y sus licencias
│  ├─ img/        imágenes activas, recortes del comprobante en card/ y fuentes originales
│  ├─ js/         configuración, filtro, confirmación, ICS, calendario, mapa y selector de mapas, cintas, contador, revelado, entrada y música
│  ├─ docs/       KML de respaldo y el .ics estático para iPhone
│  └─ tests/      pruebas del filtro, del Worker y de música en iOS
├─ tools/         recorte de la palmera, ajuste del endpoint y generación del .ics
└─ worker/        Worker de Cloudflare y sus instrucciones
```

## Edición rápida

Edita solo `assets/js/config.js`:

- `name`, `title`, `description`, `whenText`, `where`
- `date`, `durationMinutes`, `timeZone`, `utcOffset` (el `.ics` de fallback se emite en UTC con este offset)
- `rsvpEndpoint`: URL del Worker que recibe las confirmaciones (vacío hasta que lo despliegues; ver «Confirmación con servidor»). `python tools/set-endpoint.py URL` lo escribe aquí y ajusta la CSP.
- `mapsUrl`, `lat`, `lng`

Si cambias fecha, hora o título, regenera el `.ics` estático con `node tools/make-ics.mjs`.

El `uid` del evento se deriva de `eventId`, no se escribe a mano. El estado “Ya agendado” se guarda en `localStorage`.

El recuadro **Requisitos** va debajo del contador. Su texto se edita en `index.html`, dentro del bloque `.requirements`. Usa `--navy` de fondo, el mismo azul de la placa de “Mateo JP”, con renglones `--cream` y `--lime`, borde y sombra `--black`. El bloque “cuándo / dónde” rompe la monocromía con fondo `--lime`, borde y sombra `--black`, bloques centrados en columna, títulos DTMF de `1.7rem` en `--navy` directos sobre el lima (sin cajas, sombras ni contornos), datos `--navy` en negrita y separador `2px dashed var(--navy)`. **Agendar** y **Confirmar asistencia** mantienen ese ancho; **Abrir en el mapa** y **Descargar ubicación** quedan compactos y centrados. El título `eL / úlTimO / BailE` conserva DTMF y `line-height:.84` de la versión 3, con `letter-spacing:6px` y `text-shadow:5px 9px 0 var(--navy)`: la caída vertical de 9 px hace visible la sombra y los 5 px horizontales caben en el espacio de 6 px entre letras, sin montarse sobre la vecina. Las sombras navy de `estás invitado a` y `mi cumpleaños` suben a `4px 5px` y `3px 4px` respectivamente, manteniendo Caveat y el tracking heredado de 6 px. El círculo rojo `No.22` se bajó 25 px: `top:calc(10% - 105px)` en lugar de `calc(10% - 130px)`. Los números del contador usan `font-size:clamp(24px,7.8vw,88px)` para que DTMF no se salga del recuadro. Las palmeras quedan centradas: `left/right:2%` y `width:54%` en escritorio, y `left/right:1%`, `width:50%` y rotación de 3 grados en móvil; el sol amarillo con 16 picos se dibuja sobre ellas y bajo el retrato. `html,body` llevan `overflow-x:clip` para que sobresalgan sin generar barra horizontal. **Confirmar asistencia** abre un panel con dos campos en DTMF, nombre y apellido. Si pasa la validación, se envía al Worker; solo con respuesta 2xx se guarda la confirmación y se muestra el comprobante con el PNG. Si falla, se explica el motivo sobre fondo amarillo y no se confirma nada. El filtro normaliza acentos, leetspeak, letras repetidas y separadores entre letras, y cubre groserías en español, inglés, portugués, francés, italiano y alemán, además de combinaciones y muletillas. El panel se cierra con la X, el botón **Cerrar**, clic fuera o Escape; el foco vuelve al botón original.

## Calendario

El botón **Agendar** usa `assets/js/ics.js` como única fuente del formato: título, fecha, hora, zona `America/Mexico_City`, descripción, lugar y un recordatorio 24 h antes. Las líneas se pliegan a 75 bytes UTF-8, como exige el estándar. En iPhone/iPad abre `assets/docs/el-ultimo-baile.ics` desde una URL real para que el sistema muestre su hoja «Agregar al calendario»; en Android y escritorio descarga el evento generado en el navegador. El archivo estático se renueva con `node tools/make-ics.mjs`. No hay enlaces alternos ni dependencias externas de calendario. Ninguna página puede escribir en el calendario sin la confirmación del sistema. El estado **Ya agendado ✓** se guarda en `localStorage` solo después de entregar el archivo en la ruta de descarga; en iOS no se afirma que el sistema aceptó el evento. Si falla la comprobación `HEAD`, se ofrece el blob y el botón pasa a «No se pudo agendar» para reintentar.

Wallet: no existe y no se simula. Google Wallet exige un issuer, una cuenta de servicio y un JWT firmado; Apple Wallet exige un certificado y un `.pkpass` firmado. Son pendientes que necesitan credenciales y un backend; se entregarían aparte.
## Mapa

**Abrir en el mapa** abre un selector dentro de la página. En Android la primera opción es «Elegir app de mapas» (`geo:`); en iPhone, Apple Maps; en escritorio, Google Maps. También aparecen Google Maps, Waze, OpenStreetMap y **Copiar coordenadas**. `assets/js/map-open.js` construye el panel con foco inicial, `Escape` y trampa de `Tab`. Sin JavaScript, el enlace original y la descarga KML siguen funcionando.


## Entrada

La página abre con una pantalla negra que dice **estás invitado a**, el título **eL úlTimO BailE** y el botón **Toca para entrar** debajo. Ese clic enciende la música a volumen `0.6` y abre un revelado de 10.4 segundos en el que la cortinilla negra baja: 1.4 segundos quietos y 9 segundos a saltos, con pausas largas y pequeños retrocesos, como una computadora vieja que se traba. La capa bloquea el desplazamiento y, al terminar, la página queda en la parte superior. Con `prefers-reduced-motion` el recorte se omite y la invitación aparece de inmediato.

## Música

El botón circular de la esquina superior derecha activa o silencia la música: fondo amarillo con icono azul marino cuando está activado, fondo rojo con icono crema cuando está silenciado. Mide 58 px. La música no intenta sonar al cargar: arranca con el clic en **Entrar**, que es un gesto del visitante y por eso los navegadores lo permiten. Si ese intento falla, queda a la escucha del primer gesto. El botón aparece desde el inicio; si ningún archivo carga, se oculta.

`INV.MUSIC.tracks` enumera diecinueve rutas, de `assets/audio/musica-01.mp3` a `assets/audio/musica-19.mp3`; `NOMBRES.txt` conserva los títulos originales. Cada apertura elige una al azar con pesos y guarda el índice en `localStorage` bajo `invitacion_musica_idx`; al terminar una canción entra otra distinta, sin repetir la inmediatamente anterior. `INV.MUSIC.weights` da a `musica-05.mp3` (DTMF) peso `1.384` frente a `1` del resto, lo que equivale al 7% de las reproducciones a largo plazo. El silencio se recuerda en `invitacion_musica_off`. Los archivos ausentes se descartan durante la sesión. El volumen objetivo es `0.6` desde el primer instante, sin fundido de entrada; el fundido de 40 ms solo se usa al silenciar, y la reproducción se pausa al ocultar la pestaña. La capacidad de cambiar `volume` se mide en el elemento que suena, no en un `Audio` auxiliar, y el fundido tiene un límite de 1200 ms: si el volumen no baja, se llama a `pause()` de todos modos.

## Spotify

La playlist va debajo de **Confirmar asistencia** y antes de la cinta final de frases. Se integra el `iframe` que entrega Spotify, sin marco ni título propios: `width="100%"`, `height="352"`, `loading="lazy"` y `style="border-radius:12px"`. El `allow` incluye `autoplay` porque viene en el código de Spotify, pero el embed no arranca solo: la reproducción empieza cuando se toca **Reproducir**. El `frame-src` de la CSP incluye `https://open.spotify.com`.

`assets/js/spotify-audio.js` escucha los mensajes `postMessage` del embed, valida el origen `https://open.spotify.com` y emite `invitacion:spotify-playing` o `invitacion:spotify-stopped`. El puente usa `isPaused` como estado autoritativo: `isPaused:false` enciende aunque `playingURI` esté vacío, y `isPaused:true` apaga. `music.js` baja el volumen a cero y pausa las 19 pistas cuando Spotify empieza, incluso si la pista local acaba de arrancar; mientras Spotify suena, ninguna reanudación automática enciende la música local. Cuando Spotify se pausa o termina, reanuda solo si la pista local estaba sonando y el visitante no la silenció. Un clic en el botón de música gana sobre la automatización y permite forzar la pista local. El volumen local por defecto es `0.6`, definido en `INV.MUSIC.volume`. En iOS/iPadOS, donde `audio.volume` no se puede cambiar por código, `music.js` mide el elemento real, omite el fundido cuando hace falta y pausa de inmediato; el watchdog evita que un fundido atascado deje el botón sin efecto.

## Seguridad

La invitación es estática; el único servicio propio es el Worker de `worker/`, que guarda los secretos (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) solo en Cloudflare. `index.html` aplica CSP y `Referrer-Policy`; `script-src` y `media-src` quedan en `'self'`; `connect-src` solo suma el origen del Worker (lo hace `tools/set-endpoint.py`); `img-src` incluye `blob:` para la vista previa del PNG. `boot.js` sustituye al script inline. El nombre y el apellido del visitante se escriben con `textContent` o `fillText`, nunca con `innerHTML`, y el mensaje a Telegram va en texto plano. El filtro de `assets/js/name-filter.js` es la misma fuente en el navegador y en el Worker; el servidor repite la validación. HSTS, `X-Frame-Options` y cookies requieren un servidor HTTPS y no aplican con `file://`. `.gitignore` excluye `.env`. `style-src` permite `'unsafe-inline'`, pero el nombre nunca se interpola en estilos. `frame-src` permite Google Maps y `https://open.spotify.com`, los dos únicos orígenes incrustados.

## Fuentes e imágenes

- DTMF: uso personal; licencia en `assets/fonts/LICENSE-DTMF.txt`.
- Anton, Caveat, Inter y Montserrat: SIL OFL 1.1; licencias en `assets/fonts/licenses/`.
- `assets/img/invitacion-principal.png`: retrato activo generado desde `mateo_jp.png`, redimensionado a 1024x1024 sin recorte y con transparencia conservada.
- `assets/img/source/mateo_jp.png`: foto original de 1254x1254.
- `assets/img/source/mateo_jp.jpeg`: fuente descartada del intento anterior; no se usa.
- `assets/img/palmera-recortada.png`: PNG transparente activo.
- `assets/img/source/palemra-original.png`: imagen original de la palmera.
- `assets/img/favicon.ico`, `favicon-32.png`, `favicon-48.png`, `favicon-192.png`, `favicon-512.png` y `apple-touch-icon.png`: icono definitivo generado desde `ELULTIMO.jpg`, recortado al cuadrado y redimensionado. La pegatina `No.22` de la portada se conserva.
- `tools/palm_cut.py` y `tools/PalmCut.cs`: recorte con transparencia.

El mapa incrustado necesita conexión; el resto de recursos son locales.

## Confirmación con servidor

Archivos: `assets/js/rsvp.js` (panel, envío, PNG), `assets/js/name-filter.js` (filtro compartido), `worker/` (Worker + instrucciones en `worker/LEEME.txt`) y `tools/set-endpoint.py`.

Flujo: el visitante escribe su nombre y apellido → validación local → `POST` a `rsvpEndpoint` con `{ name, surname, clientId, whenText, ts }` → el Worker valida de nuevo, limita por IP, deduplica por `clientId`, envía a Telegram (nombre, apellido, ID, fecha y hora) y responde `{ ok:true, id, name, surname, whenText }` → recién entonces se guardan `invitacion_rsvp_confirmado`, `invitacion_rsvp_nombre` e `invitacion_rsvp_id` y se compone un comprobante de 1000×560 en el DOM real que `modern-screenshot` exporta a 2500×1400 con escala 2.5x. La cinta superior reutiliza `.strip` y `INV.TOP_UNIT`; el centro lleva `estás invitado` en Caveat con relieve navy, la estrella dentada amarilla con las dos palmeras detrás, el nombre DTMF ampliado, separador rojo corto y la fecha en una sola línea; el sello `eL / úlTimO / BailE` queda abajo a la derecha y el timbre verde `PASE OFICIAL` abajo a la izquierda. El fondo reparte cámara, tiburón, tortuga, pulpo, medusa y dos Snoopy sin solapes. Sólo aparecen el nombre de quien confirma y la fecha como datos, sin lugar, dirección, ID ni «asistencia confirmada». DTMF y Caveat se inyectan como CSS con datos para evitar dependencias de base URI bajo CSP; las imágenes locales se precargan antes de exportar y la descarga se dispara automáticamente al confirmar. El `clientId` (`invitacion_rsvp_cid`) se conserva para reintentos. Sin `rsvpEndpoint`, el panel avisa que la confirmación no está disponible y no confirma nada. Una confirmación guardada por una versión anterior, sin ID de servidor, se trata como no confirmada.

Pruebas: `node tests/name-filter.test.js`, `node tests/worker.test.mjs` y `node tests/music-ios.test.mjs`.

## Pendiente

- Desplegar el Worker y poner el token y el chat id de Telegram (ver `worker/LEEME.txt`).
- Wallet real (Google/Apple), que requiere credenciales firmadas.
- Revisar derechos: las 19 pistas comerciales de `assets/audio/` y la licencia «uso personal» de DTMF si la página se publica.
