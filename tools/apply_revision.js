#!/usr/bin/env node
/**
 * apply_revision.js
 *
 * Aplica filas firmadas 'ok' de propuestas_revision.csv a:
 *   - EDITAR_JUEGO.md  (solo display_title, vía npm run apply)
 *   - data/cases_v1.json (el resto de campos)
 *
 * Uso:
 *   node tools/apply_revision.js                                # dry-run
 *   node tools/apply_revision.js --apply                        # escribe
 *   node tools/apply_revision.js --apply --strict               # exit 1 si hay saltos
 *   node tools/apply_revision.js --apply --force                # salta la validación de valor_actual
 *   node tools/apply_revision.js --apply --skip-checks          # no corre npm run apply/split/check
 *   node tools/apply_revision.js --csv=otro.csv --apply
 *   node tools/apply_revision.js --help
 *
 * Reportes:
 *   reports/aplicados_<ts>.csv
 *   reports/saltados_<ts>.csv
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ----------------------------- Configuración --------------------------------

// Rutas relativas a la raíz del repositorio, se ejecute desde donde se ejecute.
const ROOT = path.resolve(__dirname, '..');
const PATHS = {
  csv: path.join(ROOT, 'docs/propuestas_revision.csv'),
  json: path.join(ROOT, 'data/cases_v1.json'),
  md: path.join(ROOT, 'EDITAR_JUEGO.md'),
  reportsDir: path.join(ROOT, 'reports'),
};

const COLUMNS = {
  caseId: 'case_id',
  campo: 'campo',
  valorActual: 'valor_actual',
  propuesta: 'propuesta',
  firma: 'firma_clinica(ok/ajustar/rechazar)',
  option: 'option', // opcional, solo para explanation.why_not
};

// Valores de valor_actual que se consideran "no presente"
const SENTINELS = new Set([
  '',
  '(sin explicación)',
  '(reutiliza rationale P1)',
  '(reutiliza rationale de la pregunta 1)',
]);

// ----------------------------- Args -----------------------------------------

function parseArgs(argv) {
  const args = {
    apply: false,
    strict: false,
    force: false,
    skipChecks: false,
    help: false,
    csv: PATHS.csv,
  };
  for (const a of argv.slice(2)) {
    if (a === '--apply') args.apply = true;
    else if (a === '--strict') args.strict = true;
    else if (a === '--force') args.force = true;
    else if (a === '--skip-checks') args.skipChecks = true;
    else if (a === '--help' || a === '-h') args.help = true;
    else if (a.startsWith('--csv=')) args.csv = a.slice(6);
    else throw new Error(`Argumento desconocido: ${a}`);
  }
  return args;
}

function printHelp() {
  console.log(`Uso: node tools/apply_revision.js [opciones]

Opciones:
  --apply         Escribe los cambios (sin esto, dry-run)
  --strict        Exit code 1 si hay filas saltadas
  --force         Ignora mismatches de valor_actual
  --skip-checks   No ejecuta npm run apply/split/check
  --csv=<ruta>    Ruta alternativa al CSV (default: ${PATHS.csv})
  --help, -h      Muestra esta ayuda
`);
}

// ----------------------------- CSV ------------------------------------------

/**
 * Parser CSV mínimo (RFC 4180-ish): soporta comillas dobles, comas dentro de
 * comillas, saltos de línea dentro de comillas y "" como escape.
 */
function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cur);
        cur = '';
      } else if (ch === '\r') {
        // ignorar; el \n siguiente cierra la fila
      } else if (ch === '\n') {
        row.push(cur);
        rows.push(row);
        row = [];
        cur = '';
      } else {
        cur += ch;
      }
    }
  }
  if (cur.length > 0 || row.length > 0) {
    row.push(cur);
    rows.push(row);
  }

  if (rows.length === 0) return [];

  // Quitar BOM de la primera cabecera si lo hay
  const header = rows[0].map(h => h.replace(/^\uFEFF/, '').trim());
  return rows.slice(1).filter(r => r.some(c => c.length > 0)).map(r => {
    const obj = {};
    for (let i = 0; i < header.length; i++) obj[header[i]] = r[i] ?? '';
    return obj;
  });
}

// ----------------------------- MD -------------------------------------------

/**
 * Reescribe la línea de Título del bloque `### ... <caseId>` en el markdown.
 * Lanza si el caseId no aparece o si el título actual no coincide (salvo --force).
 */
function updateTitleInMd(md, caseId, newTitle, expectedOldTitle, force) {
  const lines = md.split('\n');
  let blockStart = -1;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith('### ') && lines[i].includes(caseId)) {
      blockStart = i;
      break;
    }
  }
  if (blockStart === -1) {
    throw new Error(`case_id ${caseId} no encontrado en el markdown`);
  }

  for (let i = blockStart + 1; i < lines.length; i++) {
    if (lines[i].startsWith('### ')) break;
    const m = lines[i].match(/^(- \*\*Título:\*\*\s+)(.*)$/);
    if (m) {
      const current = m[2].trim();
      if (!force && expectedOldTitle && current !== expectedOldTitle.trim()) {
        throw new Error(
          `título actual "${current}" no coincide con valor_actual "${expectedOldTitle}"`
        );
      }
      lines[i] = m[1] + newTitle;
      return lines.join('\n');
    }
  }
  throw new Error(`línea "- **Título:**" no encontrada para ${caseId}`);
}

// ----------------------------- JSON -----------------------------------------

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function findCase(json, caseId) {
  const c = json.cases?.find(c => c.case_id === caseId) ||
            json.find?.(c => c.case_id === caseId);
  if (!c) throw new Error(`case_id ${caseId} no encontrado en el JSON`);
  return c;
}

/**
 * ¿La propuesta ya está en el JSON? Sirve para distinguir "ya aplicado"
 * (firma de una ronda anterior) de un salto real por desajuste.
 */
function alreadyApplied(json, row) {
  try {
    const caseId = (row[COLUMNS.caseId] || "").replace(/^⚠️\s*/, "").trim();
    const campo = (row[COLUMNS.campo] || "").trim();
    const prop = row[COLUMNS.propuesta] ?? "";
    if (!prop.trim() || /^\(/.test(prop.trim())) return false;
    const c = findCase(json, caseId);
    if (campo === "display_title") return c.display_title === prop;
    if (campo === "explanation.why_not") {
      const o = row[COLUMNS.option] || "";
      return (c.explanation?.why_not || []).some(w => w.option === o && w.reason === prop);
    }
    const m = campo.match(/^tasks\[(\d+)\]\.(.+)$/);
    if (!m) return false;
    const t = c.tasks[Number(m[1])];
    if (!t) return false;
    if (m[2] === "distractors") return (t.distractors || []).includes(prop);
    return t[m[2]] === prop;
  } catch (e) {
    return false;
  }
}

/** Resuelve `tasks[1].expected_answer` sobre un objeto. */
function resolve(obj, dottedPath) {
  const parts = dottedPath.split('.');
  let cur = obj;
  for (const p of parts) {
    const m = p.match(/^([^\[]+)(?:\[(\d+)\])?$/);
    if (!m) throw new Error(`path inválido: ${dottedPath}`);
    const key = m[1];
    cur = cur[key];
    if (cur === undefined) throw new Error(`path no resuelve: ${dottedPath} (falta ${key})`);
    if (m[2] !== undefined) {
      cur = cur[Number(m[2])];
      if (cur === undefined) throw new Error(`path no resuelve: ${dottedPath} (índice ${m[2]})`);
    }
  }
  return cur;
}

function setPath(obj, dottedPath, value) {
  const parts = dottedPath.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const m = parts[i].match(/^([^\[]+)(?:\[(\d+)\])?$/);
    cur = cur[m[1]];
    if (m[2] !== undefined) cur = cur[Number(m[2])];
  }
  const last = parts[parts.length - 1].match(/^([^\[]+)(?:\[(\d+)\])?$/);
  if (last[2] !== undefined) cur[last[1]][Number(last[2])] = value;
  else cur[last[1]] = value;
}

// ----------------------------- Aplicadores ----------------------------------

function isSentinel(v) {
  return v === null || v === undefined || SENTINELS.has(String(v).trim());
}

function applyTaskField(caseObj, campo, row, force) {
  // tasks[N].expected_answer | tasks[N].rationale | tasks[N].instruction | tasks[N].distractors
  const m = campo.match(/^tasks\[(\d+)\]\.(.+)$/);
  if (!m) throw new Error(`campo no soportado: ${campo}`);
  const idx = Number(m[1]);
  const sub = m[2];
  const task = caseObj.tasks[idx];
  if (!task) throw new Error(`tasks[${idx}] no existe en ${caseObj.case_id}`);

  if (sub === 'distractors') {
    const oldVal = row[COLUMNS.valorActual] ?? '';
    const newVal = row[COLUMNS.propuesta] ?? '';
    const arr = task.distractors || [];
    if (/^\(/.test(oldVal.trim())) throw new Error('falta elegir el distractor a sustituir en valor_actual');
    if (arr.includes(newVal)) throw new Error(`"${newVal}" ya es un distractor de esta pregunta`);
    const at = arr.indexOf(oldVal);
    if (at === -1) {
      if (force) {
        // insertar al final
        task.distractors = [...arr, newVal];
        return { changed: true, note: 'distractor añadido (--force)' };
      }
      throw new Error(`distractor "${oldVal}" no encontrado en tasks[${idx}]`);
    }
    arr[at] = newVal;
    // El juego empareja «¿por qué no?» por el texto exacto: renombrar la opción.
    const wn = (caseObj.explanation?.why_not || []).find(w => w.option === oldVal);
    if (wn) wn.option = newVal;
    return { changed: true, note: `distractor reemplazado (índice ${at})${wn ? ' y why_not renombrado' : ''}` };
  }

  const current = task[sub];
  const oldVal = row[COLUMNS.valorActual] ?? '';
  const newVal = row[COLUMNS.propuesta] ?? '';

  if (sub === 'rationale') {
    if (isSentinel(current)) {
      task.rationale = newVal;
      return { changed: true, note: 'rationale añadido' };
    }
    if (current !== oldVal && !force) {
      throw new Error(`rationale actual no coincide (esperado "${oldVal.slice(0, 60)}…")`);
    }
    task.rationale = newVal;
    return { changed: true, note: 'rationale reemplazado' };
  }

  if (sub === 'expected_answer' || sub === 'instruction' || sub === 'prompt') {
    if (current !== oldVal && !force) {
      throw new Error(
        `${sub} actual no coincide (esperado "${oldVal}", encontrado "${current}")`
      );
    }
    if (sub === 'expected_answer' && (task.distractors || []).includes(newVal)) {
      throw new Error(
        `la nueva expected_answer "${newVal}" ya existe entre los distractores`
      );
    }
    task[sub] = newVal;
    return { changed: true, note: `${sub} reemplazado` };
  }

  throw new Error(`subcampo tasks[].${sub} no soportado`);
}

function applyWhyNot(caseObj, row, force) {
  const oldVal = row[COLUMNS.valorActual] ?? '';
  const newVal = row[COLUMNS.propuesta] ?? '';
  const option = row[COLUMNS.option] || extractOption(row, oldVal);

  if (!option) {
    throw new Error(
      'no se pudo determinar la opción afectada (añade columna "option" o usa "opción — *razón*")'
    );
  }

  if (!caseObj.explanation) caseObj.explanation = {};
  if (!Array.isArray(caseObj.explanation.why_not)) caseObj.explanation.why_not = [];

  const at = caseObj.explanation.why_not.findIndex(w => w.option === option);
  if (at === -1) {
    // Distractor sin explicación: se crea la entrada, pero solo si la opción es
    // de verdad un distractor de alguna pregunta del caso (evita erratas).
    const esDistractor = (caseObj.tasks || []).some(t => (t.distractors || []).includes(option));
    if ((isSentinel(oldVal) && esDistractor) || force) {
      caseObj.explanation.why_not.push({ option, reason: newVal });
      return { changed: true, note: `why_not añadido para "${option}"` };
    }
    throw new Error(`opción "${option}" no existe en explanation.why_not ni entre los distractores`);
  }

  const current = caseObj.explanation.why_not[at].reason;
  if (!isSentinel(current) && current !== oldVal && !force) {
    throw new Error(
      `why_not actual para "${option}" no coincide (esperado "${oldVal.slice(0, 60)}…", encontrado "${String(current).slice(0, 60)}…")`
    );
  }
  caseObj.explanation.why_not[at].reason = newVal;
  return { changed: true, note: `why_not reemplazado para "${option}"` };
}

function extractOption(row, oldVal) {
  // "opción — *razón*" o "opción: razón"
  const emDash = oldVal.split(' — ');
  if (emDash.length === 2) return emDash[0].trim();
  const colon = oldVal.match(/^(.+?):\s/);
  if (colon) return colon[1].trim();
  return '';
}

function applyExplanationField(caseObj, sub, row, force) {
  const oldVal = row[COLUMNS.valorActual] ?? '';
  const newVal = row[COLUMNS.propuesta] ?? '';

  if (!caseObj.explanation) caseObj.explanation = {};

  if (sub === 'rationale' || sub === 'take_home') {
    const current = caseObj.explanation[sub];
    if (!isSentinel(current) && current !== oldVal && !force) {
      throw new Error(`explanation.${sub} actual no coincide`);
    }
    caseObj.explanation[sub] = newVal;
    return { changed: true, note: `explanation.${sub} reemplazado` };
  }

  throw new Error(`subcampo explanation.${sub} no soportado`);
}

function applyRow(json, md, row, force) {
  const caseId = (row[COLUMNS.caseId] || '').replace(/^⚠️\s*/, '').trim();
  const campo = (row[COLUMNS.campo] || '').trim();
  const propuesta = row[COLUMNS.propuesta] ?? '';
  const valorActual = row[COLUMNS.valorActual] ?? '';

  if (!caseId || !campo) {
    throw new Error('fila sin case_id o sin campo');
  }
  if (/^\(/.test(propuesta.trim())) {
    throw new Error('propuesta pendiente de redactar: ' + propuesta.trim().slice(0, 70));
  }

  if (campo === 'display_title') {
    return {
      kind: 'md',
      result: { changed: true, note: 'título actualizado en EDITAR_JUEGO.md' },
      apply: () => {
        const newMd = updateTitleInMd(md.content, caseId, propuesta, valorActual, force);
        return newMd;
      },
    };
  }

  const caseObj = findCase(json, caseId);

  if (campo === 'explanation.why_not') {
    return { kind: 'json', result: applyWhyNot(caseObj, row, force) };
  }

  if (campo.startsWith('explanation.')) {
    const sub = campo.slice('explanation.'.length);
    return { kind: 'json', result: applyExplanationField(caseObj, sub, row, force) };
  }

  if (campo.startsWith('tasks[')) {
    return { kind: 'json', result: applyTaskField(caseObj, campo, row, force) };
  }

  throw new Error(`campo no soportado: ${campo}`);
}

// ----------------------------- Reports --------------------------------------

function writeReport(rows, filename) {
  if (rows.length === 0) return null;
  fs.mkdirSync(PATHS.reportsDir, { recursive: true });
  const out = path.join(PATHS.reportsDir, filename);
  const header = ['case_id', 'campo', 'propuesta', 'estado', 'nota'];
  const lines = [header.join(',')];
  for (const r of rows) {
    lines.push([
      csvEscape(r.caseId),
      csvEscape(r.campo),
      csvEscape(r.propuesta),
      csvEscape(r.estado),
      csvEscape(r.nota || ''),
    ].join(','));
  }
  fs.writeFileSync(out, lines.join('\n') + '\n');
  return out;
}

function csvEscape(s) {
  const v = String(s ?? '');
  if (/[",\n]/.test(v)) return '"' + v.replace(/"/g, '""') + '"';
  return v;
}

// ----------------------------- Pipeline -------------------------------------

function runPipeline(skipChecks) {
  const steps = skipChecks
    ? []
    : [
        ['npm run apply', 'propagar títulos MD → JSON'],
        ['npm run split', 'regenerar packs'],
        ['npm run map', 'actualizar el mapa autogenerado (docs/MAPA_APP.md)'],
        ['npm run check', 'validar packs'],
      ];
  for (const [cmd, desc] of steps) {
    console.log(`\n▶ ${cmd}  (${desc})`);
    execSync(cmd, { stdio: 'inherit', cwd: ROOT });
  }
}

// ----------------------------- Main -----------------------------------------

function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    printHelp();
    return 0;
  }

  console.log(`Modo: ${args.apply ? 'APLICAR' : 'DRY-RUN'}${args.force ? ' [force]' : ''}${args.strict ? ' [strict]' : ''}`);
  console.log(`CSV:  ${args.csv}`);
  console.log(`JSON: ${PATHS.json}`);
  console.log(`MD:   ${PATHS.md}\n`);

  if (!fs.existsSync(args.csv)) {
    console.error(`ERROR: no existe el CSV ${args.csv}`);
    return 2;
  }

  const rows = parseCSV(fs.readFileSync(args.csv, 'utf8'));
  const firmadas = rows.filter(r => (r[COLUMNS.firma] || '').trim() === 'ok');
  console.log(`Filas totales: ${rows.length} · firmadas 'ok': ${firmadas.length} · ` +
              `ajustar: ${rows.filter(r => (r[COLUMNS.firma]||'').trim()==='ajustar').length} · ` +
              `rechazar: ${rows.filter(r => (r[COLUMNS.firma]||'').trim()==='rechazar').length}`);

  if (firmadas.length === 0) {
    console.log('\nNada que aplicar.');
    return 0;
  }

  // Cargar JSON y MD
  const json = loadJson(PATHS.json);
  const md = { content: fs.readFileSync(PATHS.md, 'utf8') };

  // Aplicar
  const aplicados = [];
  const saltados = [];
  const yaAplicados = [];
  const superadas = [];
  const mdOriginal = md.content;
  let mdDirty = false;

  for (const [rowIdx, row] of firmadas.entries()) {
    const caseId = (row[COLUMNS.caseId] || '').replace(/^⚠️\s*/, '').trim();
    const campo = (row[COLUMNS.campo] || '').trim();
    const propuesta = row[COLUMNS.propuesta] ?? '';
    try {
      const { kind, result, apply } = applyRow(json, md, row, args.force);
      if (kind === 'md' && apply) {
        md.content = apply();
        mdDirty = true;
      }
      aplicados.push({ caseId, campo, propuesta, estado: 'aplicado', nota: result.note });
    } catch (e) {
      if (alreadyApplied(json, row)) {
        yaAplicados.push({ caseId, campo, propuesta, estado: 'ya aplicado', nota: 'el JSON ya contiene la propuesta' });
      } else if (campo === 'explanation.why_not' && firmadas.slice(rowIdx + 1).some(r2 =>
          (r2[COLUMNS.caseId] || '').replace(/^⚠️\s*/, '').trim() === caseId &&
          /\.distractors$/.test((r2[COLUMNS.campo] || '').trim()) &&
          (r2[COLUMNS.valorActual] || '') === (row[COLUMNS.option] || ''))) {
        // La opción fue renombrada después por una fila de distractor firmada.
        superadas.push({ caseId, campo, propuesta, estado: 'superada', nota: 'la opción fue renombrada por una fila posterior de distractor' });
      } else if (firmadas.slice(rowIdx + 1).some(r2 =>
          (r2[COLUMNS.caseId] || '').replace(/^⚠️\s*/, '').trim() === caseId &&
          (r2[COLUMNS.campo] || '').trim() === campo)) {
        // Heurística: una fila posterior firmada toca el mismo caso y campo (p. ej. un distractor renombrado en G/H).
        superadas.push({ caseId, campo, propuesta, estado: 'superada', nota: 'una fila posterior modifica el mismo caso y campo' });
      } else {
        saltados.push({ caseId, campo, propuesta, estado: 'saltado', nota: e.message });
      }
    }
  }

  // Reporte en consola
  console.log(`\nAplicados: ${aplicados.length} · Ya aplicados: ${yaAplicados.length} · Superadas: ${superadas.length} · Saltados: ${saltados.length}\n`);
  if (saltados.length > 0) {
    console.log('Saltados:');
    for (const s of saltados) {
      console.log(`  ✗ ${s.caseId} · ${s.campo}\n      ${s.nota}`);
    }
  }

  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  const fileAplicados = writeReport(aplicados, `aplicados_${ts}.csv`);
  const fileSaltados = writeReport(saltados, `saltados_${ts}.csv`);
  if (fileAplicados) console.log(`\nReporte aplicados: ${fileAplicados}`);
  if (fileSaltados) console.log(`Reporte saltados:  ${fileSaltados}`);

  // Escritura
  if (args.apply) {
    if (saltados.length > 0 && args.strict) {
      console.error('\nERROR: hay saltos y se pidió --strict. No se escribió nada.');
      return 1;
    }

    fs.mkdirSync(PATHS.reportsDir, { recursive: true });
    const backupJson = path.join(PATHS.reportsDir, `cases_v1.${Date.now()}.bak.json`);
    fs.copyFileSync(PATHS.json, backupJson);
    console.log(`\nBackup JSON: ${backupJson}`);

    if (mdDirty) {
      fs.writeFileSync(PATHS.md, md.content);
      console.log(`Escrito: ${PATHS.md}`);
    }

    fs.writeFileSync(PATHS.json, JSON.stringify(json, null, 2));
    console.log(`Escrito: ${PATHS.json}`);

    try {
      runPipeline(args.skipChecks);
    } catch (e) {
      console.error('\nFallo en el pipeline post-escritura. Revisa el output de npm.');
      console.error('Puedes restaurar desde el backup:');
      console.error(`  cp ${backupJson} ${PATHS.json}`);
      return 3;
    }
  } else {
    console.log('\n(DRY-RUN) No se ha escrito nada. Usa --apply para aplicar.');
    if (saltados.length > 0) {
      console.log('Los saltos anteriores se evitarían revisando el CSV o con --force (con cuidado).');
    }
  }

  return saltados.length > 0 ? 1 : 0;
}

if (require.main === module) {
  try {
    process.exit(main());
  } catch (e) {
    console.error(`\nERROR FATAL: ${e.message}`);
    process.exit(4);
  }
}

module.exports = { parseCSV, updateTitleInMd, resolve, setPath };