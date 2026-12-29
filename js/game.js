"use strict";

// GAME_CONFIG, NARRATIVE, BOSS_ROUNDS, ROSTER y RESIDENT_LINES viven en
// js/content.js, que se genera desde EDITAR_JUEGO.md (npm run apply).

// Anti-repetición: recuerda la última frase usada por pool
const _lineMemory = {};
function pickLine(poolName) {
  const pool = RESIDENT_LINES[poolName] || [];
  if (!pool.length) return "";
  let idx = Math.floor(Math.random() * pool.length);
  if (pool.length > 1 && idx === _lineMemory[poolName]) idx = (idx + 1) % pool.length;
  _lineMemory[poolName] = idx;
  return pool[idx];
}

// Geometría de las sprite sheets normalizadas (tools/normalize_sprites.py):
// rejilla fija de 5x2 con celdas cuadradas y la cabeza centrada en cada una.
const SPRITE_COLS = 5;
const SPRITE_ROWS = 2;

// Índice de cada ánimo en la hoja, en el mismo orden fila por fila con el que
// la escribe la herramienta de normalización.
const MOOD_FRAMES = {
  normal: 0,
  speaking: 1,
  thinking: 2,
  ok: 3,
  streak: 4,
  worried: 5,
  shock: 6,
  exhausted: 7,
  surprised: 8,
  angry: 9
};

// Quién es el paciente lo dice el caso (campo `patient` en data/), no el azar:
// con un hash del identificador una adolescente podía salir como anciana.
const PATIENT_SPRITES = {
  joven: "pac1_atlas.png",
  nino: "pac1_atlas.png",
  anciana: "pac2_atlas.png",
  hombre: "pac3_atlas.png",
  mujer: "pac4_atlas.png",
  anciano: "pac5_atlas.png"
};

const Avatars = {
  // Recorta una pose de la hoja normalizada. Como la rejilla es exacta
  // (celdas cuadradas de 5x2), basta aritmética de porcentajes: no hay
  // ajustes manuales de encuadre y la cara siempre queda centrada.
  _generate(spritePath, mood, animation, tone) {
    const frame = MOOD_FRAMES[mood] !== undefined ? MOOD_FRAMES[mood] : 0;
    const col = frame % SPRITE_COLS;
    const row = Math.floor(frame / SPRITE_COLS);

    const pctX = (col / (SPRITE_COLS - 1)) * 100;
    const pctY = (row / (SPRITE_ROWS - 1)) * 100;

    return `
      <div class="kawaii-avatar kawaii-avatar--${tone || "resident"} ${animation ? animation : ''}">
        <div class="sprite-frame" style="
          background-image: url('assets/sprites/${spritePath}');
          background-size: ${SPRITE_COLS * 100}% ${SPRITE_ROWS * 100}%;
          background-position: ${pctX}% ${pctY}%;
        "></div>
      </div>
    `;
  },

  // Cambia la pose de un avatar ya pintado sin rehacer el HUD entero. Lo usa
  // el reloj para que el residente se preocupe cuando queda poco tiempo:
  // volver a pintar todo el HUD diez veces por segundo sería absurdo.
  setMood(container, mood) {
    const frame = container && container.querySelector(".sprite-frame");
    if (!frame) return;
    const idx = MOOD_FRAMES[mood] !== undefined ? MOOD_FRAMES[mood] : 0;
    const col = idx % SPRITE_COLS;
    const row = Math.floor(idx / SPRITE_COLS);
    frame.style.backgroundPosition =
      `${(col / (SPRITE_COLS - 1)) * 100}% ${(row / (SPRITE_ROWS - 1)) * 100}%`;
  },

  resident(name, mood = "normal") {
    const res = ROSTER.find(r => r.name === name) || ROSTER[0];
    const anim = (mood === "ok" || mood === "streak") ? "bounce" : ((mood === "shock" || mood === "angry") ? "shake" : "");
    return this._generate(res.sprite, mood, anim, "resident");
  },

  boss(mood = "normal") {
    const anim = mood === "angry" ? "shake" : "";
    return this._generate("celada_atlas.png", mood, anim, "boss");
  },

  // El retrato sigue al ritmo del monitor: rojo si va acelerado, azul frío si
  // está hipoactivo, neutro si nada urge. `mood` fuerza una pose (la reacción
  // a tu decisión).
  patient(patient, ecgClass, mood) {
    const kind = patient?.sprite;
    let pose = "normal";
    let tone = "patient";
    if (ecgClass === "tachy") { pose = "worried"; tone = "patient-tachy"; }
    else if (ecgClass === "brady") { pose = "exhausted"; tone = "patient-brady"; }
    if (mood) pose = mood;
    const anim = pose === "shock" ? "shake" : (pose === "ok" || pose === "streak") ? "bounce" : "";
    const size = kind === "nino" ? "kawaii-avatar--child" : "";
    return this._generate(PATIENT_SPRITES[kind] || PATIENT_SPRITES.hombre, pose, `${anim} ${size}`, tone);
  }
};


const Game = (() => {
  const state = {
    lives: GAME_CONFIG.maxLives,
    timeLeft: GAME_CONFIG.baseTurnSeconds,
    timer: null,
    timerStart: 0,
    current: null,
    currentTaskIndex: 0,
    studyMode: false,
    reviewMode: false,
    autoAdvance: SafeStore.get('psy_pref_autoadvance') !== 'false',
    soundEnabled: SafeStore.get('psy_pref_sound') !== 'false',
    solvedCasesCount: 0,
    filters: {
      difficulty: ""
    },
    resident: ROSTER[0],
    turnSeconds: GAME_CONFIG.baseTurnSeconds, // Dinámico
    casesReady: false,
    streak: 0,
    maxStreak: 0,
    recentCases: [],
    recentFeedbackTimer: null,
    residentMood: "normal",
    // null = usa el estado derivado de BOSS_STATES. Sólo se fija a mano para
    // una reacción puntual (el enojo justo después de un error) que la tabla,
    // que sólo mira vidas y racha, no sabría representar.
    bossMood: null,
    hintUsedInTurn: false,
    justRescued: false,
    failedCaseIds: [],
    decompensated: false,
    // La pregunta ya se decidió (respuesta o reloj agotado). Bloquea las
    // ayudas de pago: antes se podía comprar una pista o +30s con el
    // feedback ya en pantalla y las monedas se iban a la basura.
    locked: false,
    // Hubo algún fallo en alguna tarea del caso actual. El repaso espaciado
    // sólo asciende un caso resuelto entero sin errores.
    caseHadError: false,
    // Contador de sesión: cada guardia y cada vuelta al menú lo incrementan.
    // Los setTimeout diferidos comprueban que sigue siendo el suyo antes de
    // pintar nada (si no, un feedback podía aparecer encima del menú).
    runId: 0,
    exitArmed: false,
    // Último reloj anunciado, para avisar cuando la racha lo acorta.
    lastTurnSeconds: GAME_CONFIG.baseTurnSeconds,
    // Apuesta clínica del turno actual: firmar la nota dobla lo que ganas y
    // añade una multa si te equivocas. Se reinicia en cada pregunta.
    signed: false,
    lastReward: null,
    // Bloque de 5 pacientes que cierra con el pase de visita del adscrito.
    round: { answered: 0, correct: 0, coins: 0, index: 1 },
    // Acumulado de toda la guardia, para el resumen final.
    shift: newShift()
  };

  function newShift() {
    return { answered: 0, correct: 0, coins: 0, cases: 0, fast: 0, signed: 0, livesBought: 0, mistakes: [] };
  }

  const $ = (sel) => document.querySelector(sel);

  // Programa un callback sólo válido para la sesión actual (ver state.runId).
  function later(fn, ms) {
    const run = state.runId;
    return setTimeout(() => { if (run === state.runId) fn(); }, ms);
  }

  function setUrgency(hot, critical) {
    document.body.classList.toggle("hot-zone-active", !!hot);
    document.body.classList.toggle("time-critical", !!critical);
  }

  // Detiene todo lo que corre durante un turno: reloj, auto-avance y efectos.
  function stopTurnFx() {
    clearInterval(state.timer);
    clearTimeout(state.recentFeedbackTimer);
    setUrgency(false, false);
  }

  // --- SCREEN MANAGER ---
  const ScreenManager = {
    showMenu() {
      state.runId++;
      state.exitArmed = false;
      stopTurnFx();
      PsyBoot.inShift = false;
      // Si llegó una versión nueva durante la guardia, éste es el momento de
      // aplicarla: el jugador ya no pierde nada.
      PsyBoot.applyPendingUpdate();

      $("#hudRoot").innerHTML = "";
      $("#caseRoot").innerHTML = "";
      $("#modalRoot").innerHTML = "";
      $("#fxRoot").innerHTML = "";

      // El menú se pinta en hudRoot, que hace de contenedor principal.
      renderMenu();
      $("#hudRoot").classList.remove("fade-out");
      $("#hudRoot").classList.add("fade-in", "screen-transition");
    }
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // --- REPASO ESPACIADO ---
  // Cada caso fallado guarda un nivel de maestría: 0 (repasar ya) → 1 (+24 h)
  // → 2 (+72 h) → borrado al tercer acierto espaciado.
  const FAILED_KEY = "psycase_failed_cases";
  const REVIEW_DELAYS_MS = [0, 24 * 3600 * 1000, 72 * 3600 * 1000];
  const MASTERY_LEVEL = 3;

  function getFailedCases() {
    try {
      const raw = JSON.parse(SafeStore.get(FAILED_KEY, "[]"));
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(item => (item !== null && typeof item === "object") || typeof item === "string")
        .map(item => {
          if (typeof item === "string") {
            return { caseId: item, level: 0, nextReview: 0 };
          }
          return {
            caseId: typeof item.caseId === "string" ? item.caseId : "",
            level: Number.isFinite(item.level) ? item.level : 0,
            nextReview: Number.isFinite(item.nextReview) ? item.nextReview : 0
          };
        })
        .filter(item => item.caseId.length > 0);
    } catch (e) {
      return [];
    }
  }

  function storeFailedCases(list) {
    SafeStore.set(FAILED_KEY, JSON.stringify(list));
  }

  function getDueFailedCases() {
    const now = Date.now();
    return getFailedCases().filter(item => !item.nextReview || item.nextReview <= now);
  }

  // Quita del repaso los casos que ya no existen en el banco. Sin esto, un
  // caso retirado del dataset quedaba "listo para repasar" para siempre: el
  // menú prometía N casos y el repaso terminaba al instante.
  function pruneFailedCases() {
    if (!CaseDB.isReady()) return;
    const list = getFailedCases();
    const kept = list.filter(item => CaseDB.hasCase(item.caseId));
    if (kept.length !== list.length) storeFailedCases(kept);
  }

  function saveFailedCase(caseId) {
    // Todos los casos del banco entran al repaso; sólo se excluyen los sintéticos del generador.
    if (!caseId || caseId.startsWith("MODULAR_")) return;
    const failed = getFailedCases();
    const existing = failed.find(item => item.caseId === caseId);
    if (!existing) {
      failed.push({ caseId, level: 0, nextReview: Date.now() });
    } else {
      // Volver a fallar reinicia la maestría y lo deja listo de inmediato.
      existing.level = 0;
      existing.nextReview = Date.now();
    }
    storeFailedCases(failed);
  }

  function promoteFailedCase(caseId) {
    if (!caseId) return;
    const failed = getFailedCases();
    const idx = failed.findIndex(item => item.caseId === caseId);
    if (idx === -1) return;
    const item = failed[idx];
    item.level = (item.level || 0) + 1;
    if (item.level >= MASTERY_LEVEL) {
      failed.splice(idx, 1);
    } else {
      item.nextReview = Date.now() + REVIEW_DELAYS_MS[item.level];
    }
    storeFailedCases(failed);
  }

  // Separador de oraciones que no corta en decimales ("0.6-1.2 mEq/L")
  const SENTENCE_RE = /(?:[^.!?]|[.!?](?=\d))+(?:[.!?]+|$)/g;
  const ABBREV_RE = /(?:^|[\s(])(?:ej|p|vs|Dr|aprox|etc)\.$/i;

  function getBriefFeedback(caseObj, task) {
    const rationale = task?.rationale || caseObj?.explanation?.rationale || "";
    if (!rationale) return "Evalúa el riesgo inmediato y prioriza lo defendible.";
    const sentences = rationale.match(SENTENCE_RE);
    // "p. ej." y similares no terminan la frase.
    let first = sentences ? sentences[0] : "";
    for (let i = 1; sentences && i < sentences.length && ABBREV_RE.test(first); i++) first += sentences[i];
    return first ? first.trim() : rationale.slice(0, 160) + "…";
  }

  // En los casos multi-tarea, why_not mezcla los distractores de todas las
  // preguntas. Mostrarlo entero en la pregunta 2 explicaba opciones que el
  // jugador nunca vio. Se queda sólo con las de la pregunta en pantalla.
  function getWhyNotForTask(caseObj, task) {
    const whyNot = Array.isArray(caseObj?.explanation?.why_not) ? caseObj.explanation.why_not : [];
    const shown = new Set((Array.isArray(task?.distractors) ? task.distractors : []).map(normalizeCaseText));
    if (!shown.size) return whyNot;
    return whyNot.filter(item => shown.has(normalizeCaseText(item.option || "")));
  }

  function getExplanationPayload(caseObj, task, selectedText, ok) {
    const explanation = caseObj?.explanation || {};
    // Una tarea con rationale propio manda sobre el del caso (que suele
    // explicar la primera pregunta).
    const rationale = String(task?.rationale || explanation.rationale || "").trim();
    const takeHome = String(explanation.take_home || "").trim();
    const whyNot = getWhyNotForTask(caseObj, task);
    let reason = "";

    if (!ok && selectedText) {
      const cleanSelected = normalizeCaseText(selectedText);
      const match = whyNot.find(item => normalizeCaseText(item.option || "") === cleanSelected);
      reason = String(match?.reason || "").trim();
    }
    // Tras un acierto basta una frase: el resto está en «Ver explicación».
    // Tras un error se lee completo por qué falló la opción elegida.
    return { reason: reason || getBriefFeedback(caseObj, task), rationale, takeHome, isSpecific: !!reason };
  }

  function getCaseTitle(caseObj) {
    return String(caseObj?.display_title || caseObj?.title || "Caso clínico");
  }

  function normalizeCaseText(text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  }

  // El multiplicador sube en escalones de racha. Se calcula para la racha que
  // tendrás DESPUÉS de acertar, que es la que realmente se paga.
  function getStreakMultiplier(streak) {
    const steps = Math.floor(Math.max(0, streak) / GAME_CONFIG.streakStep);
    return Math.min(GAME_CONFIG.maxMultiplier, 1 + steps * 0.5);
  }

  function getMultiplierLabel(mult) {
    if (mult >= 3) return "LEYENDA DE GUARDIA";
    if (mult >= 2.5) return "INTRATABLE";
    if (mult >= 2) return "IMPARABLE";
    if (mult >= 1.5) return "EN RITMO";
    return "";
  }

  function isUntimed() {
    return state.studyMode || state.current?.case_type === "documento_educativo";
  }

  // Cuánto queda del reloj en el instante de responder. El tiempo dejó de ser
  // sólo una amenaza: ahora también es dinero.
  function getSpeedInfo() {
    if (isUntimed() || !state.turnSeconds) return { ratio: 0, coins: 0, fast: false };
    const ratio = Math.max(0, Math.min(1, state.timeLeft / state.turnSeconds));
    return {
      ratio,
      coins: Math.round(ratio * GAME_CONFIG.speedBonusMax),
      fast: ratio >= GAME_CONFIG.fastThreshold
    };
  }

  function formatMultiplier(mult) {
    return "×" + (Number.isInteger(mult) ? mult.toFixed(0) : mult.toFixed(1));
  }

  // Residente aleatorio evitando repetir el del caso anterior
  // Dos voces centrales con papel fijo: interconsulta (casos difíciles, pistas
  // y rescates) y urgencias (pacientes agitados y ronda relámpago). El resto
  // del equipo se reparte los demás casos.
  function byRole(role) {
    return ROSTER.find(r => r.role === role) || ROSTER[0];
  }

  function pickResident(c) {
    if (isHardCase(c)) return byRole("interconsulta");
    if (getPatientEcgClass(c) === "tachy") return byRole("urgencias");
    // También toman casos comunes: en total, cerca de la mitad de la guardia.
    const central = Math.random() < 0.35;
    const candidates = ROSTER.filter(r => !!r.role === central && r.name !== state.resident?.name);
    return candidates[Math.floor(Math.random() * candidates.length)] || ROSTER[0];
  }

  let lastOkSpots = []; // posición de la correcta en las dos últimas preguntas

  const ROLE_LABELS = { urgencias: "Urgencias", interconsulta: "Interconsulta" };
  const fullName = (r) => `${r.title} ${r.name}`;

  function quoteHtml(res, line) {
    return `<strong>${escapeHtml(fullName(res))}:</strong> “${escapeHtml(line)}”`;
  }

  // --- LECTURA ---
  function countWords(text) {
    const t = normalizeCaseText(text);
    return t ? t.split(" ").length : 0;
  }

  // Sólo las viñetas describen al paciente. Los textos marcados como teoría
  // explican el tema (y suelen contener la respuesta): son consulta opcional.
  function isTheory(c) {
    return c?.metadata?.content_kind === "teoria";
  }

  // Sin paciente concreto ("¿qué define al TAG?") quien pregunta es el
  // adscrito: así ninguna pregunta se queda sin rostro ni finge un enfermo.
  function isBossQuestion(c) {
    return !c?.patient && isTheory(c);
  }

  // Separa el relato de lo que se pregunta. Leer un solo bloque en negritas
  // obligaba a buscar la pregunta con el reloj corriendo.
  function splitPrompt(text) {
    const clean = normalizeCaseText(text);
    const i = clean.lastIndexOf("¿");
    if (i <= 0) return { story: "", ask: clean };
    const before = clean.slice(0, i).trim();
    // "Con 2 meses de evolución, ¿qué…?" es una sola frase: no se parte.
    if (!/[.!?:)'"]$/.test(before)) return { story: "", ask: clean };
    return { story: before, ask: clean.slice(i) };
  }

  function getCaseText(c) {
    const sources = Array.isArray(c?.source_chunks) ? c.source_chunks : [];
    return sources.map(x => normalizeCaseText(x.text_content)).filter(Boolean).join(" ");
  }

  // La pregunta alude al texto: entonces la teoría deja de ser opcional.
  function refersToText(question) {
    return /\b(texto|lectura|fragmento|mencionad[oa]s?|descrit[oa]s?)\b/i.test(question);
  }

  // Difícil = específica, más propia de R1 que de pregrado: paga más.
  function isHardCase(c) {
    return c?.difficulty === "dificil";
  }

  // Segundos extra por leer. El reloj mide la decisión, no la velocidad de
  // lectura: 45 s alcanzan para unas 60 palabras y hay casos de más de 130.
  function getReadingBonus(c, task) {
    const question = task.question || task.instruction;
    let words = countWords(question) + countWords(task.expected_answer) +
      (task.distractors || []).reduce((n, d) => n + countWords(d), 0);
    if (!isTheory(c) || refersToText(question)) words += countWords(getCaseText(c));
    return Math.min(30, Math.max(0, Math.ceil((words - 60) / 3.5)));
  }

  // Firmar es la mecánica más exigente: se presenta cuando ya se domina lo
  // básico (3 pacientes) o si el jugador ya terminó alguna guardia.
  function isSignUnlocked() {
    return state.shift.cases >= 3 || Economy.getStats().gamesPlayed > 0;
  }

  // Frase con la que el residente presenta el caso (según el "ritmo" del paciente).
  // A veces usa su frase personal para que cada residente tenga voz propia.
  // Una de las dos voces centrales, con su retrato, dentro de un modal.
  function voiceHtml(role, mood, pool, note = "") {
    const res = byRole(role);
    return `
      <div class="voice-line">
        <div class="avatar">${Avatars.resident(res.name, mood)}</div>
        <div>
          <div>${quoteHtml(res, pickLine(pool))}</div>
          ${note ? `<small>${note}</small>` : ""}
        </div>
      </div>`;
  }

  // Mientras hay un modal abierto, lo de atrás queda inerte: ni el tabulador
  // ni el lector de pantalla se salen de él. El foco va a la tarjeta y no a un
  // botón, para que Enter o Espacio no respondan sin querer.
  function syncModal() {
    const modal = document.querySelector("#modalRoot > .modal");
    $("#hudRoot").inert = !!modal;
    $("#caseRoot").inert = !!modal;
    if (!modal) return;
    const card = modal.querySelector(".modalCard");
    const title = modal.querySelector(".round-title, .hero-title, .flash-score");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("aria-label", title ? title.textContent.trim() : "Ronda relámpago");
    if (!modal.contains(document.activeElement)) {
      card.tabIndex = -1;
      card.focus({ preventScroll: true });
    }
  }

  function getResidentPresentLine(ecgClass) {
    if (state.resident?.signature && Math.random() < 0.25) return state.resident.signature;
    if (isHardCase(state.current)) return pickLine("presentHard");
    if (ecgClass === "tachy") return pickLine("presentTachy");
    if (ecgClass === "brady") return pickLine("presentBrady");
    return pickLine("presentNormal");
  }

  // Estado del jefe: evalúa resultados — rachas altas ganan elogio, vidas bajas ganan tensión.
  // La etiqueta y el retrato salen de la misma tabla para que nunca se
  // contradigan: antes el texto tenía seis estados y la cara sólo dos.
  const BOSS_STATES = [
    { when: () => state.studyMode,      label: "EDUCANDO",      mood: "speaking" },
    { when: () => state.lives <= 1,     label: "¡FURIOSO!",     mood: "angry"    },
    { when: () => state.streak >= 8,    label: "IMPRESIONADO",  mood: "streak"   },
    { when: () => state.streak >= 5,    label: "ASINTIENDO",    mood: "ok"       },
    { when: () => state.decompensated,  label: "ALERTA",        mood: "surprised"},
    { when: () => state.lives === 2,    label: "TENSO",         mood: "worried"  },
    { when: () => state.shift.cases >= 15, label: "CANSADO",     mood: "exhausted" },
    { when: () => true,                 label: "VIGILANDO",     mood: "normal"   }
  ];

  function getBossState() {
    return BOSS_STATES.find(s => s.when()) || BOSS_STATES[BOSS_STATES.length - 1];
  }

  function getBossStatus() {
    return getBossState().label;
  }

  // --- RENDERERS & FX ---
  function withTransition(callback) {
    if (document.startViewTransition) {
      document.startViewTransition(callback);
    } else {
      callback();
    }
  }

  function flashScreen(isCorrect) {
    const root = $("#fxRoot");
    if (!root) return;
    const flash = document.createElement("div");
    flash.className = "flash-overlay " + (isCorrect ? "flash-correct" : "flash-incorrect");
    root.appendChild(flash);
    setTimeout(() => {
      if (root.contains(flash)) root.removeChild(flash);
    }, 500);
  }

  // Sacudida corta del contenedor. Un error debe sentirse, no sólo leerse.
  function shakeScreen() {
    // Se sacude el caso, no #app: transformar el contenedor rompería el
    // posicionamiento fijo de #fxRoot, que cuelga de él.
    const target = $("#caseRoot");
    if (!target) return;
    target.classList.remove("screen-shake");
    void target.offsetWidth; // reinicia la animación si ya estaba corriendo
    target.classList.add("screen-shake");
    setTimeout(() => target.classList.remove("screen-shake"), 450);
  }

  // Número flotante con lo que acabas de ganar o perder.
  function floatReward(text, tone = "good", icon = "") {
    const root = $("#fxRoot");
    if (!root || !text) return;
    const el = document.createElement("div");
    el.className = "float-reward float-reward--" + tone;
    el.innerHTML = (icon ? uiIcon(icon, "ui-icon--sm") + " " : "") + escapeHtml(text);
    root.appendChild(el);
    setTimeout(() => { if (root.contains(el)) root.removeChild(el); }, 1500);
  }

  // Banner de hito de racha: aparece sólo cuando el multiplicador sube de nivel.
  function showComboBanner(mult) {
    const root = $("#fxRoot");
    if (!root) return;
    const label = getMultiplierLabel(mult);
    const el = document.createElement("div");
    el.className = "combo-banner";
    el.innerHTML = `<span class="combo-banner-mult">${formatMultiplier(mult)}</span>` +
                   (label ? `<span class="combo-banner-label">${escapeHtml(label)}</span>` : "");
    root.appendChild(el);
    setTimeout(() => { if (root.contains(el)) root.removeChild(el); }, 1600);
  }

  // Aviso de logro. Antes sólo se enteraba uno al morir, cuando ya daba igual.
  function showAchievementToasts(list) {
    if (!Array.isArray(list) || !list.length) return;
    const root = $("#fxRoot");
    if (!root) return;
    list.forEach((ach, i) => {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "toast-achievement";
        el.innerHTML = `
          <span class="toast-icon" aria-hidden="true">${escapeHtml(ach.icon)}</span>
          <span class="toast-text">
            <span class="toast-title">Logro desbloqueado</span>
            <span class="toast-name">${escapeHtml(ach.name)}</span>
          </span>`;
        root.appendChild(el);
        if (state.soundEnabled) playSequence([880, 1175, 1568], 0.07, 0.12);
        setTimeout(() => { if (root.contains(el)) root.removeChild(el); }, 3200);
      }, i * 500);
    });
  }

  // Revisa logros y los anuncia en el momento en que se ganan.
  function pushAchievements() {
    showAchievementToasts(Economy.checkAchievements());
  }

  const uiIcon = (name, cls = "") =>
    `<img class="ui-icon ${cls}" src="./assets/ui/icon_${name}.png" alt="" aria-hidden="true">`;

  function renderMenu() {
    withTransition(() => {
      const root = $("#hudRoot");
      if (!root) return;

      Economy.init(); // Refresh data
      const failedList = getFailedCases();
      const dueList = getDueFailedCases();
      const board = Economy.getAchievementBoard();
      const unlockedCount = board.filter(a => a.unlocked).length;
      const bestShift = Economy.getBestShift();
      const accuracy = Economy.getAccuracy();
      const isNewPlayer = Economy.getStats().gamesPlayed === 0;
      const extras = ROSTER.filter(r => !r.role).sort(() => Math.random() - 0.5);
      const crewLead = (role) => `
        <div class="crew-lead">
          ${Avatars.resident(byRole(role).name, "ok")}
          <strong>${escapeHtml(fullName(byRole(role)))}</strong>
          <span>${ROLE_LABELS[role]}</span>
        </div>`;

    root.innerHTML = `
      <div class="miami-card hero-card">
        <div class="hero-title">PsyCase</div>
        <div class="crew-strip">
          ${extras[0] ? Avatars.resident(extras[0].name, "normal") : ""}
          ${crewLead("interconsulta")}${crewLead("urgencias")}
          ${extras[1] ? Avatars.resident(extras[1].name, "normal") : ""}
        </div>
        <div class="hero-subtitle">Guardia crítica · decide en segundos</div>

        <div class="hero-meta">
          <div class="hud-stat">
            <span class="hud-stat-label">Rango</span>
            <span class="hud-stat-value">${escapeHtml(Economy.getRank())}</span>
          </div>
          <div class="hud-stat hud-stat--coins">
            <span class="hud-stat-label">Monedas</span>
            <span class="hud-stat-value">${uiIcon("monedas", "ui-icon--sm")} ${Economy.getCoins()}</span>
          </div>
          <div class="hud-stat" title="Máximo de pacientes atendidos en una sola guardia">
            <span class="hud-stat-label">Récord</span>
            <span class="hud-stat-value">${uiIcon("logros", "ui-icon--sm")} ${bestShift}</span>
          </div>
          ${accuracy === null ? "" : `
          <div class="hud-stat" title="Aciertos sobre decisiones tomadas en toda tu carrera">
            <span class="hud-stat-label">Precisión</span>
            <span class="hud-stat-value">${accuracy}%</span>
          </div>`}
        </div>

        <!-- Cada modo dice en qué se diferencia: antes eran dos botones con
             el mismo aspecto y había que entrar para descubrirlo. -->
        <div class="mode-list">
          <button class="btn-action btn-mode" id="btnStart">
            <span class="btn-mode-icon" aria-hidden="true">${uiIcon("guardia", "ui-icon--mode")}</span>
            <span class="btn-mode-text">
              <span class="btn-mode-title">Iniciar guardia</span>
              <span class="btn-mode-desc">${GAME_CONFIG.maxLives} vidas y reloj corriendo · ganas monedas</span>
            </span>
          </button>

          <button class="btn-action btn-mode btn-mode--study" id="btnStudyMode">
            <span class="btn-mode-icon" aria-hidden="true">${uiIcon("estudio", "ui-icon--mode")}</span>
            <span class="btn-mode-text">
              <span class="btn-mode-title">Modo estudio</span>
              <span class="btn-mode-desc">Sin reloj ni vidas · para aprender sin presión</span>
            </span>
          </button>

          ${failedList.length > 0 ? `
            <button class="btn-action btn-mode btn-mode--review" id="btnMenuReviewFailed"
              ${dueList.length === 0 ? 'disabled' : ''}>
              <span class="btn-mode-icon" aria-hidden="true">${dueList.length > 0 ? uiIcon("repaso", "ui-icon--mode") : "✅"}</span>
              <span class="btn-mode-text">
                <span class="btn-mode-title">${dueList.length > 0 ? "Repasar errores" : "Repaso al día"}</span>
                <span class="btn-mode-desc">${dueList.length > 0
                  ? `${dueList.length} ${dueList.length === 1 ? "caso listo" : "casos listos"} de ${failedList.length} en repaso`
                  : `${failedList.length} ${failedList.length === 1 ? "caso" : "casos"} esperando su próxima vuelta`}</span>
              </span>
            </button>
          ` : ""}
        </div>
      </div>

      <!-- Las reglas se abren solas la primera vez; después estorban. -->
      <div class="miami-card briefing-card">
        <div class="briefing-head">
          <div class="avatar">${Avatars.boss("speaking")}</div>
          <div class="briefing-who">
            <div class="hud-person-role">Adscrito de guardia</div>
            <div class="hud-person-name">Dr. Celada</div>
          </div>
        </div>
        <div class="briefing-quote">“${escapeHtml(NARRATIVE.intro)}”</div>
        <details class="menu-details" ${isNewPlayer ? "open" : ""}>
          <summary>Cómo se juega</summary>
          <div class="briefing-rules">
            ${NARRATIVE.rules.map(r => `<div class="briefing-rule">${escapeHtml(r.replaceAll("{pase}", GAME_CONFIG.casesPerRound))}</div>`).join("")}
          </div>
          <div class="briefing-sign">${escapeHtml(NARRATIVE.consequence)}</div>
        </details>
      </div>

      <details class="miami-card menu-details">
        <summary>${uiIcon("logros", "ui-icon--sm")} Logros · ${unlockedCount}/${board.length}</summary>
        <div class="achievement-shelf">
          ${board.map(a => `
            <div class="achievement-chip ${a.unlocked ? "achievement-chip--on" : ""}"
                 title="${escapeHtml(a.name)}: ${escapeHtml(a.desc)}">
              <span class="achievement-chip-icon" aria-hidden="true">${a.unlocked ? escapeHtml(a.icon) : "🔒"}</span>
              <span class="achievement-chip-text">
                <span class="achievement-chip-name">${escapeHtml(a.name)}</span>
                <span class="achievement-chip-desc">${escapeHtml(a.desc)}</span>
              </span>
            </div>`).join("")}
        </div>
      </details>

      <details class="miami-card menu-details" ${state.filters.difficulty ? "open" : ""}>
        <summary>⚙️ Opciones</summary>
        <label class="stat-label" style="display:block; margin-bottom:6px;" for="selectDifficulty">Dificultad</label>
        <select class="miami-select" id="selectDifficulty">
          <option value="">Todas</option>
          <option value="facil">Fácil</option>
          <option value="media">Media</option>
          <option value="dificil">Difícil</option>
        </select>
        <div class="pool-info" id="poolInfo" aria-live="polite"></div>
        <label class="menu-check">
          <input type="checkbox" id="chkAutoAdvance" ${state.autoAdvance ? "checked" : ""}>
          <span>Avanzar solo tras un acierto <small>(tras un error siempre decides tú)</small></span>
        </label>
      </details>
    `;

    // Reflejar los filtros vigentes y mostrar cuántos casos reales cubre la combinación
    const selectDifficulty = $("#selectDifficulty");
    selectDifficulty.value = state.filters.difficulty;

    // Cada opción de dificultad dice cuántos casos tiene con el nivel elegido.
    // Con 1 solo caso "Difícil" el jugador veía el mismo paciente una y otra
    // vez sin entender por qué.
    const labelDifficultyOptions = () => {
      Array.from(selectDifficulty.options).forEach(opt => {
        if (!opt.dataset.base) opt.dataset.base = opt.textContent;
        if (!state.casesReady) { opt.textContent = opt.dataset.base; return; }
        const n = CaseDB.getPoolSize({ difficulty: opt.value });
        opt.textContent = `${opt.dataset.base} (${n})`;
      });
    };

    const updatePoolInfo = () => {
      const info = $("#poolInfo");
      if (!info) return;
      labelDifficultyOptions();
      if (!state.casesReady) {
        info.textContent = "⚠️ Sin conexión con el banco de casos: se jugarán casos sintéticos";
        info.classList.add("pool-info--warn");
        return;
      }
      const n = CaseDB.getPoolSize({
        difficulty: selectDifficulty.value
      });
      let msg = n > 0
        ? `${n} caso${n === 1 ? "" : "s"} del banco clínico con estos filtros`
        : "⚠️ Sin casos reales para esta combinación: se jugarán casos sintéticos";
      if (n > 0 && n < GAME_CONFIG.casesPerRound) msg += " · se repetirán pronto";
      info.textContent = msg;
      info.classList.toggle("pool-info--warn", n === 0);
    };
    $("#chkAutoAdvance").onchange = (e) => {
      state.autoAdvance = e.target.checked;
      SafeStore.set('psy_pref_autoadvance', state.autoAdvance);
    };
    selectDifficulty.onchange = updatePoolInfo;
    ensureCasesLoaded().then(updatePoolInfo);

    // Un solo arranque por clic: antes un doble toque lanzaba dos guardias
    // superpuestas (dos casos, dos relojes compitiendo por el mismo HUD).
    const launch = (studyMode, reviewMode) => {
      root.querySelectorAll(".btn-mode").forEach(b => { b.disabled = true; });
      root.classList.add("fade-out", "screen-transition");
      later(() => startTurn(studyMode, reviewMode), 260);
    };

    $("#btnStart").onclick = () => launch(false, false);
    $("#btnStudyMode").onclick = () => launch(true, false);
    if (failedList.length > 0) {
      $("#btnMenuReviewFailed").onclick = () => launch(true, true);
    }
  });
}

  function renderGameOver() {
    const modal = $("#modalRoot");

    PsyBoot.inShift = false;
    let isRecord = false;
    if (!state.studyMode) {
      isRecord = Economy.registerGame(state.maxStreak, state.shift.cases);
    }
    // registerGame puede desbloquear logros (primer turno, turno largo,
    // veterano): antes se marcaban en silencio y nadie se enteraba.
    pushAchievements();
    const sh = state.shift;
    const accuracy = sh.answered ? Math.round((sh.correct / sh.answered) * 100) : 0;

    const failedList = getFailedCases();
    const dueList = getDueFailedCases();
    const showReviewBtn = failedList.length > 0;

    // Morir sin saber en qué fallaste es perder la guardia dos veces. La
    // lista convierte el Game Over en la última lección del turno.
    const mistakes = sh.mistakes.slice(-4).reverse();
    const mistakesHtml = mistakes.length ? `
      <div class="shift-mistakes">
        <div class="stat-label" style="color:var(--miami-pink);">Para repasar</div>
        ${voiceHtml("interconsulta", "thinking", "reviewMistakes")}
        ${mistakes.map(m => `
          <div class="shift-mistake">
            <div class="shift-mistake-title">${escapeHtml(m.title)}${m.timeout ? ` · ${uiIcon("tiempo", "ui-icon--sm")}` : ""}</div>
            <div class="shift-mistake-answer">✔ ${escapeHtml(m.answer)}</div>
            ${m.takeHome ? `<div class="shift-mistake-take">${escapeHtml(m.takeHome)}</div>` : ""}
          </div>`).join("")}
      </div>` : "";

    // Una pregunta para pensar, sin puntos ni respuesta correcta.
    const lastMistake = sh.mistakes[sh.mistakes.length - 1];
    const questions = REFLECTIONS.filter(q => lastMistake || !q.includes("{caso}"));
    const reflection = questions.length
      ? questions[Math.floor(Math.random() * questions.length)].replace("{caso}", () => lastMistake?.title || "")
      : "";
    const reflectionHtml = reflection && sh.answered ? `
      <div class="shift-reflection">
        <div class="stat-label">El Dr. Celada te pregunta</div>
        <div class="shift-reflection-q">${escapeHtml(reflection)}</div>
      </div>` : "";

    modal.innerHTML = `
      <div class="modal">
        <div class="modalCard game-over-card">
          <img class="modal-banner" src="./assets/ui/modal_fin_guardia.png" alt="" aria-hidden="true">
          <div class="avatar avatar--center">${Avatars.boss(accuracy >= 80 ? "ok" : accuracy >= 50 ? "exhausted" : "worried")}</div>
          <h2 class="hero-title" style="color:#ff0055; margin:0;">GUARDIA TERMINADA</h2>
          <div style="color:var(--ink-2);">${sh.cases > 0
            ? `Atendiste a ${sh.cases} ${sh.cases === 1 ? "paciente" : "pacientes"} antes del cambio de turno.`
            : "El turno se cerró antes del primer paciente."}</div>

          ${isRecord && sh.cases > 0 ? `<div class="record-flag">${uiIcon("logros", "ui-icon--sm")} ¡NUEVO RÉCORD DE GUARDIA!</div>${voiceHtml("urgencias", "streak", "record")}` : ""}

          <!-- Cerrar una guardia sin saber cómo te fue es lo mismo que no
               jugarla. El resumen es la parte que se recuerda. -->
          <div class="stat-grid stat-grid--wide">
             <div class="stat-box">
               <div class="stat-value">${sh.cases}</div>
               <div class="stat-label">Pacientes</div>
             </div>
             <div class="stat-box">
               <div class="stat-value">${accuracy}%</div>
               <div class="stat-label">Precisión</div>
             </div>
             <div class="stat-box">
               <div class="stat-value">${state.maxStreak}</div>
               <div class="stat-label">Mejor Racha</div>
             </div>
             <div class="stat-box">
               <div class="stat-value">+${sh.coins}</div>
               <div class="stat-label">${uiIcon("monedas", "ui-icon--sm")} de la guardia</div>
             </div>
          </div>

          <div class="shift-extras">
            ${sh.fast ? `<span class="reward-chip reward-chip--fast">⚡ ${sh.fast === 1 ? "1 decisión veloz" : `${sh.fast} decisiones veloces`}</span>` : ""}
            ${sh.signed ? `<span class="reward-chip reward-chip--sign">✍️ ${sh.signed === 1 ? "1 nota firmada" : `${sh.signed} notas firmadas`}</span>` : ""}
            <span class="reward-chip">${uiIcon("logros", "ui-icon--sm")} Récord: ${Economy.getBestShift()} pacientes</span>
          </div>
          
          ${mistakesHtml}
          ${reflectionHtml}

          <div class="stat-label">Rango Actual: ${Economy.getRank()}</div>
          
          <div class="game-over-actions">
            <button class="btn-action" id="btnRestart">Nueva Guardia</button>
            ${showReviewBtn ? `
              <button class="btn-action btn-action--review" id="btnReviewFailed"
                ${dueList.length === 0 ? "disabled" : ""}>
                ${dueList.length > 0
                  ? `Repasar errores (${dueList.length} ${dueList.length === 1 ? "listo" : "listos"} de ${failedList.length})`
                  : `Repaso al día (${failedList.length} en maestría)`}
              </button>
            ` : ""}
            <button class="btn-action btn-action--ghost" id="btnMenu" data-esc>Volver al menú</button>
          </div>
        </div>
      </div>
    `;

    $("#btnRestart").onclick = () => {
      modal.innerHTML = "";
      startTurn(false, false);
    };
    if (showReviewBtn) {
      $("#btnReviewFailed").onclick = () => {
        modal.innerHTML = "";
        startTurn(true, true);
      };
    }
    $("#btnMenu").onclick = () => {
      modal.innerHTML = "";
      ScreenManager.showMenu();
    };
  }

  function showReviewSuccess() {
    const modal = $("#modalRoot");
    modal.innerHTML = `
      <div class="modal">
        <div class="modalCard game-over-card" style="border-color:#39ff14; box-shadow: 0 0 50px rgba(57, 255, 20, 0.25);">
          <img class="modal-banner" src="./assets/ui/modal_repaso.png" alt="" aria-hidden="true">
          <div class="avatar avatar--center">${Avatars.resident(byRole("interconsulta").name, "streak")}</div>
          <h2 class="hero-title" style="color:#39ff14; margin:0;">REPASO AL DÍA</h2>
          <div style="color:var(--ink-2);">No te queda ningún caso por repasar hoy.</div>
          <div style="margin-bottom:12px;">${quoteHtml(byRole("interconsulta"), pickLine("reviewDone"))}</div>
          <div style="display:grid; gap:10px;">
            <button class="btn-action" id="btnSuccessMenu" data-esc>Volver al menú</button>
          </div>
        </div>
      </div>
    `;
    $("#btnSuccessMenu").onclick = () => {
      modal.innerHTML = "";
      ScreenManager.showMenu();
    };
  }

  // Si el banco no carga, la guardia sigue con el generador; en cada turno
  // se vuelve a intentar, así que en cuanto vuelve la red regresan los casos
  // reales (antes el fallo se quedaba pegado toda la sesión).
  async function ensureCasesLoaded() {
    if (state.casesReady) return true;
    try {
      await CaseDB.init();
      state.casesReady = true;
      pruneFailedCases();
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  }

  async function startTurn(studyMode = false, reviewMode = false) {
    state.runId++;
    stopTurnFx();
    PsyBoot.inShift = true;
    state.studyMode = studyMode;
    state.reviewMode = reviewMode;
    ensureAudio();
    if (state.soundEnabled) playTone(520, 0.08);

    // Reset state
    state.lives = studyMode ? 999 : GAME_CONFIG.maxLives;
    state.streak = 0;
    state.maxStreak = 0;
    state.recentCases = [];
    state.recentFeedbackTimer = null;
    state.residentMood = "normal";
    state.bossMood = null;
    state.hintUsedInTurn = false;
    state.solvedCasesCount = 0;
    state.currentTaskIndex = 0;
    state.signed = false;
    state.lastReward = null;
    state.locked = false;
    state.caseHadError = false;
    state.decompensated = false;
    state.lastTurnSeconds = GAME_CONFIG.baseTurnSeconds;
    state.round = { answered: 0, correct: 0, coins: 0, cases: 0, index: 1 };
    state.shift = newShift();

    // Read filters — review mode ignores filters to avoid excluding valid failed cases
    if (reviewMode) {
      state.filters.difficulty = "";
    } else {
      // Si los selects no están en el DOM (ej. reinicio desde Game Over), conservar los filtros previos
      const selectDifficulty = $("#selectDifficulty");
      if (selectDifficulty) state.filters.difficulty = selectDifficulty.value;
    }

    $("#hudRoot").innerHTML = "";
    $("#modalRoot").innerHTML = "";
    await ensureCasesLoaded();
    await nextCase();

    // Animate entrance
    requestAnimationFrame(() => {
      $("#hudRoot").classList.remove("fade-out");
      $("#hudRoot").classList.add("slide-up", "screen-transition");
      $("#caseRoot").classList.add("slide-up", "screen-transition");
    });
  }

  function renderHUD() {
    const hud = $("#hudRoot");
    if (!hud) return;
    state.exitArmed = false;

    const untimed = isUntimed();
    const coins = Economy.getCoins();
    const costs = GAME_CONFIG.costs;
    const res = state.resident || ROSTER[0];

    // Vidas: los corazones se leen de un vistazo, pero sin número no se sabe
    // cuántas quedan cuando hay más de tres; el texto lo desambigua.
    const livesText = state.studyMode
      ? `<span class="hud-lives-icons">${uiIcon("vidas", "ui-icon--sm")}</span><span class="hud-lives-count">sin límite</span>`
      : `<span class="hud-lives-icons">${uiIcon("vidas", "ui-icon--sm").repeat(state.lives)}${"🖤".repeat(Math.max(0, GAME_CONFIG.maxLives - state.lives))}</span>` +
        `<span class="hud-lives-count">${state.lives} ${state.lives === 1 ? "vida" : "vidas"}</span>`;

    // El multiplicador que pagará el PRÓXIMO acierto: es el dato que importa
    // mientras decides, no el histórico de la racha ya cobrada.
    const nextMult = getStreakMultiplier(state.streak + 1);
    const multLabel = getMultiplierLabel(nextMult);
    const roundProgress = `${state.round.cases}/${GAME_CONFIG.casesPerRound}`;

    // El reloj entra como una cifra más del marcador en vez de reclamar su
    // propio bloque, y la barra se muda al borde superior de la tarjeta: ahí
    // se lee como el estado del turno y no cuesta un solo píxel de altura.
    const statCells = [];
    if (untimed) {
      statCells.push({
        label: state.studyMode ? "Modo" : "Lectura",
        value: state.studyMode ? "Estudio" : "Libre",
        cls: "hud-stat--free",
        title: "Este turno corre sin reloj"
      });
    } else {
      statCells.push({
        label: "Reloj",
        value: `${Math.ceil(state.timeLeft)}s`,
        cls: "hud-stat--timer",
        valueId: "tValue",
        title: "Segundos para decidir"
      });
    }
    statCells.push({
      label: "Racha",
      value: `${state.streak}<span class="hud-mult ${nextMult > 1 ? "hud-mult--on" : ""}">${formatMultiplier(nextMult)}</span>`,
      cls: nextMult > 1 ? "hud-stat--hot" : "",
      title: `Aciertos seguidos · mejor marca de la guardia: ${state.maxStreak}${multLabel ? " · " + multLabel : ""}`
    });
    if (!state.studyMode) {
      statCells.push({
        label: `Pase ${state.round.index}`,
        value: roundProgress,
        cls: "",
        title: `Cada ${GAME_CONFIG.casesPerRound} pacientes el Dr. Celada pasa lista y reparte bono`
      });
    }
    statCells.push({
      label: "Monedas",
      value: `${uiIcon("monedas", "ui-icon--sm")} ${coins}`,
      cls: "hud-stat--coins",
      title: `Para gastar en ayudas · rango ${Economy.getRank()}`
    });

    // La barra arranca donde va el reloj: repintar el HUD (comprar una pista,
    // silenciar el sonido) ya no la devuelve al 100 % durante un instante.
    const timePct = state.turnSeconds
      ? Math.max(0, Math.min(100, (state.timeLeft / state.turnSeconds) * 100))
      : 100;

    const statsHtml = statCells.map(cell => `
      <div class="hud-stat ${cell.cls}" title="${escapeHtml(cell.title)}">
        <span class="hud-stat-label">${escapeHtml(cell.label)}</span>
        <span class="hud-stat-value"${cell.valueId ? ` id="${cell.valueId}"` : ""}>${cell.value}</span>
      </div>`).join("");

    // Cada ayuda dice qué hace y por qué está bloqueada. Un botón apagado con
    // sólo un emoji y un número no explica nada al que lo necesita.
    // Con la pregunta ya decidida ninguna ayuda sirve: se bloquean todas.
    const lockedReason = state.locked ? "La decisión ya está tomada" : "";
    const helpers = [
      {
        id: "btnHint", icon: uiIcon("pista", "ui-icon--btn"), label: "Pista", cost: costs.hint,
        desc: "Descarta una opción incorrecta",
        blocked: lockedReason || (state.hintUsedInTurn ? "Ya usaste la pista en esta pregunta" : ""),
        blockedShort: state.locked ? "—" : "Usada"
      },
      // En modo estudio no hay vidas ni reloj que comprar: los botones sólo
      // ocupaban sitio con un "Al máximo" que no significaba nada.
      ...(state.studyMode ? [] : [
        // La vida sólo aparece cuando hay una que recuperar.
        ...(state.lives >= GAME_CONFIG.maxLives ? [] : [{
          id: "btnBuyLife", icon: uiIcon("vidas", "ui-icon--btn"), label: "Vida", cost: lifeCost(),
          desc: "Recupera una vida perdida. La siguiente costará más",
          blocked: "",
          blockedShort: ""
        }]),
        {
          id: "btnBuyTime", icon: uiIcon("tiempo", "ui-icon--btn"), label: `+${GAME_CONFIG.timeBoostSeconds}s`, cost: costs.time,
          desc: `Suma ${GAME_CONFIG.timeBoostSeconds} segundos al reloj`,
          blocked: untimed ? "Este caso no tiene reloj" : lockedReason,
          blockedShort: untimed ? "Sin reloj" : "—"
        }
      ])
    ];

    const helperButtons = helpers.map(h => {
      const poor = !h.blocked && coins < h.cost;
      const reason = h.blocked || (poor ? `Te faltan ${h.cost - coins} monedas` : h.desc);
      // El segundo renglón es el precio mientras la ayuda sirva; si no,
      // pasa a decir por qué no, que es lo único útil en ese momento.
      const detail = h.blocked
        ? `<span class="btn-help-cost btn-help-cost--reason">${escapeHtml(h.blockedShort)}</span>`
        : `<span class="btn-help-cost ${poor ? "btn-help-cost--short" : ""}">${uiIcon("monedas", "ui-icon--sm")} ${h.cost}</span>`;
      return `
        <button class="btn-help" id="${h.id}" ${h.blocked || poor ? "disabled" : ""}
                title="${escapeHtml(reason)}" aria-label="${escapeHtml(`${h.label}: ${reason}`)}">
          <span class="btn-help-icon" aria-hidden="true">${h.icon}</span>
          <span class="btn-help-text">
            <span class="btn-help-label">${h.label}</span>
            ${detail}
          </span>
        </button>`;
    }).join("");

    hud.innerHTML = `
      <div class="miami-card hud-card">
        ${untimed ? "" : `
        <div class="hud-progress ${state.timeLeft <= 5 && !state.locked ? "hud-progress--danger" : ""}" role="progressbar" aria-label="Tiempo restante">
          <div class="hud-progress-bar" id="tBar" style="width:${timePct}%"></div>
        </div>`}
        <div class="hudRow">
          <div class="hudBox">
            <div class="avatar" id="resBox">${Avatars.resident(res.name, state.residentMood)}</div>
            <div class="hud-person">
              <div class="hud-person-role">${ROLE_LABELS[res.role] || "Residente"}</div>
              <div class="hud-person-name">${escapeHtml(res.title)} ${escapeHtml(res.name)}</div>
              <div class="hud-lives" aria-label="${escapeHtml(state.studyMode ? "Vidas ilimitadas" : `${state.lives} vidas`)}">${livesText}</div>
            </div>
          </div>

          <div class="hudBox hudBox--right">
            <div class="hud-person hud-person--right">
              <div class="hud-person-role">Adscrito</div>
              <div class="hud-person-name">Dr. Celada</div>
              <div class="hud-boss-status">${getBossStatus()}</div>
            </div>
            <div class="avatar" id="bossBox">${Avatars.boss(state.bossMood || getBossState().mood)}</div>
          </div>
        </div>

        <div class="hud-stats">${statsHtml}</div>

        <div class="hud-actions">
          <div class="hud-help-group" role="group" aria-label="Ayudas de pago">
            ${helperButtons}
          </div>
          <div class="hud-tool-group" role="group" aria-label="Ajustes de la partida">
            <button class="btn-tool" id="btnSoundToggle"
                    aria-pressed="${state.soundEnabled}"
                    aria-label="${state.soundEnabled ? "Sonido activado. Silenciar" : "Sonido silenciado. Activar"}"
                    title="${state.soundEnabled ? "Silenciar sonido" : "Activar sonido"}">
              <span aria-hidden="true">${state.soundEnabled ? "🔊" : "🔇"}</span>
            </button>
            <button class="btn-tool btn-tool--exit" id="btnMenuFromGame"
                    aria-label="Salir al menú principal" title="Salir al menú principal">
              <span aria-hidden="true">🏠</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const hintBtn = $("#btnHint");
    if (hintBtn) hintBtn.onclick = () => useHint();

    const lifeBtn = $("#btnBuyLife");
    if (lifeBtn) lifeBtn.onclick = () => buyLife();

    const timeBtn = $("#btnBuyTime");
    if (timeBtn) timeBtn.onclick = () => buyTime();

    const soundBtn = $("#btnSoundToggle");
    if (soundBtn) {
      soundBtn.onclick = () => {
        state.soundEnabled = !state.soundEnabled;
        SafeStore.set('psy_pref_sound', state.soundEnabled);
        renderHUD();
        playTone(660, 0.05);
      };
    }

    const menuBtn = $("#btnMenuFromGame");
    if (menuBtn) {
      // Dos toques para salir: un roce no puede tirar una guardia entera.
      menuBtn.onclick = () => {
        if (state.studyMode || state.exitArmed) return ScreenManager.showMenu();
        state.exitArmed = true;
        menuBtn.classList.add("btn-tool--armed");
        menuBtn.textContent = "¿Salir?";
        menuBtn.setAttribute("aria-label", "Pulsa otra vez para abandonar la guardia");
        later(() => { state.exitArmed = false; renderHUD(); }, 2500);
      };
    }
  }

  function useHint() {
    if (state.locked || state.hintUsedInTurn) return;
    const distractors = document.querySelectorAll('.option-btn[data-ok="0"]:not(.hint-used)');
    // Cobrar sólo si de verdad hay algo que descartar.
    if (!distractors.length || !Economy.spend(GAME_CONFIG.costs.hint)) return;
    state.hintUsedInTurn = true;

    const target = distractors[Math.floor(Math.random() * distractors.length)];
    target.classList.add("hint-used");
    target.disabled = true;
    target.setAttribute("aria-label", "Descartada por la pista");
    const quote = $("#caseQuote");
    if (quote) {
      quote.innerHTML = quoteHtml(byRole("interconsulta"), pickLine("hint"));
      quote.hidden = false;
    }
    playTone(600, 0.05);
    renderHUD(); // Update buttons and coins
  }

  // Cada vida de la misma guardia cuesta más que la anterior: comprarla vuelve
  // a ser una decisión y no un trámite.
  function lifeCost() {
    return Math.round(GAME_CONFIG.costs.life * GAME_CONFIG.lifeCostGrowth ** state.shift.livesBought);
  }

  function buyLife() {
    if (state.studyMode || state.lives >= GAME_CONFIG.maxLives || !Economy.spend(lifeCost())) return;
    state.shift.livesBought++;
    state.lives++;
    playTone(880, 0.1);
    renderHUD();
  }

  function buyTime() {
    if (state.locked || isUntimed() || !Economy.spend(GAME_CONFIG.costs.time)) return;
    // El tick recalcula timeLeft desde timerStart, así que sumar segundos al
    // marcador no servía de nada. Y topar la compra contra el reloj original
    // la volvía una estafa: en un turno de 34s ya empezado devolvía 3s.
    // Se alarga el turno completo: 30 segundos comprados son 30 segundos.
    state.turnSeconds += GAME_CONFIG.timeBoostSeconds;
    state.timeLeft = Math.max(0, state.turnSeconds - (Date.now() - state.timerStart) / 1000);
    playTone(880, 0.1);
    renderHUD();
  }

  function pickTask(caseObj, index = 0) {
    const t = (caseObj?.tasks && caseObj.tasks[index]) ? caseObj.tasks[index] : null;
    // Sin rationale por defecto: un texto genérico aquí taparía el del caso.
    const base = {
      instruction: "Analiza el caso y responde.",
      expected_answer: "Conducta adecuada",
      distractors: ["Opción A", "Opción B", "Opción C"]
    };
    
    if (!t) return base;

    // Consecuencias de Guardia (Branching Scenarios). La urgencia ya no se
    // concatena al enunciado: iba como texto plano dentro del párrafo de la
    // pregunta y se leía como parte del caso. Ahora renderCase la pinta como
    // alerta propia y aquí sólo se marca.
    return { ...base, ...t, question: t.question || "", urgent: state.decompensated && index > 0 };
  }

  function getPatientEcgClass(c) {
    if (!c) return "normal";
    if (c.case_type === "documento_educativo") return "flat"; // Documentos teóricos = línea plana tranquila (no animada)
    if (state.decompensated) return "tachy"; // Si está descompensado por error previo, taquicardia inmediata!
    if (c.patient?.rhythm) return c.patient.rhythm;
    
    const id = String(c.case_id || "").toUpperCase();
    const title = String(c.title || c.display_title || "").toUpperCase();
    const type = String(c.type || "").toUpperCase();
    const text = String(c.source_chunks?.[0]?.text_content || "").toUpperCase();

    const tachyKeywords = ["MANIA", "PANIC", "PÁNICO", "COCA", "ABSTINENCIA", "AGITAC", "SUICID", "SUI", "TAQUICARDIA", "MANÍA"];
    const bradyKeywords = ["ANOREXIA", "DEMENC", "HIPOACTIVO", "ESTUPOR", "BRADICARDIA", "ANOREXICA", "ANORÉXICA"];

    if (tachyKeywords.some(kw => id.includes(kw) || title.includes(kw) || type.includes(kw) || text.includes(kw))) {
      return "tachy";
    }
    if (bradyKeywords.some(kw => id.includes(kw) || title.includes(kw) || type.includes(kw) || text.includes(kw))) {
      return "brady";
    }
    return "normal";
  }

  function renderCase() {
    const root = $("#caseRoot");
    if (!root || !state.current) return;

    // Animation reset for new case
    root.classList.remove("slide-up", "screen-transition");
    void root.offsetWidth; // trigger reflow
    root.classList.add("slide-up", "screen-transition");

    const c = state.current;
    const task = pickTask(c, state.currentTaskIndex);
    const theory = isTheory(c);
    const text = getCaseText(c);
    const questionText = normalizeCaseText(task.question || task.instruction);
    const { story, ask } = splitPrompt(questionText);
    // La viñeta va siempre a la vista: plegada, "Diagnóstico más probable:"
    // había que contestarlo a ciegas.
    const vignette = [theory ? "" : text, story].filter(Boolean).join(" ");

    const options = [
      { t: task.expected_answer, ok: true },
      ...(Array.isArray(task.distractors) ? task.distractors : []).map(d => ({ t: d, ok: false }))
    ];
    // Fisher–Yates: barajado uniforme (sort(random-0.5) sesga la posición de la correcta)
    // El azar puro puede dejar la correcta en el mismo sitio muchas veces
    // seguidas y parece un patrón: a la tercera se vuelve a barajar.
    let okAt;
    do {
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
      okAt = options.findIndex(o => o.ok);
    } while (options.length > 1 && lastOkSpots.length === 2 && lastOkSpots.every(p => p === okAt));
    lastOkSpots = [...lastOkSpots, okAt].slice(-2);

    // Badge: número de paciente y, si el caso tiene varias, de pregunta.
    const tasksCount = c.tasks ? c.tasks.length : 1;
    let progressBadge = "";
    if (c.case_type === "documento_educativo") {
      progressBadge = "Lectura Didáctica";
    } else {
      progressBadge = `#${state.solvedCasesCount + 1}` +
        (tasksCount > 1 ? ` · pregunta ${state.currentTaskIndex + 1}/${tasksCount}` : "");
    }
    // Transparencia: avisar cuando el caso no proviene del banco clínico real
    const isSynthetic = c.metadata?.is_real_data === false || String(c.case_id || "").startsWith("MODULAR_");
    if (isSynthetic) progressBadge += " · Sintético";
    // Las preguntas más específicas pagan más, y se avisa antes de decidir.
    const hardBadge = isHardCase(c)
      ? `<div class="caseBadge caseBadge--hard">⭐ Difícil${isUntimed() ? "" : ` · +${GAME_CONFIG.hardReward} ${uiIcon("monedas", "ui-icon--sm")}`}</div>`
      : "";

    const ecgClass = getPatientEcgClass(c);
    const ecgSvg = `
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" class="ecg-svg" aria-hidden="true">
        <path d="M 0 15 L 30 15 L 35 12 L 40 18 L 45 15 L 48 5 L 52 28 L 56 15 L 60 17 L 65 15 L 100 15"
              pathLength="100" vector-effect="non-scaling-stroke"
              class="ecg-line ecg-${ecgClass}"></path>
      </svg>
    `;

    // El residente presenta el caso (solo en la primera tarea, no en documentos didácticos).
    // Si el paciente se descompensó por la respuesta anterior, habla en todas
    // las tareas: es la voz que anuncia la consecuencia.
    const res = state.resident || ROSTER[0];
    const isUrgent = !!task.urgent;
    // La apuesta sólo existe donde hay algo en juego: nada de firmar notas en
    // modo estudio ni en una lectura didáctica.
    const canSign = !state.studyMode && c.case_type !== "documento_educativo" && isSignUnlocked();
    const fromBoss = isBossQuestion(c);
    if (!canSign) state.signed = false;
    let presentLine = "";
    if (isUrgent) {
      presentLine = pickLine("decompensated");
    } else if (state.currentTaskIndex === 0 && !fromBoss && c.case_type !== "documento_educativo") {
      presentLine = getResidentPresentLine(ecgClass);
    }

    root.innerHTML = `
      <div class="miami-card case-card ${isUrgent ? "case-card--critical" : ""}">
        <!-- El título del caso nombra a menudo el diagnóstico: mientras se
             decide sólo se dice quién es el paciente. -->
        <div class="caseHeader">
          <div id="caseFace">${fromBoss ? Avatars.boss("thinking") : Avatars.patient(c.patient, ecgClass, isUrgent ? "shock" : "")}</div>
          <div class="caseHeader-main">
            <div class="caseHeader-top">
              <div class="caseTitle">${escapeHtml(fromBoss ? "El Dr. Celada pregunta" : (c.patient?.label || "Paciente"))}</div>
              <div class="caseBadges">${hardBadge}<div class="caseBadge">${escapeHtml(progressBadge)}</div></div>
            </div>
            ${fromBoss ? "" : ecgSvg}
            <div class="residentQuote" id="caseQuote" aria-live="polite" ${presentLine ? "" : "hidden"}>${presentLine ? quoteHtml(res, presentLine) : ""}</div>
          </div>
        </div>
        ${isUrgent ? `
          <div class="case-alert" role="alert">
            <span class="case-alert-icon" aria-hidden="true">${uiIcon("guardia", "ui-icon--btn")}</span>
            <span class="case-alert-text"><strong>El paciente se descompensó.</strong> Esta decisión es de rescate.</span>
          </div>` : ""}
        ${vignette ? `<div class="caseBody">${escapeHtml(vignette)}</div>` : ""}
        ${theory && text ? `
        <details class="caseDetails" ${refersToText(questionText) ? "open" : ""}>
          <summary>📖 Apunte de teoría</summary>
          <div class="caseBody">${escapeHtml(text)}</div>
        </details>` : ""}
        <div class="caseQuestion">${escapeHtml(ask)}</div>
      </div>
      ${canSign ? `
        <button class="sign-toggle ${state.signed ? "sign-toggle--on" : ""}" id="btnSignNote"
                aria-pressed="${state.signed}"
                title="Comprometes tu firma: doble recompensa si aciertas, multa de ${GAME_CONFIG.signFine} monedas si no">
          <span class="sign-toggle-icon" aria-hidden="true">✍️</span>
          <span class="sign-toggle-text">
            <span class="sign-toggle-title">${state.signed ? "Nota firmada" : "Firmar la nota"}</span>
            <span class="sign-toggle-desc">×2 si aciertas · −${GAME_CONFIG.signFine} ${uiIcon("monedas", "ui-icon--sm")} si fallas</span>
          </span>
          <span class="sign-toggle-state">${state.signed ? "ACTIVA" : "OFF"}</span>
        </button>` : ""}
      <div class="options ${state.signed ? "options--signed" : ""}">
        ${options.map((o, idx) => `
          <button class="option-btn stagger-in" data-ok="${o.ok ? "1" : "0"}" data-index="${idx + 1}" style="--stagger-order: ${idx}">
            <span class="option-index">${idx + 1}</span>
            <span class="option-text">${escapeHtml(String(o.t))}</span>
          </button>
        `).join("")}
      </div>
      <div class="options-hint">Atajos: 1-${options.length}${canSign ? " · F firma" : ""} · Enter avanza</div>
    `;

    root.querySelectorAll(".option-btn").forEach(btn => {
      btn.onclick = () => checkAnswer(btn, btn.dataset.ok === "1", task);
    });

    const signBtn = $("#btnSignNote");
    if (signBtn) signBtn.onclick = () => toggleSign();
  }

  // Alterna la firma sin repintar el caso: un re-render volvería a barajar las
  // opciones y regalaría información al que firma y desfirma.
  function toggleSign() {
    const btn = $("#btnSignNote");
    if (!btn || btn.disabled) return;
    state.signed = !state.signed;
    btn.classList.toggle("sign-toggle--on", state.signed);
    btn.setAttribute("aria-pressed", String(state.signed));
    const title = btn.querySelector(".sign-toggle-title");
    if (title) title.textContent = state.signed ? "Nota firmada" : "Firmar la nota";
    const flag = btn.querySelector(".sign-toggle-state");
    if (flag) flag.textContent = state.signed ? "ACTIVA" : "OFF";
    const opts = document.querySelector(".options");
    if (opts) opts.classList.toggle("options--signed", state.signed);
    if (state.soundEnabled) playTone(state.signed ? 740 : 420, 0.07);
  }

  // Arranca una pregunta: desbloquea ayudas, pinta HUD y caso, y pone (o no)
  // el reloj. Antes este bloque estaba copiado en nextCase y advanceNext.
  function beginTask() {
    state.locked = false;
    state.hintUsedInTurn = false;
    if (isUntimed()) {
      clearInterval(state.timer);
      state.timeLeft = state.turnSeconds;
    } else {
      prepareTimer();
    }
    renderHUD();
    renderCase();
    // Sin esto la pregunta nueva nacía escondida bajo el marcador fijo.
    window.scrollTo(0, 0);
    if (isUntimed()) {
      setUrgency(false, false);
    } else {
      startTimer();
    }
  }

  // Calcula la duración del turno antes de pintar el HUD, para que la cifra
  // del reloj salga bien desde el primer fotograma.
  function prepareTimer() {
    // Dificultad logarítmica: cada acierto seguido recorta el reloj un poco menos.
    const reduction = Math.floor(Math.log2(state.streak + 1) * GAME_CONFIG.difficultyScale);
    // El ritmo (lo que aprieta la racha) va aparte del tiempo de lectura.
    state.paceSeconds = Math.max(GAME_CONFIG.minTurnSeconds, GAME_CONFIG.baseTurnSeconds - reduction);
    state.turnSeconds = state.paceSeconds +
      getReadingBonus(state.current, pickTask(state.current, state.currentTaskIndex));
    state.timeLeft = state.turnSeconds;
  }

  function startTimer() {
    clearInterval(state.timer);

    // La presión de la racha era invisible: el reloj se acortaba sin que nadie
    // lo dijera. Se anuncia cuando el recorte acumulado llega a 3 s (avisar de
    // cada segundo era ruido); si la racha se rompe, el reloj vuelve a crecer
    // y la cuenta se reinicia en silencio.
    if (state.paceSeconds > state.lastTurnSeconds) {
      state.lastTurnSeconds = state.paceSeconds;
    } else if (state.lastTurnSeconds - state.paceSeconds >= 3) {
      floatReward(`−${state.lastTurnSeconds - state.paceSeconds}s · la racha aprieta`, "clock", "tiempo");
      state.lastTurnSeconds = state.paceSeconds;
    }

    state.timeLeft = state.turnSeconds;
    state.timerStart = Date.now();

    state.timer = setInterval(() => {
      if (document.hidden) return;
      const elapsed = (Date.now() - state.timerStart) / 1000;
      state.timeLeft = Math.max(0, state.turnSeconds - elapsed);
      const pct = Math.min(100, (state.timeLeft / state.turnSeconds) * 100);

      const b = $("#tBar");
      if (b) b.style.width = pct + "%";

      const value = $("#tValue");
      if (value) value.textContent = `${Math.ceil(state.timeLeft)}s`;

      // Zona caliente (< 20 %) y crítica (≤ 5 s): sólo cambian clases; la capa
      // .urgency-fx hace el resto con opacidad, sin repintar la página.
      const isHot = pct <= 20;
      const isCritical = state.timeLeft <= 5;
      setUrgency(isHot, isCritical);

      // El residente presenta, piensa contigo y se pone nervioso al final.
      // Sólo se escribe en la transición: el tick corre diez veces por segundo.
      const mood = isHot ? "worried" : (pct <= 75 ? "thinking" : "speaking");
      if (mood !== state.residentMood) {
        state.residentMood = mood;
        Avatars.setMood($("#resBox"), mood);
      }

      const track = b ? b.parentElement : null;
      if (track) track.classList.toggle("hud-progress--danger", isCritical);

      if (state.timeLeft <= 0) {
        clearInterval(state.timer);
        setUrgency(false, false);
        resolveTimeout();
      }
    }, 100);
  }

  // Agotar el reloj cuenta como decisión fallida y sigue el mismo camino que
  // un error: si al caso le quedan preguntas, el paciente se descompensa y la
  // guardia continúa con ellas. Antes saltaba al caso siguiente, descartaba
  // las tareas pendientes, no contaba al paciente y auto-avanzaba siempre,
  // aunque el jugador hubiera elegido avance manual.
  function resolveTimeout() {
    if (state.locked) return;
    state.locked = true;
    const task = pickTask(state.current, state.currentTaskIndex);

    if (!state.studyMode) {
      state.lives -= 1;
      state.streak = 0;
      state.round.answered++;
      state.shift.answered++;
      Economy.recordAnswer({ correct: false });
    }
    state.signed = false;
    state.lastReward = null;
    state.caseHadError = true;
    state.justRescued = false;
    saveFailedCase(state.current?.case_id);
    recordMistake(task, true);
    if (hasMoreTasks()) state.decompensated = true;

    // No decidir no es equivocarse: el residente se queda preocupado, no en
    // shock, y el adscrito no se enoja por una decisión concreta.
    state.residentMood = "worried";

    document.querySelectorAll(".option-btn").forEach(b => {
      b.disabled = true;
      if (b.dataset.ok === "1") b.classList.add("correct");
    });
    const signBtn = $("#btnSignNote");
    if (signBtn) signBtn.disabled = true;

    if (state.soundEnabled) playSequence([440, 349, 262], 0.1, 0.18);
    renderHUD();
    showTimeoutFeedback(task);
  }

  function hasMoreTasks() {
    const tasks = state.current?.tasks;
    return Array.isArray(tasks) && state.currentTaskIndex + 1 < tasks.length;
  }

  // Lo que se lista en el Game Over como "Para repasar".
  function recordMistake(task, timeout = false) {
    if (state.studyMode) return;
    state.shift.mistakes.push({
      title: getCaseTitle(state.current),
      answer: String(task?.expected_answer || ""),
      takeHome: String(state.current?.explanation?.take_home || ""),
      timeout
    });
  }

  async function nextCase() {
    if (state.lives <= 0) return handleDeath();

    clearTimeout(state.recentFeedbackTimer);
    const overlay = $("#modalRoot");
    if (overlay) overlay.innerHTML = "";

    // El residente entra presentando el caso, así que la pose es la de hablar:
    // el retrato acompaña a la frase que aparece justo debajo.
    state.residentMood = "speaking";
    state.bossMood = null; // vuelve al estado derivado de vidas y racha
    state.justRescued = false;
    state.currentTaskIndex = 0;
    state.decompensated = false;
    state.caseHadError = false;

    const run = state.runId;
    await ensureCasesLoaded();

    if (state.reviewMode) {
      const activeFailed = getDueFailedCases();
      if (!activeFailed.length) {
        showReviewSuccess();
        return;
      }
      state.failedCaseIds = activeFailed.map(item => item.caseId);
    }

    try {
      if (!state.casesReady) throw new Error("Banco de casos no disponible");
      const queryFilters = {
        excludeCaseIds: state.reviewMode ? [] : state.recentCases,
        ...state.filters
      };
      if (state.reviewMode) {
        queryFilters.includeCaseIds = state.failedCaseIds;
      }
      // Los tres primeros pacientes son fáciles: se aprende el juego antes de
      // que apriete. Si el jugador eligió dificultad, manda su elección.
      const warmUp = !state.reviewMode && !state.studyMode && state.shift.cases < 3 && !state.filters.difficulty;
      if (warmUp) queryFilters.difficulty = "facil";
      state.current = await CaseDB.pickRandomCase(queryFilters);
    } catch (err) {
      if (state.reviewMode) {
        showReviewSuccess();
        return;
      }
      try {
        // Pool agotado por las exclusiones recientes: reintentar permitiendo repetir.
        if (!state.casesReady) throw err;
        state.current = await CaseDB.pickRandomCase({ ...state.filters });
        state.recentCases = [];
      } catch (err2) {
        // Ni un caso real disponible: el generador cubre SOLO este turno.
        console.warn("Sin casos reales disponibles, generando caso sintético:", err2);
        state.current = Generator.createCase(state.filters);
      }
    }

    // Mientras se cargaba un pack el jugador pudo salir al menú.
    if (run !== state.runId) return;

    if (state.current?.case_id) {
      state.recentCases.unshift(state.current.case_id);
      if (state.recentCases.length > 30) state.recentCases.length = 30;
    }

    state.resident = pickResident(state.current);
    beginTask();
  }

  async function advanceNext() {
    if (state.lives <= 0) return handleDeath();

    if (hasMoreTasks()) {
      state.currentTaskIndex++;
      // El rescate lo toma interconsulta, y se queda hasta cerrar el caso.
      if (state.decompensated) state.resident = byRole("interconsulta");
      beginTask();
      return;
    }

    state.solvedCasesCount++;
    state.round.cases++;
    state.shift.cases++;
    // Cada bloque de pacientes cierra con el pase de visita del adscrito:
    // la guardia deja de ser una fila infinita de preguntas y adquiere ritmo.
    if (!state.studyMode && state.round.cases >= GAME_CONFIG.casesPerRound) {
      showRoundReview();
      return;
    }
    await nextCase();
  }

  // Pase de visita: el Dr. Celada evalúa el bloque, paga bono y, si fue
  // impecable, devuelve una vida. Es el único momento en que se recupera vida
  // sin pasar por la caja.
  function showRoundReview() {
    stopTurnFx();

    const r = state.round;
    const answered = Math.max(1, r.answered);
    const ratio = Math.min(1, r.correct / answered);
    const tier = BOSS_ROUNDS.find(t => ratio >= t.min) || BOSS_ROUNDS[BOSS_ROUNDS.length - 1];
    const perfect = r.answered > 0 && r.correct === r.answered;
    const line = tier.lines[Math.floor(Math.random() * tier.lines.length)];

    const flash = GAME_CONFIG.flashCount > 0;
    const bonus = tier.bonus;
    if (bonus > 0) Economy.add(bonus, Math.round(bonus / 2));
    const healed = !!tier.heal && state.lives < GAME_CONFIG.maxLives;
    if (healed) state.lives++;
    Economy.recordRound(perfect);

    if (state.soundEnabled) {
      if (tier.tone === "perfect") playSequence([523, 659, 784, 1046, 1319], 0.09, 0.18);
      else if (tier.tone === "good") playSequence([523, 659, 784], 0.09, 0.16);
      else if (tier.tone === "bad") playSequence([392, 311, 233], 0.11, 0.22);
      else playSequence([440, 523], 0.1, 0.16);
    }

    const modal = $("#modalRoot");
    modal.innerHTML = `
      <div class="modal">
        <div class="modalCard round-card round-card--${tier.tone}">
          <img class="modal-banner" src="./assets/ui/modal_pase_visita.png" alt="" aria-hidden="true">
          <div class="round-head">
            <div class="avatar">${Avatars.boss(tier.mood)}</div>
            <div class="round-head-text">
              <div class="hud-person-role">Pase de visita · bloque ${r.index}</div>
              <div class="round-title">${escapeHtml(tier.label)}</div>
            </div>
          </div>

          <div class="round-quote">“${escapeHtml(line)}”</div>

          <div class="stat-grid">
            <div class="stat-box">
              <div class="stat-value">${r.correct}/${r.answered}</div>
              <div class="stat-label">Aciertos</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${Math.round(ratio * 100)}%</div>
              <div class="stat-label">Precisión</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${r.coins}</div>
              <div class="stat-label">${uiIcon("monedas", "ui-icon--sm")} del bloque</div>
            </div>
          </div>

          <div class="round-bonus ${bonus > 0 ? "" : "round-bonus--none"}">
            ${bonus > 0
              ? `Bono del adscrito: <strong>+${bonus} ${uiIcon("monedas", "ui-icon--sm")}</strong>`
              : "Sin bono este bloque. El siguiente se gana en la sala."}
          </div>
          ${healed ? `<div class="round-bonus round-bonus--heal">${uiIcon("vidas", "ui-icon--sm")} <strong>Recuperas una vida.</strong></div>` : ""}

          ${flash ? `
          ${voiceHtml("urgencias", "speaking", "flashStart",
            `⚡ Ronda relámpago: ${GAME_CONFIG.flashCount} frases de ${GAME_CONFIG.flashSeconds} segundos. ¿Urgencia o puede esperar?`)}` : ""}
          <button class="btn-action" id="btnRoundContinue" style="margin-top:16px;">${flash ? "⚡ ¡Vamos!" : "Continuar la guardia"}</button>
          ${flash ? `<button class="btn-action btn-action--ghost" id="btnFlashSkip" data-esc style="margin-top:8px;">Saltar</button>` : ""}
        </div>
      </div>
    `;

    pushAchievements();

    const continueShift = () => {
      modal.innerHTML = "";
      state.round = { answered: 0, correct: 0, coins: 0, cases: 0, index: r.index + 1 };
      nextCase();
    };
    bindContinue(() => flash ? startLightning(continueShift) : continueShift());
    const skipBtn = $("#btnFlashSkip");
    if (skipBtn) skipBtn.onclick = continueShift;
  }

  function bindContinue(fn) {
    const btn = $("#btnRoundContinue");
    try { btn.focus({ preventScroll: true }); } catch { /* navegadores viejos */ }
    btn.onclick = () => {
      if (btn.disabled) return; // Enter repetido no abre dos bloques
      btn.disabled = true;
      fn();
    };
  }

  // --- RONDA RELÁMPAGO ---
  // Cambio de ritmo tras el pase: frases de una línea, dos botones y sin
  // castigo. Fallar no quita vidas ni racha; el porqué sólo se ve al fallar.
  function shuffled(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Frases ya vistas en esta visita, para que dos rondas seguidas no se repitan.
  const seenFlash = new Set();
  function pickFlashItems() {
    const n = GAME_CONFIG.flashCount;
    // Cuántas urgencias tocan varía: si fuera fijo, la última se deduce.
    const min = Math.floor(n / 3);
    const urgentN = min + Math.floor(Math.random() * (n - 2 * min + 1));
    const take = (key, count) => {
      const pool = LIGHTNING[key];
      if (pool.filter(f => !seenFlash.has(f.text)).length < count) pool.forEach(f => seenFlash.delete(f.text));
      return shuffled(pool.filter(f => !seenFlash.has(f.text))).slice(0, count)
        .map(f => ({ ...f, urgent: key === "urgent" }));
    };
    const items = shuffled([...take("urgent", urgentN), ...take("wait", n - urgentN)]);
    items.forEach(f => seenFlash.add(f.text));
    return items;
  }

  function startLightning(onDone) {
    const modal = $("#modalRoot");
    const host = byRole("urgencias");
    const items = pickFlashItems();
    const results = [];

    const ask = () => {
      const i = results.length;
      const item = items[i];
      let timer = null;
      modal.innerHTML = `
        <div class="modal">
          <div class="modalCard flash-card">
            <img class="modal-banner" src="./assets/ui/modal_ronda_relampago.png" alt="" aria-hidden="true">
            <div class="avatar avatar--center" id="flashFace">${Avatars.resident(host.name, "speaking")}</div>
            <div class="flash-dots" role="img" aria-label="Frase ${i + 1} de ${items.length}">
              ${items.map((_, k) => `<span class="flash-dot ${k === i ? "flash-dot--now" : k < i ? (results[k] ? "flash-dot--ok" : "flash-dot--bad") : ""}"></span>`).join("")}
            </div>
            <div class="flash-bar" style="--flash-ms:${GAME_CONFIG.flashSeconds * 1000}ms"></div>
            <div class="flash-text" aria-live="assertive">${escapeHtml(item.text)}</div>
            <div class="flash-verdict" role="status"></div>
            <div class="flash-actions">
              <button class="flash-btn flash-btn--urgent" data-index="1" data-ok="${item.urgent ? 1 : 0}">${uiIcon("guardia", "ui-icon--sm")} Urgencia</button>
              <button class="flash-btn flash-btn--wait" data-index="2" data-ok="${item.urgent ? 0 : 1}">${uiIcon("tiempo", "ui-icon--sm")} Puede esperar</button>
            </div>
          </div>
        </div>`;

      const resolve = (btn) => {
        clearTimeout(timer);
        const ok = btn?.dataset.ok === "1";
        results.push(ok);
        document.querySelectorAll(".flash-btn").forEach(b => {
          b.disabled = true;
          if (b.dataset.ok === "1") b.classList.add("flash-btn--right");
        });
        $(".flash-bar").classList.add("flash-bar--stop");
        Avatars.setMood($("#flashFace"), ok ? "ok" : "worried");
        const verdict = $(".flash-verdict");
        verdict.classList.add(ok ? "flash-verdict--ok" : "flash-verdict--bad");
        verdict.innerHTML = ok
          ? `+${GAME_CONFIG.flashReward} ${uiIcon("monedas", "ui-icon--sm")}`
          : `${btn ? "" : `${uiIcon("tiempo", "ui-icon--sm")} `}${escapeHtml(item.why)}`;
        if (ok) Economy.add(GAME_CONFIG.flashReward, GAME_CONFIG.flashReward);
        if (state.soundEnabled) playSequence(ok ? [784, 1175] : [294, 220], 0.06, 0.1);
        later(results.length < items.length ? ask : finish, ok ? 650 : 2000);
      };
      const timeUp = () => {
        // Una llamada no cuenta como fallo: se espera a que vuelva.
        if (document.hidden) timer = later(timeUp, 1000);
        else resolve(null);
      };
      timer = later(timeUp, GAME_CONFIG.flashSeconds * 1000);
      document.querySelectorAll(".flash-btn").forEach(b => { b.onclick = () => resolve(b); });
    };

    const finish = () => {
      const hits = results.filter(Boolean).length;
      const all = hits === items.length;
      const good = hits * 2 >= items.length;
      const coins = hits * GAME_CONFIG.flashReward;
      state.shift.coins += coins;
      pushAchievements();
      if (all && state.soundEnabled) playSequence([523, 659, 784, 1046], 0.08, 0.16);
      modal.innerHTML = `
        <div class="modal">
          <div class="modalCard flash-card">
            <img class="modal-banner" src="./assets/ui/modal_ronda_relampago.png" alt="" aria-hidden="true">
            <div class="avatar avatar--center">${Avatars.resident(host.name, all ? "streak" : good ? "ok" : "exhausted")}</div>
            <div class="flash-score">${hits}/${items.length}</div>
            ${coins ? `<div class="flash-score-coins">+${coins} ${uiIcon("monedas", "ui-icon--sm")}</div>` : ""}
            <div class="flash-score-label">${quoteHtml(host, pickLine(good ? "flashGood" : "flashBad"))}</div>
            <button class="btn-action" id="btnRoundContinue" style="margin-top:16px;">Continuar la guardia</button>
          </div>
        </div>`;
      bindContinue(onDone);
    };

    ask();
  }

  // Botones "Siguiente" / "Ver explicación" y auto-avance, comunes al
  // feedback de respuesta y al de tiempo agotado.
  function bindFeedbackControls(root, autoOk) {
    const timerBar = $("#feedbackTimerBar");
    const panel = root.querySelector(".feedback-overlay");
    let done = false;

    // Un solo avance por panel: Enter repetido o doble toque saltaban una
    // pregunta entera.
    const advance = () => {
      if (done) return;
      done = true;
      clearTimeout(state.recentFeedbackTimer);
      if (panel) panel.classList.add("leaving");
      later(() => {
        root.innerHTML = "";
        advanceNext();
      }, 180);
    };

    // Sólo un acierto avanza solo, y con tiempo para leerlo (unas 4 palabras
    // por segundo). Un error es la lección: espera a que el jugador la cierre.
    const useAutoAdvance = autoOk && state.autoAdvance && !isUntimed();
    const words = countWords(root.querySelector(".feedback-reason")?.textContent);
    const delay = Math.max(GAME_CONFIG.advanceDelayMs, 1500 + words * 250);
    if (timerBar) {
      if (useAutoAdvance) timerBar.style.setProperty("--advance-ms", `${delay}ms`);
      else timerBar.style.display = "none";
    }

    const nextBtn = $("#btnNextFeedback");
    nextBtn.onclick = advance;
    // Foco al botón principal: teclado y lector de pantalla llegan directo.
    try { nextBtn.focus({ preventScroll: true }); } catch { /* navegadores viejos */ }

    const showMoreBtn = $("#btnShowMoreFeedback");
    if (showMoreBtn) {
      showMoreBtn.onclick = (e) => {
        e.stopPropagation();
        // Leer la explicación detiene el auto-avance: nadie lee con prisa.
        clearTimeout(state.recentFeedbackTimer);
        if (timerBar) timerBar.style.display = "none";
        $("#expandedFeedback").hidden = false;
        showMoreBtn.remove();
      };
    }

    if (useAutoAdvance) {
      state.recentFeedbackTimer = later(advance, delay);
    }
  }

  // La cara de quien preguntó: el efecto de la decisión se ve antes de leerse.
  function feedbackFace(mood) {
    return `<div class="feedback-face">${isBossQuestion(state.current)
      ? Avatars.boss(mood === "ok" ? "ok" : mood === "exhausted" ? "worried" : "angry")
      : Avatars.patient(state.current?.patient, getPatientEcgClass(state.current), mood)}</div>`;
  }

  // Bloque desplegable común: rationale completo, take-home y "¿por qué no?".
  function renderExpandedFeedback(details, whyNotList) {
    return `
      <div id="expandedFeedback" hidden>
        ${details.rationale && details.rationale !== details.reason ? `<div class="modalFeedback feedback-rationale">${escapeHtml(details.rationale)}</div>` : ""}
        ${details.takeHome ? `<div class="feedback-take-home">${uiIcon("pista", "ui-icon--sm")} Para recordar: ${escapeHtml(details.takeHome)}</div>` : ""}
        ${whyNotList.length ? `
          <div class="feedback-why-not">
            <div class="modalSectionTitle feedback-why-not-title">¿Por qué otras opciones no?</div>
            ${whyNotList.map(w => `
              <div class="feedback-why-not-item">
                <strong>${escapeHtml(w.option)}</strong>: ${escapeHtml(w.reason)}
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>`;
  }

  function showSmartFeedback(ok, task, selectedText) {
    const root = $("#modalRoot");
    const brief = getBriefFeedback(state.current, task);
    const details = getExplanationPayload(state.current, task, selectedText, ok);
    const whyNotList = getWhyNotForTask(state.current, task);
    const hasMore = (details.rationale && details.rationale !== details.reason) || details.takeHome || whyNotList.length;

    // Reacción del residente al resultado (racha alta tiene frases propias).
    // Un rescate tiene voz propia: no es un acierto más.
    const res = state.resident || ROSTER[0];
    const rw = state.lastReward;
    const wasSigned = !!(rw && rw.signed);
    const reactLine = isBossQuestion(state.current) ? "" : state.justRescued
      ? pickLine("rescued")
      : (wasSigned
        ? pickLine(ok ? "okSigned" : "errorSigned")
        : pickLine(ok ? (state.streak >= 3 ? "okStreak" : "ok") : "error"));

    // Desglose de lo que acabas de cobrar (o pagar). Sin esto el multiplicador
    // y el bono de rapidez serían números invisibles en un contador.
    let rewardStrip = "";
    if (rw && (rw.coins > 0 || rw.fine > 0)) {
      const parts = [];
      if (rw.coins > 0) {
        parts.push(`<span class="reward-chip ${rw.hard ? "reward-chip--sign" : ""}">+${rw.base} ${rw.hard ? "⭐ difícil" : "base"}</span>`);
        if (rw.speed > 0) {
          parts.push(`<span class="reward-chip ${rw.fast ? "reward-chip--fast" : ""}">+${rw.speed} rapidez</span>`);
        }
        if (rw.mult > 1) parts.push(`<span class="reward-chip reward-chip--mult">${formatMultiplier(rw.mult)} racha</span>`);
        if (rw.signed) parts.push(`<span class="reward-chip reward-chip--sign">×2 firma</span>`);
      }
      if (rw.fine > 0) parts.push(`<span class="reward-chip reward-chip--fine">multa por firmar</span>`);
      const total = rw.coins > 0
      ? `+${rw.coins} ${uiIcon("monedas", "ui-icon--sm")}`
      : `−${rw.fine} ${uiIcon("monedas", "ui-icon--sm")}`;
      rewardStrip = `
        <div class="reward-strip">
          <div class="reward-total ${rw.coins > 0 ? "" : "reward-total--bad"}">${total}</div>
          <div class="reward-parts">${parts.join("")}</div>
        </div>`;
    }

    // Consecuencia visible del error: el jugador tiene que ver que el paciente
    // empeoró, no descubrirlo en la siguiente pregunta.
    const consequenceNote = consequenceHtml();

    let headerIcon = "⚠️";
    let headerText = "ERROR CLÍNICO";
    if (state.justRescued) { headerIcon = "💚"; headerText = "RESCATE LOGRADO"; }
    else if (ok && wasSigned) { headerIcon = "✍️"; headerText = "NOTA FIRMADA"; }
    else if (ok && rw && rw.fast) { headerIcon = "⚡"; headerText = "REFLEJO CLÍNICO"; }
    else if (ok) { headerIcon = "💎"; headerText = "EXCELENTE"; }
    else if (wasSigned) { headerIcon = "🖊️"; headerText = "NOTA FIRMADA… Y ERRADA"; }

    const tone = ok ? "good" : "bad";
    root.innerHTML = `
      <div class="feedback-overlay feedback-overlay--${tone} show" role="status" aria-live="assertive">
        <div class="feedback-header">
          ${feedbackFace(ok ? (state.justRescued ? "streak" : "ok") : (state.decompensated ? "shock" : "worried"))}
          <div class="feedback-header-text">
            <div class="feedback-status feedback-status--${tone}">${headerIcon} ${headerText}</div>
            ${reactLine ? `<div class="feedback-resident">${escapeHtml(res.title)} ${escapeHtml(res.name)}: “${escapeHtml(reactLine)}”</div>` : ""}
          </div>
        </div>
        ${consequenceNote}
        ${rewardStrip}
        ${ok ? "" : `
        <div class="feedback-label">Respuesta correcta</div>
        <div class="modalFeedback feedback-answer">${escapeHtml(task.expected_answer)}</div>
        ${details.isSpecific ? `<div class="feedback-label">Por qué no la tuya</div>` : ""}`}
        <div class="modalFeedback feedback-reason">${escapeHtml(details.reason || brief)}</div>
        ${renderExpandedFeedback(details, whyNotList)}

        <div class="feedback-controls" id="feedbackControls">
          ${hasMore ? `<button class="btn-powerup" id="btnShowMoreFeedback">📖 Ver explicación</button>` : ""}
          <button class="btn-powerup btn-powerup--primary" id="btnNextFeedback">${nextLabel()}</button>
        </div>

        <div class="feedback-timer-bar feedback-timer-bar--${tone} animate-timer" id="feedbackTimerBar"></div>
      </div>
    `;

    bindFeedbackControls(root, ok);
  }

  function consequenceHtml() {
    if (state.decompensated) {
      return `<div class="feedback-consequence">${uiIcon("guardia", "ui-icon--sm")} <strong>El paciente se descompensó.</strong> La siguiente decisión es de rescate.</div>`;
    }
    if (state.justRescued) {
      return `<div class="feedback-consequence feedback-consequence--good">💚 <strong>Paciente estabilizado.</strong> Lo sacaste de la descompensación.</div>`;
    }
    return "";
  }

  // El botón dice adónde lleva: otra pregunta del mismo paciente, el pase de
  // visita, el final de la guardia o el siguiente paciente.
  function nextLabel() {
    if (state.lives <= 0) return "Cerrar la guardia";
    if (hasMoreTasks()) return "Siguiente pregunta";
    if (!state.studyMode && state.round.cases + 1 >= GAME_CONFIG.casesPerRound) return "Pase de visita";
    return "Siguiente paciente";
  }

  function showTimeoutFeedback(task) {
    const root = $("#modalRoot");
    const brief = getBriefFeedback(state.current, task);
    const details = getExplanationPayload(state.current, task, "", true);
    const whyNotList = getWhyNotForTask(state.current, task);
    const hasMore = (details.rationale && details.rationale !== brief) || details.takeHome || whyNotList.length;

    const res = state.resident || ROSTER[0];
    const timeoutLine = pickLine("timeout");

    root.innerHTML = `
      <div class="feedback-overlay feedback-overlay--timeout show" role="status" aria-live="assertive">
        <div class="feedback-header">
          ${feedbackFace("exhausted")}
          <div class="feedback-header-text">
            <div class="feedback-status feedback-status--timeout">${uiIcon("tiempo", "ui-icon--sm")} TIEMPO AGOTADO</div>
            ${timeoutLine ? `<div class="feedback-resident">${escapeHtml(res.title)} ${escapeHtml(res.name)}: “${escapeHtml(timeoutLine)}”</div>` : ""}
          </div>
        </div>
        ${consequenceHtml()}
        <div class="feedback-label">Respuesta correcta</div>
        <div class="modalFeedback feedback-answer">${escapeHtml(task.expected_answer)}</div>
        <div class="modalFeedback feedback-rationale">${escapeHtml(brief)}</div>
        ${renderExpandedFeedback({ ...details, reason: brief }, whyNotList)}

        <div class="feedback-controls" id="feedbackControls">
          ${hasMore ? `<button class="btn-powerup" id="btnShowMoreFeedback">📖 Ver explicación</button>` : ""}
          <button class="btn-powerup btn-powerup--primary" id="btnNextFeedback">${nextLabel()}</button>
        </div>

        <div class="feedback-timer-bar feedback-timer-bar--timeout animate-timer" id="feedbackTimerBar"></div>
      </div>
    `;

    bindFeedbackControls(root, false);
  }

  function handleDeath() {
    stopTurnFx();
    PsyBoot.inShift = false;
    if (state.soundEnabled) playTone(150, 0.4);
    later(() => renderGameOver(), 600);
  }

  function checkAnswer(btn, ok, task) {
    // Una sola respuesta por pregunta: una tecla y un toque en el mismo
    // instante ya no pueden puntuar dos veces.
    if (state.locked) return;
    state.locked = true;
    clearInterval(state.timer);
    setUrgency(false, false);
    document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);
    const signBtn = $("#btnSignNote");
    if (signBtn) signBtn.disabled = true;

    // Sólo puntúa lo que tiene consecuencias: el modo estudio y las lecturas
    // didácticas no mueven monedas, rachas ni estadísticas de carrera.
    const scores = !isUntimed();
    const signed = scores && state.signed;
    const speed = getSpeedInfo();
    const lastTask = !hasMoreTasks();
    state.lastReward = null;

    if (ok) {
      flashScreen(true);
      btn.classList.add("correct");
      const prevMult = getStreakMultiplier(state.streak);

      if (scores) {
        state.streak++;
        state.maxStreak = Math.max(state.maxStreak, state.streak);

        const mult = getStreakMultiplier(state.streak);
        const hard = isHardCase(state.current);
        const base = hard ? GAME_CONFIG.hardReward : GAME_CONFIG.baseReward;
        let coins = Math.round((base + speed.coins) * mult);
        let xp = Math.round((hard ? GAME_CONFIG.hardXP : GAME_CONFIG.baseXP) * mult);
        if (signed) {
          coins *= 2;
          xp = Math.round(xp * 1.5);
        }
        Economy.add(coins, xp);

        state.lastReward = { base, hard, speed: speed.coins, mult, signed, coins, xp, fine: 0, fast: speed.fast };
        state.round.answered++; state.round.correct++; state.round.coins += coins;
        state.shift.answered++; state.shift.correct++; state.shift.coins += coins;
        if (speed.fast) state.shift.fast++;
        if (signed) state.shift.signed++;

        floatReward(`+${coins}`, signed ? "signed" : "good", "monedas");

        // El salto de multiplicador merece su propio momento; un acierto más
        // dentro del mismo escalón, no.
        if (mult > prevMult && mult > 1) {
          showComboBanner(mult);
          if (state.soundEnabled) playSequence([880, 1175, 1397, 1760], 0.075, 0.14);
        } else if (state.soundEnabled) {
          playSequence(signed ? [660, 988, 1319] : [660, 880, 1175], 0.06, 0.12);
        }
      } else if (state.soundEnabled) {
        playSequence([660, 880, 1175], 0.06, 0.12);
      }

      // En racha la cara acompaña a la frase.
      state.residentMood = state.streak >= 3 ? "streak" : "ok";

      // Repaso espaciado: sólo asciende un caso resuelto ENTERO sin fallos.
      // Antes, fallar la pregunta 1 y acertar la 2 lo guardaba y lo
      // ascendía en el mismo minuto, mandándolo a +24 h sin haberlo dominado.
      if (lastTask && !state.caseHadError) promoteFailedCase(state.current?.case_id);

      // Rescate: si el paciente venía descompensado, estabilizarlo es un
      // acontecimiento y se anuncia, no un flag que se apaga en silencio.
      state.justRescued = state.decompensated;
      state.decompensated = false;
      if (state.justRescued && state.soundEnabled) playTone(1320, 0.18);

      if (scores) Economy.recordAnswer({ correct: true, fast: speed.fast, signed, rescue: state.justRescued });
    } else {
      flashScreen(false);
      shakeScreen();
      btn.classList.add("incorrect");
      // Revelar cuál era la opción correcta (igual que en timeout)
      document.querySelectorAll('.option-btn[data-ok="1"]').forEach(b => b.classList.add("correct"));

      let fine = 0;
      if (scores) {
        state.lives--;
        state.streak = 0;
        // Firmar es apostar: si la nota lleva tu nombre y estaba mal, se paga.
        if (signed) {
          fine = Economy.fine(GAME_CONFIG.signFine);
          if (fine > 0) floatReward(`−${fine}`, "bad", "monedas");
        }
        state.round.answered++;
        state.shift.answered++;
        Economy.recordAnswer({ correct: false, signed });
      }
      state.lastReward = { base: 0, speed: 0, mult: 1, signed, coins: 0, xp: 0, fine, fast: false };

      state.residentMood = "shock";
      state.bossMood = "angry";
      state.justRescued = false;
      state.caseHadError = true;
      if (state.soundEnabled) playSequence([320, 250, 190], 0.09, 0.2);

      saveFailedCase(state.current?.case_id);
      recordMistake(task);

      // Si al caso le quedan preguntas, la siguiente es de rescate.
      if (!lastTask) state.decompensated = true;
    }

    if (scores) pushAchievements();
    renderHUD();

    // Mostrar la retroalimentación SIEMPRE, incluso al perder la última vida:
    // es el caso con mayor valor didáctico. advanceNext() dispara el Game Over
    // al avanzar (manual o auto) cuando lives <= 0.
    const selectedTextEl = btn.querySelector(".option-text");
    const selectedText = selectedTextEl ? selectedTextEl.textContent : btn.textContent;
    later(() => showSmartFeedback(ok, task, selectedText), GAME_CONFIG.modalDelayMs);
  }

  // Contestar una llamada no debe costar una vida: con la app en segundo plano
  // el reloj se detiene y al volver sigue donde iba.
  let hiddenAt = 0;
  function onVisibilityChange() {
    if (document.hidden) {
      hiddenAt = Date.now();
    } else if (hiddenAt) {
      state.timerStart += Date.now() - hiddenAt;
      hiddenAt = 0;
    }
  }

  function init() {
    new MutationObserver(syncModal).observe($("#modalRoot"), { childList: true });
    ScreenManager.showMenu();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("keydown", (e) => {
      // Ctrl+1 cambia de pestaña, no responde un caso. Y una tecla mantenida
      // no debe saltar feedback y pase de visita de un tirón.
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const tag = e.target && e.target.tagName;
      if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;

      // Esc cierra el modal por su salida natural: saltar o volver al menú.
      if (e.key === "Escape") {
        document.querySelector("#modalRoot [data-esc]")?.click();
        return;
      }

      // Enter/Espacio avanza la retroalimentación o cierra el pase de visita.
      // Si el foco está en otro botón (p. ej. "Ver explicación"), manda ese.
      if (e.key === "Enter" || e.key === " ") {
        const advanceBtn = document.querySelector("#btnRoundContinue, #btnNextFeedback");
        if (advanceBtn && !(tag === "BUTTON" && e.target !== advanceBtn)) {
          e.preventDefault();
          advanceBtn.click();
        }
        return;
      }

      // F firma la nota antes de responder.
      if (e.key.toLowerCase() === "f") {
        const signBtn = document.querySelector("#btnSignNote");
        if (signBtn && !signBtn.disabled) {
          e.preventDefault();
          toggleSign();
        }
        return;
      }

      if (/^[1-9]$/.test(e.key)) {
        const inFlash = document.querySelector(".flash-btn");
        const b = document.querySelector(`${inFlash ? ".flash-btn" : ".option-btn"}[data-index="${e.key}"]`);
        if (b && !b.disabled) b.click();
      }
    });
  }

  // Una sucesión corta de notas se lee como "acierto" o "error" mucho mejor
  // que un tono suelto: es la diferencia entre un pitido y una señal.
  function playSequence(notes, step = 0.08, dur = 0.12) {
    if (!state.soundEnabled || !Array.isArray(notes)) return;
    notes.forEach((f, i) => setTimeout(() => playTone(f, dur), i * step * 1000));
  }

  let audioCtx = null;
  function ensureAudio() {
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      // iOS/Chrome crean el contexto suspendido hasta un gesto del usuario.
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    } catch {
      audioCtx = null;
    }
  }

  function playTone(f, d = 0.1) {
    if (!state.soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    // Ataque corto y volumen contenido: antes el tono salía a ganancia 1
    // (volumen máximo) con un chasquido al empezar.
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t);
    o.stop(t + d + 0.05);
  }

  return { init };
})();

window.addEventListener("DOMContentLoaded", () => Game.init());
