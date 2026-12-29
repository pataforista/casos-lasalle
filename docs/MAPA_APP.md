# Mapa de PsyCase

Este documento tiene dos mitades. La de arriba la escribe una persona y explica
**cómo está pensada** la app: qué pieza hace qué y por qué. La de abajo la
regenera `npm run map` leyendo el código, y dice **dónde está** cada cosa hoy.
Si las dos mitades se contradicen, manda el código, y la mitad manual necesita
una revisión (ver `docs/GUIA_REVISION.md`).

---

## 1. Qué es, en una frase

Una PWA sin dependencias ni build: HTML + CSS + cinco scripts clásicos que se
cargan en orden, un Service Worker para jugar offline y un banco de casos
clínicos en JSON. Abrir `index.html` desde un servidor estático basta.

## 2. Piezas y responsabilidades

```mermaid
graph TD
  HTML[index.html<br/>raíces del DOM + CSP] --> BOOT[js/boot.js<br/>SafeStore · logDebug · errores · registro del SW]
  DOC[EDITAR_JUEGO.md<br/>editable por humanos] -->|npm run apply| CONTENT[js/content.js<br/>GAME_CONFIG · NARRATIVE · BOSS_ROUNDS · ROSTER · RESIDENT_LINES · LIGHTNING · REFLECTIONS]
  DOC -->|título y dificultad| DATA
  BOOT --> CONTENT
  CONTENT --> ECO[js/economy.js<br/>Economy: monedas, XP, logros, récord]
  ECO --> DB[js/caseLoader.js<br/>CaseDB: manifest + packs, filtros]
  DB --> GEN[js/generator.js<br/>Generator: casos sintéticos de respaldo]
  GEN --> GAME[js/game.js<br/>Game: pantallas, turno, feedback, repaso]
  GAME -->|lee| DATA[(data/manifest_v1.json<br/>data/packs/*.json)]
  GAME -->|pinta| CSS[assets/styles.css]
  GAME -->|sprites| SPR[assets/sprites/*_atlas.png]
  SW[sw.js<br/>cache-first shell · SWR datos] -.precachea.-> HTML & DATA & SPR
```

| Módulo | Expone | Depende de | No debe |
|---|---|---|---|
| `boot.js` | `_esc`, `SafeStore`, `logDebug`, `PsyBoot` | nada | conocer la lógica del juego |
| `content.js` | `GAME_CONFIG`, `NARRATIVE`, `BOSS_ROUNDS`, `ROSTER`, `RESIDENT_LINES`, `LIGHTNING`, `REFLECTIONS` | nada | editarse a mano: lo genera `tools/editDoc.js` desde `EDITAR_JUEGO.md` |
| `economy.js` | `Economy` | `localStorage` (clave `psy_miami_save_v2`) | tocar el DOM |
| `caseLoader.js` | `CaseDB.init/pickRandomCase/getPoolSize/hasCase/isReady` | `fetch` | decidir qué hacer si no hay casos |
| `generator.js` | `Generator.createCase(filters)` | nada | usarse si hay casos reales disponibles |
| `game.js` | `Game.init()` (nada más) | todo lo anterior | escribir en `localStorage` sin `SafeStore` |

`game.js` es un IIFE con un objeto `state` privado. Las tablas de diseño
(`GAME_CONFIG`, `NARRATIVE`, `BOSS_ROUNDS`, `ROSTER`, `RESIDENT_LINES`, `LIGHTNING`, `REFLECTIONS`) viven en
`js/content.js`, generado desde `EDITAR_JUEGO.md`; en `game.js` quedan
`MOOD_FRAMES` y `Avatars`, que dependen de la geometría de los sprites.

### EDITAR_JUEGO.md ⇄ juego

`tools/editDoc.js` lee el documento por secciones (marcadas con
`<!-- sección: … -->`), valida cada valor con mensajes en castellano y la línea
exacta, y sólo si todo es correcto escribe `js/content.js`, sube
`CACHE_VERSION`, actualiza `display_title`/`difficulty` en
`data/cases_v1.json` y regenera packs + manifest. Después reescribe el
documento normalizado: las notas con sangría (respuesta esperada, aviso ⚠️ de
título-spoiler) se recalculan. Lo ejecutan el gancho de pre-commit y la acción
`.github/workflows/aplicar.yml` en cada push.

## 3. Raíces del DOM

| Raíz | Contiene | Quién la pinta |
|---|---|---|
| `#hudRoot` | El menú (fuera de partida) o el HUD (en partida) | `renderMenu()`, `renderHUD()` |
| `#caseRoot` | Tarjeta del caso, pregunta, firma y opciones | `renderCase()` |
| `#modalRoot` | Feedback, pase de visita, Game Over, repaso completado | `show*Feedback()`, `showRoundReview()`, `renderGameOver()` |
| `#fxRoot` | Efectos efímeros: destellos, monedas flotantes, banner de racha, logros | `flashScreen()`, `floatReward()`, `showComboBanner()`, `showAchievementToasts()` |
| `.urgency-fx` | Viñeta roja del reloj (sólo opacidad) | clases `hot-zone-active` / `time-critical` en `<body>` vía `setUrgency()` |

## 4. Flujo de pantallas

```mermaid
stateDiagram-v2
  [*] --> Menu
  Menu --> Turno: Iniciar guardia / Modo estudio / Repasar errores
  Turno --> Feedback: respuesta (checkAnswer)
  Turno --> Feedback: reloj a cero (resolveTimeout)
  Feedback --> Turno: quedan preguntas del caso (descompensado si falló)
  Feedback --> Turno: siguiente paciente
  Feedback --> PaseDeVisita: cada GAME_CONFIG.casesPerRound pacientes
  PaseDeVisita --> Turno
  Feedback --> GameOver: vidas = 0
  Turno --> RepasoCompleto: modo repaso sin casos pendientes
  GameOver --> Turno: Nueva guardia
  GameOver --> Menu
  RepasoCompleto --> Menu
  Turno --> Menu: botón 🏠 (en cualquier momento)
```

### Ciclo de una pregunta

1. `nextCase()` elige residente y caso (banco real → reintento sin exclusiones → generador sólo para ese turno).
2. `beginTask()` desbloquea ayudas (`state.locked = false`), calcula el reloj (`prepareTimer()`), pinta HUD y caso y arranca `startTimer()`.
3. El jugador responde → `checkAnswer()` bloquea (`state.locked = true`), puntúa, actualiza repaso y muestra `showSmartFeedback()` tras `modalDelayMs`.
   O se agota el reloj → `resolveTimeout()` hace lo mismo como fallo y muestra `showTimeoutFeedback()`.
4. `bindFeedbackControls()` gestiona "Siguiente" (una sola vez), "Ver explicación" y el auto-avance.
5. `advanceNext()` decide: otra pregunta del mismo caso, pase de visita, Game Over o siguiente paciente.

### Reglas que sostienen el flujo

- **`state.runId`**: cada guardia y cada vuelta al menú lo incrementan. Todo `setTimeout` que pinte algo usa `later()`, que se descarta si la sesión cambió. Sin esto, salir al menú justo tras responder dejaba un feedback flotando sobre el menú.
- **`state.locked`**: una sola decisión por pregunta y ninguna compra después de decidir.
- **`state.caseHadError`**: el repaso espaciado sólo asciende un caso resuelto entero sin fallos.
- **`PsyBoot.inShift`**: una versión nueva del SW no recarga la página a mitad de guardia; espera al menú.

## 5. Datos

- **Fuente editable:** `data/cases_v1.json`.
- **Lo que carga la app:** `data/manifest_v1.json` (índice plano con `case_id`, `pack`, `difficulty`, `educational_level`) + `data/packs/cases_real_v1.json`.
- **Contrato del manifest:** `tools/lib/manifest.js` (`assertLoadable()` reproduce lo que exige `caseLoader.js`).
- **Campos que el juego usa de un caso:** `case_id`, `display_title` (o `title`), `case_type`, `difficulty`, `educational_level`, `metadata.is_real_data`, `source_chunks[].text_content`, `tasks[]` (`instruction`/`question`, `expected_answer`, `distractors`, `rationale` opcional), `explanation` (`rationale`, `take_home`, `why_not[]`).
- `why_not` se filtra por pregunta: sólo se muestran las entradas cuyas `option` coinciden con los distractores de la pregunta en pantalla.

## 6. Persistencia

| Clave | Módulo | Contenido |
|---|---|---|
| `psy_miami_save_v2` | `economy.js` | monedas, XP, logros, récord, contadores de carrera |
| `psycase_failed_cases` | `game.js` | `[{caseId, level, nextReview}]` del repaso espaciado (0 → +24 h → +72 h → borrado) |
| `psy_pref_sound`, `psy_pref_autoadvance` | `game.js` | preferencias |

Todas pasan por `SafeStore` (o por `try/catch` en `economy.js`): sin almacenamiento la app se juega igual, sólo no recuerda.

## 7. Offline y actualizaciones

- `sw.js` precachea `APP_SHELL` en `install`. **Si una ruta de esa lista no existe, la instalación entera falla**: por eso `npm run check` lo verifica.
- App shell: cache-first; navegaciones ignoran la query y caen a `index.html` sin red.
- `/data/*` y Google Fonts: stale-while-revalidate.
- Cambiar código del runtime ⇒ subir `CACHE_VERSION`.

---

## 8. Estado actual (automático)

<!-- AUTO:START -->
> Bloque generado por `npm run map`. No lo edites a mano: se sobrescribe.

**Huella del runtime:** `7d46b603a445` · **CACHE_VERSION:** `psycase-v1.17.1`

### Archivos del runtime

| Archivo | Líneas | KB |
|---|---|---|
| `index.html` | 75 | 3.5 |
| `sw.js` | 159 | 5.3 |
| `manifest.webmanifest` | 41 | 0.9 |
| `assets/styles.css` | 2755 | 68.0 |
| `js/boot.js` | 115 | 4.2 |
| `js/caseLoader.js` | 175 | 5.5 |
| `js/content.js` | 447 | 13.6 |
| `js/economy.js` | 169 | 6.4 |
| `js/game.js` | 2371 | 99.2 |
| `js/generator.js` | 756 | 58.9 |

### Índice de símbolos

Nivel superior y funciones internas de cada módulo, con su línea. Úsalo para saltar directo al código (`archivo:línea`).

<details><summary><code>js/boot.js</code> · 5 símbolos</summary>

- `js/boot.js:12` `_esc()`
- `js/boot.js:18` `SafeStore`
- `js/boot.js:38` `_isLocal`
- `js/boot.js:40` `logDebug()`
- `js/boot.js:80` `PsyBoot`

</details>

<details><summary><code>js/caseLoader.js</code> · 9 símbolos</summary>

- `js/caseLoader.js:7` `CaseDB`
- `js/caseLoader.js:8` ↳ `CONFIG`
- `js/caseLoader.js:19` ↳ `init()`
- `js/caseLoader.js:48` ↳ `loadPack()`
- `js/caseLoader.js:86` ↳ `isRealEntry()`
- `js/caseLoader.js:90` ↳ `filterPool()`
- `js/caseLoader.js:112` ↳ `pickRandomCase()`
- `js/caseLoader.js:153` ↳ `getPoolSize()`
- `js/caseLoader.js:160` ↳ `hasCase()`

</details>

<details><summary><code>js/content.js</code> · 7 símbolos</summary>

- `js/content.js:8` `GAME_CONFIG`
- `js/content.js:44` `NARRATIVE`
- `js/content.js:55` `BOSS_ROUNDS`
- `js/content.js:110` `ROSTER`
- `js/content.js:163` `RESIDENT_LINES`
- `js/content.js:272` `LIGHTNING`
- `js/content.js:439` `REFLECTIONS`

</details>

<details><summary><code>js/economy.js</code> · 8 símbolos</summary>

- `js/economy.js:1` `Economy`
- `js/economy.js:2` ↳ `STORAGE_KEY`
- `js/economy.js:23` ↳ `RANKS`
- `js/economy.js:24` ↳ `OLD_RANK_XP`
- `js/economy.js:29` ↳ `num()`
- `js/economy.js:33` ↳ `load()`
- `js/economy.js:55` ↳ `save()`
- `js/economy.js:63` ↳ `ACHIEVEMENTS`

</details>

<details><summary><code>js/game.js</code> · 102 símbolos</summary>

- `js/game.js:7` `_lineMemory`
- `js/game.js:8` `pickLine()`
- `js/game.js:19` `SPRITE_COLS`
- `js/game.js:20` `SPRITE_ROWS`
- `js/game.js:24` `MOOD_FRAMES`
- `js/game.js:39` `PATIENT_SPRITES`
- `js/game.js:48` `Avatars`
- `js/game.js:112` `Game`
- `js/game.js:168` ↳ `newShift()`
- `js/game.js:175` ↳ `later()`
- `js/game.js:180` ↳ `setUrgency()`
- `js/game.js:186` ↳ `stopTurnFx()`
- `js/game.js:193` ↳ `ScreenManager`
- `js/game.js:215` ↳ `escapeHtml()`
- `js/game.js:227` ↳ `FAILED_KEY`
- `js/game.js:228` ↳ `REVIEW_DELAYS_MS`
- `js/game.js:229` ↳ `MASTERY_LEVEL`
- `js/game.js:231` ↳ `getFailedCases()`
- `js/game.js:253` ↳ `storeFailedCases()`
- `js/game.js:257` ↳ `getDueFailedCases()`
- `js/game.js:265` ↳ `pruneFailedCases()`
- `js/game.js:272` ↳ `saveFailedCase()`
- `js/game.js:287` ↳ `promoteFailedCase()`
- `js/game.js:303` ↳ `SENTENCE_RE`
- `js/game.js:304` ↳ `ABBREV_RE`
- `js/game.js:306` ↳ `getBriefFeedback()`
- `js/game.js:319` ↳ `getWhyNotForTask()`
- `js/game.js:326` ↳ `getExplanationPayload()`
- `js/game.js:345` ↳ `getCaseTitle()`
- `js/game.js:349` ↳ `normalizeCaseText()`
- `js/game.js:355` ↳ `getStreakMultiplier()`
- `js/game.js:360` ↳ `getMultiplierLabel()`
- `js/game.js:368` ↳ `isUntimed()`
- `js/game.js:374` ↳ `getSpeedInfo()`
- `js/game.js:384` ↳ `formatMultiplier()`
- `js/game.js:392` ↳ `byRole()`
- `js/game.js:396` ↳ `pickResident()`
- `js/game.js:407` ↳ `ROLE_LABELS`
- `js/game.js:410` ↳ `quoteHtml()`
- `js/game.js:415` ↳ `countWords()`
- `js/game.js:422` ↳ `isTheory()`
- `js/game.js:428` ↳ `isBossQuestion()`
- `js/game.js:434` ↳ `splitPrompt()`
- `js/game.js:444` ↳ `getCaseText()`
- `js/game.js:450` ↳ `refersToText()`
- `js/game.js:455` ↳ `isHardCase()`
- `js/game.js:461` ↳ `getReadingBonus()`
- `js/game.js:471` ↳ `isSignUnlocked()`
- `js/game.js:478` ↳ `voiceHtml()`
- `js/game.js:493` ↳ `syncModal()`
- `js/game.js:509` ↳ `getResidentPresentLine()`
- `js/game.js:520` ↳ `BOSS_STATES`
- `js/game.js:531` ↳ `getBossState()`
- `js/game.js:535` ↳ `getBossStatus()`
- `js/game.js:540` ↳ `withTransition()`
- `js/game.js:548` ↳ `flashScreen()`
- `js/game.js:560` ↳ `shakeScreen()`
- `js/game.js:572` ↳ `floatReward()`
- `js/game.js:583` ↳ `showComboBanner()`
- `js/game.js:596` ↳ `showAchievementToasts()`
- `js/game.js:618` ↳ `pushAchievements()`
- `js/game.js:625` ↳ `renderMenu()`
- `js/game.js:819` ↳ `renderGameOver()`
- `js/game.js:940` ↳ `showReviewSuccess()`
- `js/game.js:965` ↳ `ensureCasesLoaded()`
- `js/game.js:978` ↳ `startTurn()`
- `js/game.js:1029` ↳ `renderHUD()`
- `js/game.js:1235` ↳ `useHint()`
- `js/game.js:1257` ↳ `lifeCost()`
- `js/game.js:1261` ↳ `buyLife()`
- `js/game.js:1269` ↳ `buyTime()`
- `js/game.js:1281` ↳ `pickTask()`
- `js/game.js:1299` ↳ `getPatientEcgClass()`
- `js/game.js:1322` ↳ `renderCase()`
- `js/game.js:1461` ↳ `toggleSign()`
- `js/game.js:1478` ↳ `beginTask()`
- `js/game.js:1500` ↳ `prepareTimer()`
- `js/game.js:1510` ↳ `startTimer()`
- `js/game.js:1569` ↳ `resolveTimeout()`
- `js/game.js:1605` ↳ `hasMoreTasks()`
- `js/game.js:1611` ↳ `recordMistake()`
- `js/game.js:1621` ↳ `nextCase()`
- `js/game.js:1692` ↳ `advanceNext()`
- `js/game.js:1718` ↳ `showRoundReview()`
- `js/game.js:1800` ↳ `bindContinue()`
- `js/game.js:1813` ↳ `shuffled()`
- `js/game.js:1824` ↳ `pickFlashItems()`
- `js/game.js:1840` ↳ `startLightning()`
- `js/game.js:1923` ↳ `bindFeedbackControls()`
- `js/game.js:1974` ↳ `feedbackFace()`
- `js/game.js:1981` ↳ `renderExpandedFeedback()`
- `js/game.js:1999` ↳ `showSmartFeedback()`
- `js/game.js:2084` ↳ `consequenceHtml()`
- `js/game.js:2096` ↳ `nextLabel()`
- `js/game.js:2103` ↳ `showTimeoutFeedback()`
- `js/game.js:2140` ↳ `handleDeath()`
- `js/game.js:2147` ↳ `checkAnswer()`
- `js/game.js:2270` ↳ `onVisibilityChange()`
- `js/game.js:2279` ↳ `init()`
- `js/game.js:2327` ↳ `playSequence()`
- `js/game.js:2333` ↳ `ensureAudio()`
- `js/game.js:2347` ↳ `playTone()`

</details>

<details><summary><code>js/generator.js</code> · 9 símbolos</summary>

- `js/generator.js:14` `Generator`
- `js/generator.js:15` ↳ `NAMES`
- `js/generator.js:16` ↳ `LAST_NAMES`
- `js/generator.js:18` ↳ `AGES`
- `js/generator.js:19` ↳ `CONTEXTS`
- `js/generator.js:28` ↳ `SYMPTOM_MODULES`
- `js/generator.js:687` ↳ `getRandom()`
- `js/generator.js:689` ↳ `shuffle()`
- `js/generator.js:698` ↳ `createCase()`

</details>

### Caché offline (APP_SHELL de `sw.js`)

`./` · `./index.html` · `./manifest.webmanifest` · `./assets/styles.css` · `./js/boot.js` · `./js/content.js` · `./js/economy.js` · `./js/caseLoader.js` · `./js/generator.js` · `./js/game.js` · `./assets/icons/icon-192.png` · `./assets/icons/icon-512.png` · `./data/manifest_v1.json` · `./data/packs/cases_real_v1.json` · `./assets/sprites/aguilar_atlas.png` · `./assets/sprites/castaneda_atlas.png` · `./assets/sprites/celada_atlas.png` · `./assets/sprites/ferrer_atlas.png` · `./assets/sprites/herrera_atlas.png` · `./assets/sprites/mendoza_atlas.png` · `./assets/sprites/rios_atlas.png` · `./assets/sprites/solis_atlas.png` · `./assets/sprites/valdez_atlas.png` · `./assets/sprites/pac1_atlas.png` · `./assets/sprites/pac2_atlas.png` · `./assets/sprites/pac3_atlas.png` · `./assets/sprites/pac4_atlas.png` · `./assets/sprites/pac5_atlas.png` · `./assets/ui/menu_bg.png` · `./assets/ui/modal_pase_visita.png` · `./assets/ui/modal_ronda_relampago.png` · `./assets/ui/modal_fin_guardia.png` · `./assets/ui/modal_repaso.png` · `./assets/ui/icon_guardia.png` · `./assets/ui/icon_estudio.png` · `./assets/ui/icon_monedas.png` · `./assets/ui/icon_vidas.png` · `./assets/ui/icon_pista.png` · `./assets/ui/icon_tiempo.png` · `./assets/ui/icon_logros.png` · `./assets/ui/icon_repaso.png`

### Claves de almacenamiento local

`psy_miami_save_v2` · `psy_pref_autoadvance` · `psy_pref_sound` · `psycase_failed_cases`

### Banco de casos

103 casos en `data/packs/cases_real_v1.json` · 17 con varias preguntas · 120 preguntas en total.

| Nivel · dificultad | Casos |
|---|---|
| especialidad · media | 5 |
| licenciatura · dificil | 15 |
| licenciatura · facil | 27 |
| licenciatura · media | 56 |

| Prefijo de case_id | Casos |
|---|---|
| `CLIN_` | 20 |
| `EDU_` | 17 |
| `HOSP_` | 21 |
| `NEW_` | 16 |
| `REAL_` | 29 |

Deuda editorial medida automáticamente:

- Casos sin `display_title` neutro: **33**
- Preguntas con `rationale` propio: **17/120** (el resto usa el del caso)
- Casos `documento_educativo`: **0** (el código los soporta: sin reloj, ECG plano)

### Coherencia

- ✅ APP_SHELL, scripts de index.html, sprites y manifest coherentes.
- ⚠️ Clases CSS sin uso aparente (8): `.achievement-badge` `.achievement-list` `.badge` `.caseAside` `.caseHeader-meta` `.feedback-icon` `.game-over-mark` `.narrative-title`
<!-- AUTO:END -->
