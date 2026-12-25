# Guía para próximas revisiones

Esta guía existe para que la siguiente revisión no empiece de cero. Lo que una
máquina puede comprobar lo comprueba sola; lo que exige criterio clínico o de
diseño queda aquí escrito, con la huella del código que se revisó por última
vez para saber cuándo esa lectura caducó.

## Qué se actualiza solo y qué no

| Pieza | Cómo se mantiene | Qué pasa si se olvida |
|---|---|---|
| `EDITAR_JUEGO.md` → `js/content.js` + casos | `npm run apply`; en cada push lo hace la acción de GitHub y en cada commit el gancho local | `npm run check` falla («cambios sin aplicar») |
| Bloque automático de `docs/MAPA_APP.md` (archivos, símbolos con línea, caché offline, claves de almacenamiento, estadísticas del banco, coherencia) | `npm run map`. Con `npm run hooks` instalado, se regenera en cada commit; la acción `.github/workflows/aplicar.yml` también | `npm run check` falla |
| Coherencia offline: todo lo que carga `index.html` y todo sprite que usa `game.js` debe estar en `APP_SHELL` y existir | `tools/buildAppMap.js` | El commit, `npm run check` y la CI fallan con el archivo exacto |
| Parte manual de `docs/MAPA_APP.md` (arquitectura, flujos, reglas) | A mano, cuando cambie la arquitectura | Nada falla: por eso existe la huella de abajo |
| Esta guía (checklist, trampas, deuda, registro) | A mano, al cerrar cada revisión | `npm run map` avisa ⚠️ cuando la huella del runtime ya no coincide con la anotada aquí |

**Huella revisada:** `b8cc82d6b7c4`

> La huella es un hash de los archivos del runtime (`index.html`, `sw.js`,
> `manifest.webmanifest`, `assets/styles.css`, `js/*.js`). Sale en la cabecera
> del bloque automático del mapa. Al terminar una revisión, cópiala aquí y
> añade una fila al registro.

---

## 1. Rutina de revisión

1. `npm run check`. Si falla, eso va primero.
2. Lee el bloque automático del mapa: la tabla de archivos dice qué creció, la deuda editorial dice qué empeoró.
3. Sirve la app (`npm run serve`) y juega una guardia completa en móvil (390×844) y escritorio, sin red una vez instalada.
4. Recorre la checklist de la sección 2 sólo en las áreas que tocó el cambio.
5. Cierra: actualiza la sección 4 (deuda), añade una fila al registro (sección 5) y copia la huella.

## 2. Checklist por área

### Flujo de juego (`js/game.js`)
- [ ] Todo `setTimeout` que pinta usa `later()` (respeta `state.runId`).
- [ ] Toda decisión pasa por `checkAnswer()` o `resolveTimeout()`, que fijan `state.locked`.
- [ ] Una pregunta fallada en un caso multi-pregunta marca `state.decompensated` y la guardia sigue con la siguiente.
- [ ] El botón del feedback dice la verdad (`nextLabel()`): siguiente pregunta, pase de visita, cierre de guardia o siguiente paciente.
- [ ] Modo estudio y `documento_educativo` no mueven monedas, racha ni estadísticas (`isUntimed()`).
- [ ] El repaso espaciado sólo asciende con el caso entero sin fallos (`state.caseHadError`).

### Datos (`data/`, `tools/`)
- [ ] `npm run validate:packs` en verde.
- [ ] Casos nuevos con `display_title` que **no** nombre el diagnóstico si el diagnóstico es la respuesta.
- [ ] `why_not` cubre los distractores de **cada** pregunta (el juego filtra por pregunta; lo que falte, no se muestra).
- [ ] Nada de RDoC/HiTOP en preguntas ni explicaciones (decisión de contenidos para licenciatura).

### Offline y actualización (`sw.js`, `js/boot.js`)
- [ ] Cambió algo del runtime ⇒ subió `CACHE_VERSION`.
- [ ] Archivo nuevo del runtime ⇒ está en `APP_SHELL` y en `RUNTIME_FILES` de `tools/buildAppMap.js`.
- [ ] Una actualización del SW no recarga a mitad de guardia (`PsyBoot.inShift`).

### Rendimiento y animación (`assets/styles.css`)
- [ ] Ningún `filter`, `transform` ni `will-change` sobre `<body>` o `#app`: rompen `position: fixed` de overlays y feedback.
- [ ] Animaciones en bucle sólo con `transform`/`opacity`.
- [ ] Toda animación nueva respeta `@media (prefers-reduced-motion: reduce)`.
- [ ] No hay dos reglas con el mismo selector y `animation:` abreviado peleándose (la última gana y pisa `animation-name`).

### Accesibilidad y móvil
- [ ] Objetivos táctiles ≥ 44 px; sin desbordamiento horizontal en 320 px.
- [ ] Texto secundario con contraste AA (evitar alfa < 0.55 sobre el fondo oscuro).
- [ ] El feedback se anuncia (`role="status"`) y el foco va al botón principal.

### Seguridad
- [ ] Todo texto del dataset pasa por `escapeHtml()` antes de `innerHTML`.
- [ ] Sin `<script>` en línea ni `onclick=` en plantillas: la CSP es `script-src 'self'`.

## 3. Trampas ya pisadas (no repetir)

| Síntoma | Causa | Dónde quedó resuelto |
|---|---|---|
| Panel de feedback "saltaba" o se iba al fondo en los últimos segundos | `filter` animado sobre `<body>` crea un bloque contenedor para `position: fixed` | `.urgency-fx` + `setUrgency()` |
| "Desvanecer" el menú lo hacía reaparecer | Segunda regla `.screen-transition { animation: … }` pisaba `.fade-out` | Bloque único de transiciones al inicio de `styles.css` |
| Sin red en la primera visita, el banco real no volvía nunca | `CaseDB.init()` cacheaba la promesa rechazada | `initPromise.catch(() => initPromise = null)` |
| La app se recargaba sola en la primera visita | `clients.claim()` dispara `controllerchange` también sin controlador previo | `hadController` en `js/boot.js` |
| Enter dos veces saltaba una pregunta | El avance no era idempotente | Guardia `done` en `bindFeedbackControls()` |
| Monedas perdidas comprando pista con el feedback abierto | Ayudas activas tras decidir | `state.locked` |
| Tiempo agotado se saltaba las preguntas restantes del caso y no contaba al paciente | `showTimeoutFeedback()` llamaba a `nextCase()` directo | `resolveTimeout()` → `advanceNext()` |
| "¿Por qué no?" explicaba opciones de otra pregunta | `why_not` del caso mezcla las de todas sus preguntas | `getWhyNotForTask()` |
| Un caso fallado en la pregunta 1 y acertado en la 2 salía del repaso hoy mismo | Ascenso por pregunta, no por caso | `state.caseHadError` |
| "Diagnóstico más probable:" sin datos a la vista | La viñeta iba plegada como si fuera teoría | `metadata.content_kind` e `isTheory()` |
| `cache.addAll()` fallaba entera por una ruta con otro nombre | Lista de `APP_SHELL` escrita a mano | Comprobación de coherencia en `npm run check` |
| Con un modal abierto, el tabulador llegaba al juego de atrás | Nada marcaba el fondo como inactivo | `syncModal()` pone `inert`; Esc pulsa el botón con `data-esc` |

## 4. Deuda conocida (priorizada)

| # | Qué | Por qué importa | Esfuerzo |
|---|---|---|---|
| 4 | Las monedas sólo compran ayudas (pista, vida, tiempo). Una tienda quedó fuera por ahora | Con el precio creciente de las vidas ya hay tensión; falta ver si sobran tras varias guardias | Diseño, medio |
| 5 | `js/game.js` supera las 2 000 líneas | Revisar y probar cuesta cada vez más; candidatos a módulo: repaso espaciado, feedback, HUD | Medio |
| 7 | `assets/sprites/*_out.png` (entrada de `normalize_sprites.py`) se publican sin que el runtime los use | Peso de despliegue, no de carga (no están en la caché) | Bajo |
| 8 | `case_type: "documento_educativo"` soportado pero sin contenido | Código sin uso real | Decidir |
| 9 | Sprite de la Dra. Solis (`assets/sprites/solis_atlas.png`): pelo corto y rasgos que pueden leerse como masculinos. Decidir si se conserva o se dibuja una hoja nueva con las mismas 10 poses (5×2) | Es personaje central y sale en el menú, en los pacientes agitados y en la ronda relámpago | Arte, medio |
| 10 | Arte propio para menús y modales, en el mismo estilo pixel de los personajes. Hoy sólo hay retratos; lo demás son emojis y degradados CSS. Faltan: fondo del menú, iconos (guardia, estudio, monedas, vidas, pista, tiempo, logros) y una ilustración para pase de visita, ronda relámpago, fin de guardia y repaso terminado | Los emojis cambian de aspecto en cada teléfono y desentonan con los sprites | Arte, medio. Cada archivo nuevo va en `APP_SHELL` |

## 5. Registro de revisiones

| Fecha | Huella | Alcance | Resultado |
|---|---|---|---|
| 2026-07-10 | — | Diagnóstico inicial (`docs/REVISION_DIAGNOSTICA_2026-07.md`) | B1–B7 corregidos |
| 2026-10-19 | `160ec91266d3` | Revisión completa: flujo de turno, repaso, SW, animaciones, limpieza de código y repo, creación de este sistema de mapas | Ver sección 3 y commit de la revisión |
| 2026-10-19 | `e09ca31c6514` | EDITAR_JUEGO.md: contenido y casos editables por humanos, aplicados por `tools/editDoc.js` y la acción de GitHub | Primer uso: título neutro para REAL_GEN_DEP_001_A |
| 2026-12-25 | `c421ddbfa79a` | Sprites, carga cognitiva y partida completa en móvil | Paciente según el caso (2 sprites nuevos), viñeta siempre visible, título oculto al decidir, tiempo de lectura, errores sin avance automático. Pendiente de criterio clínico: CLIN_017 pregunta por la conducta y su respuesta no es una conducta |
| 2026-12-25 | `9a8333c15856` | Revisión clínica del banco, 8 casos nuevos (103) y pago por dificultad | 15 casos «difícil» pagan 50 monedas en vez de 25. NEW_016 conserva su texto por decisión editorial: importa reconocer el internamiento, no el marco jurídico |
| 2026-12-25 | `cd69d0a471dd` | Ritmo de la guardia | Una frase tras cada acierto, ronda relámpago tras el pase (40 frases en `EDITAR_JUEGO.md`) y pregunta final del Dr. Celada |
| 2026-12-25 | `acbef71d1d83` | Personajes centrales | Dra. Aguilar (interconsulta: casos difíciles, pistas, rescates) y Dra. Solis (urgencias: pacientes agitados, ronda relámpago); campo «Papel» en `EDITAR_JUEGO.md` |
| 2026-12-25 | `5cf718814654` | Menús y modales sin arte nuevo | Solis celebra el récord; Aguilar presenta los errores y cierra el repaso; foco contenido en el modal y salida con Esc |
| 2026-12-25 | `c4fe07161503` | Títulos de casos | 36 títulos de temario pasan a nombrar al paciente. Se conservan 5 de teoría y EDU_06. El título sólo se ve en el resumen final, junto a la respuesta |
| 2026-12-25 | `08cba812cdd8` | Explicaciones de la segunda pregunta | Las 17 ya tienen `rationale` propio (16 lo tenían; la nota de deuda estaba vencida). 8 abren ahora con el porqué en una frase |
| 2026-12-25 | `1be7c3f11153` | Preguntas de teoría y economía | Leídas las 70: 18 de definición pasan a miniescenas con el apunte cerrado. Vidas a 100, 200, 400 por guardia; rangos a 500, 2 000, 5 000 y 12 000 sin bajar a nadie (`rankFloor`). La correcta no repite posición más de dos veces seguidas |
| 2026-12-25 | `b8cc82d6b7c4` | Precisión en tres explicaciones | SUI_001 (preparativos), DELIR_001 (atención) y SLEEP_001 (recuerdo del sueño) |
