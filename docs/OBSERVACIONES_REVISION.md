# Observaciones de la revisión técnica

Fecha: 2026-12-12. Alcance: banco de 95 casos y 112 preguntas, más una partida real en navegador (móvil 390×844, con y sin red).

## 1. Estado general

La app es utilizable a diario: `npm run check` sin errores, guardia completa, reloj agotado, modo estudio y uso sin red funcionan, sin errores en consola. Lo pendiente es **contenido**, no código.

## 2. Qué se pide revisar (por prioridad)

### 2.1 La respuesta correcta delata su forma (60 de 112 preguntas)
La correcta supera por más de 15 caracteres al distractor más largo. Un jugador sin conocimiento acierta eligiendo la opción más detallada. Reescribe la correcta más corta o alarga los distractores con matices clínicos plausibles. Lista con longitudes en `docs/revision_respuestas.csv` (columna *flag_respuesta_larga*).

Casos/preguntas: REAL_GEN_SCH_001_A P1, REAL_GEN_DEP_001_A P1, REAL_GEN_DELIR_001_A P1, REAL_GEN_DELIR_002_A P1, REAL_GEN_BIP_001_A P1, REAL_GEN_ASD_001_A P1, REAL_GEN_PTSD_001_A P1, REAL_GEN_PTSD_002_A P1, REAL_GEN_SLEEP_001_A P1, REAL_GEN_SEX_001_A P1, EDU_01_HIST P1, EDU_06_NEURO P2, EDU_07_TDAH P2, EDU_08_IMPULSOS P2, EDU_09_TOC P1, EDU_09_TOC P2, EDU_11_PSIC P1, EDU_11_PSIC P2, EDU_12_ORG P1, EDU_12_ORG P2, EDU_16_URGENCIAS P2, EDU_17_SEXUAL P1, EDU_17_SEXUAL P2, EDU_18_TCA P1, EDU_18_TCA P2, EDU_20_TALLER P1, EDU_20_TALLER P2, EDU_21_ANSIEDAD_GAD P1, EDU_21_ANSIEDAD_GAD P2, CLIN_002_FOBIA_SOCIAL P1, CLIN_003_ANOREXIA P1, CLIN_004_BULIMIA P1, CLIN_006_TRASTORNO_ADAPTACION P1, CLIN_008_HIPOCONDRIA P1, CLIN_009_CONVERSION P1, CLIN_011_ABSTINENCIA_ALCOHOL P1, CLIN_013_INSOMNIO P1, CLIN_015_TRASTORNO_PERSONALIDAD_LIMITE_CRITERIOS P1, CLIN_017_EFECTOS_ADVERSOS_ISRS P1, CLIN_018_ANTIPSICOTICOS_METABOLICOS P1, CLIN_019_LITIO_MONITOREO P1, HOSP_001_DELIRIUM_UCI P1, HOSP_008_SINDROME_NEUROLEPTICO_MALIGNO P1, HOSP_011_PARADIGMA_REDUCCION_DAÑOS P1, HOSP_013_TCA_BULIMIA_SIGNOS P1, HOSP_015_DELIRIUM_TREMENS_CLINICA P1, HOSP_020_PSICOSIS_BREVE P1, REAL_GEN_GAD_001_A P1, REAL_GEN_PTSD_003_A P1, REAL_GEN_SUD_001_A P1, REAL_GEN_NCD_001_A P1, REAL_GEN_ASD_003_A P1, NEW_001_BDD P1, NEW_002_LEWY P1, NEW_003_TOURETTE P1, NEW_004_OPIOID_OVERDOSE P1, NEW_005_SOMATIC_SYMPTOM P1, NEW_006_PROLONGED_GRIEF P1, NEW_007_AGORAPHOBIA P1, NEW_008_SCHIZOAFFECTIVE P1.

### 2.2 El título visible regala la respuesta (31 casos)
Palabras del título coinciden con la respuesta esperada. Algunas coincidencias son inocuas (p. ej. «ansiedad» en un caso de ansiedad cuya pregunta es otra); decide caso por caso. Se corrige en `EDITAR_JUEGO.md`.

Casos: EDU_03_AFECTO, EDU_06_NEURO, EDU_08_IMPULSOS, EDU_09_TOC, EDU_10_SUBST, EDU_12_ORG, EDU_21_ANSIEDAD_GAD, CLIN_002_FOBIA_SOCIAL, CLIN_007_TOC_INSIGHT, CLIN_008_HIPOCONDRIA, CLIN_010_TRASTORNO_FACTICIO, CLIN_012_DUELO_COMPLICADO, CLIN_013_INSOMNIO, CLIN_017_EFECTOS_ADVERSOS_ISRS, CLIN_019_LITIO_MONITOREO, HOSP_002_DEMENCIA_VASCULAR, HOSP_003_DEPRESION_POSTPARTO, HOSP_013_TCA_BULIMIA_SIGNOS, HOSP_015_DELIRIUM_TREMENS_CLINICA, HOSP_020_PSICOSIS_BREVE, REAL_GEN_GAD_001_A, REAL_GEN_SAD_001_A, REAL_GEN_BIP_003_A, REAL_GEN_SUD_001_A, REAL_GEN_NCD_001_A, REAL_GEN_TCA_001_A, HOSP_021_TDPM, NEW_002_LEWY, NEW_004_OPIOID_OVERDOSE, NEW_006_PROLONGED_GRIEF, NEW_008_SCHIZOAFFECTIVE.

### 2.3 Distractores sin «¿por qué no?» (16 preguntas)
El juego solo muestra lo que existe en `explanation.why_not`; estas opciones quedan sin explicación al fallar.

EDU_01_HIST P2 (1), EDU_03_AFECTO P2 (3), EDU_04_ANSIEDAD P2 (2), EDU_05_TEPT P2 (1), EDU_06_NEURO P2 (3), EDU_07_TDAH P2 (2), EDU_08_IMPULSOS P2 (3), EDU_09_TOC P2 (3), EDU_10_SUBST P2 (3), EDU_12_ORG P2 (3), EDU_16_URGENCIAS P2 (3), EDU_17_SEXUAL P2 (3), EDU_18_TCA P2 (3), EDU_19_PERS P2 (2), EDU_20_TALLER P2 (3), EDU_21_ANSIEDAD_GAD P2 (3).

### 2.4 Explicación única en casos con varias preguntas (17 casos)
Ninguna pregunta tiene `rationale` propio: la pregunta 2 muestra la explicación de la 1. Casos: EDU_01_HIST, EDU_03_AFECTO, EDU_04_ANSIEDAD, EDU_05_TEPT, EDU_06_NEURO, EDU_07_TDAH, EDU_08_IMPULSOS, EDU_09_TOC, EDU_10_SUBST, EDU_11_PSIC, EDU_12_ORG, EDU_16_URGENCIAS, EDU_17_SEXUAL, EDU_18_TCA, EDU_19_PERS, EDU_20_TALLER, EDU_21_ANSIEDAD_GAD.

### 2.5 Dificultad desequilibrada
fácil 28 · media 65 · difícil 2 (EDU_04_ANSIEDAD, NEW_008_SCHIZOAFFECTIVE). El filtro «difícil» repite siempre los mismos pacientes.

## 3. Mejoras no clínicas (menor prioridad)

- Los modales no atrapan el foco ni cierran con Esc (accesibilidad con teclado).
- `assets/sprites/*_out.png` se publican sin que el juego los use.
- Revisar en un teléfono real el panel de feedback tras responder: en mi captura, tomada a mitad de animación, la recompensa se superponía con la barra superior. No confirmé si se asienta bien.
- Sin probar: instalación como app en iOS/Android y progreso tras varias guardias.

## 4. Criterios sugeridos para el revisor clínico

1. **Defendibilidad:** ¿la respuesta se sostiene con la viñeta y el DSM-5-TR/CIE-11 vigentes, sin depender de información que el caso no da?
2. **Mejor respuesta única:** ¿algún distractor podría defenderse como correcto en otra lectura?
3. **Nivel:** ¿corresponde a licenciatura (y no a especialidad) según el campo `educational_level`?
4. **Seguridad:** en casos de suicidio, delirium o fármacos (litio, antipsicóticos), ¿la conducta indicada es la que se debe enseñar?
5. **Lenguaje:** sin estigma, sin diagnósticos como etiqueta de la persona.

Sobre el alcance: no hice juicio clínico de fondo sobre las respuestas; los avisos son formales (longitud, título, cobertura de explicaciones). La validez clínica requiere la lectura de quien firme el contenido.
