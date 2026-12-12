# Hoja de revisión clínica y de respuestas

Generada desde `data/cases_v1.json` (95 casos, 112 preguntas). La respuesta correcta aparece marcada con ✅; no es una prueba a ciegas.

**Cómo usarla.** Por pregunta, marca cuatro cosas: (1) la respuesta correcta es clínicamente defendible con el texto del caso; (2) los distractores son plausibles pero inequívocamente peores; (3) la longitud y el estilo de las opciones no delatan la correcta; (4) el título visible no regala el diagnóstico. Las banderas ⚑ son avisos automáticos, no veredictos: revísalos primero.

Las correcciones se hacen en `data/cases_v1.json` (y `npm run split`) o, para título y dificultad, en `EDITAR_JUEGO.md`. Hay una versión en hoja de cálculo: `docs/revision_respuestas.csv`.

---

## REAL_GEN_SCH_001_A — Psicosis y Criterios Clínicos: Fenomenología y Criterios

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Esquizofrenia: Fenomenología y Criterios

**Historia clínica**

> La esquizofrenia es un trastorno mental grave que implica una distorsión significativa de la realidad. Se caracteriza por síntomas positivos (alucinaciones, delirios, habla desorganizada), síntomas negativos (aplanamiento afectivo, alogia, avolición) y déficits cognitivos. Para el diagnóstico, los signos deben persistir al menos 6 meses, con un mes de síntomas activos, causando un deterioro marcado en el funcionamiento social o laboral.

**Pregunta 1.** Identifique el descriptor fenomenológico más relevante asociado a los síntomas positivos de la esquizofrenia.

- ✅ Delirios, alucinaciones y/o habla desorganizada
- ❌ Insomnio de conciliación — *Es un síntoma inespecífico presente en ansiedad, depresión y múltiples condiciones médicas, no definitorio de psicosis.*
- ❌ Crisis de pánico — *Corresponde a trastornos de ansiedad; aunque puede haber ansiedad en psicosis, no es el rasgo nuclear.*
- ❌ Compulsiones de limpieza — *Son características del Trastorno Obsesivo-Compulsivo (TOC), no de la desorganización conductual psicótica.*

**Explicación mostrada al jugador:** La esquizofrenia se define centralmente por la distorsión de la realidad. Los síntomas positivos incluyen alteraciones del contenido del pensamiento (delirios), de la percepción (alucinaciones) y del curso del pensamiento/lenguaje (habla desorganizada).

**Mensaje para llevarse:** El diagnóstico requiere la presencia de distorsión de la realidad (síntomas positivos) y persistencia temporal (>6 meses).

⚑ respuesta correcta mucho más larga (47 vs 24 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SCH_002_A — Psicosis y Criterios Clínicos: Heterogeneidad Clínica

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Esquizofrenia: Heterogeneidad Clínica

**Historia clínica**

> La clínica es heterogénea: los síntomas positivos reflejan una exageración de funciones normales, mientras que los negativos implican una pérdida de capacidades. El deterioro cognitivo (atención, memoria de trabajo, funciones ejecutivas) es un predictor clave del pronóstico funcional. El diagnóstico requiere excluir causas orgánicas y trastornos del estado de ánimo con características psicóticas.

**Pregunta 1.** ¿Qué hallazgo clínico representa la 'exageración de funciones normales' (síntomas positivos) descrita en el texto?

- ✅ Contenido delirante
- ❌ Insomnio de conciliación — *Es una alteración del sueño, no un síntoma psicótico nuclear.*
- ❌ Crisis de pánico — *Es una descarga autonómica aguda, no una distorsión cognitiva de la realidad.*
- ❌ Compulsiones de limpieza — *Son conductas repetitivas dirigidas a reducir ansiedad, típicas del espectro obsesivo.*

**Explicación mostrada al jugador:** Los síntomas positivos se definen como la presencia de fenómenos que no deberían estar ahí (exageración/distorsión). El contenido delirante es la producción de creencias falsas, ajustándose a esta definición.

**Mensaje para llevarse:** Diferenciar síntomas positivos (exceso/distorsión) de negativos (déficit) y cognitivos es esencial, ya que estos últimos predicen mejor la funcionalidad.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SUI_001_A — Suicidio: Fenomenología y Definiciones

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El suicidio es un problema de salud pública. Clínicamente, es crucial diferenciar entre: ideación suicida (pensamientos de muerte), planificación (método y oportunidad) e intento (conducta autolesiva con intención letal). Trastornos como depresión mayor y bipolaridad aumentan el riesgo en fases agudas.

**Pregunta 1.** Identifique el descriptor fenomenológico que corresponde a 'pensamientos de muerte' sin conducta activa.

- ✅ Ideación suicida
- ❌ Hipervigilancia — *Es un estado de alerta sensorial aumentado, típico de ansiedad o TEPT.*
- ❌ Fatiga crónica — *Es un síntoma somático/energético de la depresión, no un pensamiento suicida per se.*
- ❌ Logorrea — *Es un aumento en el flujo del habla, típico de la manía.*

**Explicación mostrada al jugador:** La ideación suicida se refiere exclusivamente al contenido del pensamiento (deseo de morir o matarse) antes de que exista un acto conductual. Es el término estándar en la OMS, el DSM-5 y la suicidología clínica.

**Mensaje para llevarse:** Es vital distinguir ideación (pensamiento) de intento (acción), ya que la presencia de planificación marca la transición a alto riesgo.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SUI_002_A — Suicidio: Factores de Riesgo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> La evaluación del riesgo distingue factores estáticos (historia, género) de dinámicos (desesperanza, acceso a medios, intoxicación). La prevención prioriza la restricción de medios letales y el tratamiento de la patología de base.

**Pregunta 1.** Identifique el factor de riesgo dinámico (modificable) mencionado en el texto.

- ✅ Desesperanza
- ❌ Historial de intentos previos — *Es un factor estático (histórico); no se puede borrar lo que ya ocurrió.*
- ❌ Género masculino — *Se considera un factor demográfico estático en los modelos de riesgo tradicionales.*
- ❌ Antecedentes familiares — *Es un factor genético/histórico inmutable.*

**Explicación mostrada al jugador:** La desesperanza es un estado cognitivo-emocional fluido que puede cambiar con intervención terapéutica, clasificándose como factor dinámico, a diferencia de la historia personal que es inmutable.

**Mensaje para llevarse:** La intervención en crisis se enfoca en los factores dinámicos (desesperanza, acceso a armas, intoxicación) porque son los únicos que podemos modificar en agudo.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_DEP_001_A — Adulto con dos semanas de tristeza: ¿qué criterio pesa más?

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Depresivo Mayor: Criterios Diagnósticos

**Historia clínica**

> El Trastorno Depresivo Mayor se define por la presencia de al menos 5 síntomas durante un mínimo de 2 semanas, incluyendo obligatoriamente estado de ánimo deprimido o anhedonia. Otros síntomas incluyen cambios en peso/apetito, insomnio/hipersomnia, agitación/retraso psicomotor, fatiga, culpa excesiva e ideas de muerte o suicidio, y dificultad para concentrarse o tomar decisiones. La etiología abarca factores monoaminérgicos, inflamatorios y neuroendocrinos.

**Pregunta 1.** Identifique uno de los dos síntomas cardinales obligatorios del criterio A para el diagnóstico.

- ✅ Estado de ánimo deprimido o anhedonia
- ❌ Déficit de atención — *La dificultad para concentrarse es frecuente en el TDM (criterio A9 del DSM-5), pero no es obligatoria ni definitoria por sí misma.*
- ❌ Tics motores — *Sugieren Trastorno de Tourette o efectos extrapiramidales, no depresión.*
- ❌ Ecolalia — *Es un síntoma de desorganización del lenguaje asociado a psicosis o autismo.*

**Explicación mostrada al jugador:** Para diagnosticar TDM, es requisito indispensable ('sine qua non') la presencia de ánimo deprimido o anhedonia (pérdida de interés). Sin uno de estos, no se cumple el criterio A.

**Mensaje para llevarse:** Regla de oro: 5 síntomas por 2 semanas, y uno DEBE ser tristeza o anhedonia.

⚑ respuesta correcta mucho más larga (37 vs 19 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ADHD_001_A — Trastorno del Neurodesarrollo: Fenotipo y Evolución

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TDAH: Fenotipo y Evolución

**Historia clínica**

> El TDAH es un trastorno del neurodesarrollo caracterizado por patrones persistentes de inatención (desviación de tareas, falta de persistencia) y/o hiperactividad-impulsividad que interfieren con el funcionamiento. Aunque inicia en la infancia, los síntomas frecuentemente persisten en la adultez, donde la hiperactividad motora puede transformarse en una sensación de inquietud interna.

**Pregunta 1.** Identifique el descriptor fenomenológico asociado a la dimensión de inatención.

- ✅ Dificultad para sostener la atención
- ❌ Alucinaciones auditivas — *Son alteraciones sensoperceptivas (Psicosis), no atencionales.*
- ❌ Delirio persecutorio — *Es una alteración del contenido del pensamiento (Psicosis).*
- ❌ Anhedonia — *Es la incapacidad de disfrutar (Depresión/Esquizofrenia).*

**Explicación mostrada al jugador:** El texto define la inatención como desviación de tareas y falta de persistencia, lo cual equivale clínicamente a la dificultad para sostener la atención (vigilancia).

**Mensaje para llevarse:** En adultos, la hiperactividad se internaliza (inquietud), pero la inatención suele manifestarse como desorganización y falta de persistencia.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ADHD_002_A — Trastorno del Neurodesarrollo: Diagnóstico y Circuitos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TDAH: Diagnóstico y Circuitos

**Historia clínica**

> La etiología incluye alta heredabilidad y desregulación de circuitos frontoestriatales (dopamina/noradrenalina). Para el diagnóstico, los síntomas deben presentarse en dos o más contextos (ej. casa y escuela) y no explicarse mejor por otro trastorno. No existen biomarcadores definitivos; la evaluación se basa en la historia clínica y escalas estandarizadas.

**Pregunta 1.** ¿Qué consecuencia clínica se deriva directamente de la desregulación de los circuitos frontoestriatales mencionados?

- ✅ Déficits en funciones ejecutivas
- ❌ Hipervigilancia autonómica — *Asociada a ansiedad y circuitos de la amígdala/locus coeruleus.*
- ❌ Fatiga crónica — *Síntoma inespecífico de depresión o condiciones médicas.*
- ❌ Logorrea — *Síntoma de manía (aceleración del pensamiento).*

**Explicación mostrada al jugador:** Los circuitos frontoestriatales gobiernan las funciones ejecutivas (memoria de trabajo, inhibición, planificación). Su disfunción es la base neurobiológica del TDAH.

**Mensaje para llevarse:** El TDAH es un trastorno de las funciones ejecutivas. El diagnóstico es estrictamente clínico y requiere afectación transversal (varios contextos).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_DELIR_001_A — Delirium: Fenomenología Aguda

*Dificultad:* media · *Nivel:* especialidad · *Tipo:* razonamiento_clinico

**Historia clínica**

> El delirium es una alteración aguda de la atención (capacidad reducida para dirigir, centrar y mantener la atención) y la conciencia. Se distingue por su inicio rápido (horas a días) y su curso fluctuante durante el día. Es una urgencia médica frecuente, precipitada por enfermedades sistémicas, fármacos, o abstinencia de sustancias.

**Pregunta 1.** Identifique el descriptor fenomenológico cardinal que distingue al delirium de la demencia.

- ✅ Inicio agudo y fluctuación del nivel de conciencia
- ❌ Hipervigilancia aislada — *Puede verse en delirium hiperactivo, pero no es el rasgo definitorio universal (existe el hipoactivo).*
- ❌ Fatiga crónica — *Síntoma constitucional inespecífico de larga evolución.*
- ❌ Deterioro de memoria a largo plazo — *Característico de demencias (Alzheimer), no del delirium primario.*

**Explicación mostrada al jugador:** La clave diagnóstica es el perfil temporal: inicio súbito (agudo) y fluctuación (aparece y desaparece en el día). Esto lo separa de procesos neurocognitivos crónicos y estables.

**Mensaje para llevarse:** Ante una alteración de conciencia aguda y fluctuante, piensa en Delirium (urgencia médica) antes que en Demencia o Psiquiatría.

⚑ respuesta correcta mucho más larga (50 vs 34 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_DELIR_002_A — Delirium: Fisiopatología y Manejo

*Dificultad:* media · *Nivel:* especialidad · *Tipo:* razonamiento_clinico

**Historia clínica**

> La fisiopatología del delirium implica desequilibrios en neurotransmisores (ej. déficit de acetilcolina, exceso de dopamina), neuroinflamación y estrés oxidativo. El manejo es etiológico: identificar y tratar la causa médica subyacente, asegurar medidas de soporte (hidratación, orientación) y minimizar estresores ambientales.

**Pregunta 1.** Basado en el texto, ¿cuál es el pilar fundamental del manejo del delirium?

- ✅ Identificar y tratar la causa médica subyacente
- ❌ Uso rutinario de antipsicóticos — *Solo se indican si hay agitación severa; no tratan la causa y pueden empeorar el cuadro.*
- ❌ Contención física inmediata — *Medida de último recurso por riesgo de lesiones y aumento de agitación.*
- ❌ Psicoterapia intensiva — *El paciente no tiene capacidad atencional para participar en psicoterapia.*

**Explicación mostrada al jugador:** Dado que el delirium es secundario a una noxa médica (infección, fármaco), la resolución depende de tratar esa causa. El manejo sintomático es secundario.

**Mensaje para llevarse:** El delirium no es una enfermedad en sí misma, sino un signo de disfunción cerebral aguda. Busca la causa.

⚑ respuesta correcta mucho más larga (47 vs 31 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_BIP_001_A — Trastorno del Afecto: Definiciones

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Bipolar: Definiciones

**Historia clínica**

> El Trastorno Bipolar se caracteriza por la alternancia de episodios anímicos. El Tipo I requiere al menos un episodio de Manía (ánimo elevado/irritable ≥1 semana, con deterioro funcional grave). El Tipo II implica episodios de Hipomanía (≥4 días, cambio observable sin deterioro grave) y Depresión Mayor. La distinción entre manía e hipomanía es crítica para el diagnóstico.

**Pregunta 1.** Identifique el descriptor fenomenológico central de la fase maníaca.

- ✅ Ánimo elevado, expansivo o irritable (con aumento de energía)
- ❌ Déficit de atención — *Puede haber distractibilidad en manía, pero es secundario a la taquipsiquia, no el síntoma central.*
- ❌ Tics motores — *Síntoma neurológico/Tourette.*
- ❌ Ecolalia — *Repetición patológica del habla, inespecífico (autismo/catatonia).*

**Explicación mostrada al jugador:** El núcleo de la manía es la alteración del ánimo (elevado, expansivo O irritable) junto con un aumento anormal de la actividad o la energía. Sin esto, no hay diagnóstico de bipolaridad.

**Mensaje para llevarse:** La diferencia clave entre Bipolar I y II es la intensidad de la elevación: Manía (grave, ≥7 días o cualquier duración si requiere hospitalización) vs Hipomanía (leve, ≥4 días, sin hospitalización).

⚑ respuesta correcta mucho más larga (61 vs 19 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_BIP_002_A — Trastorno del Afecto: Neurobiología y Manejo

*Dificultad:* media · *Nivel:* especialidad · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Bipolar: Neurobiología y Manejo

**Historia clínica**

> Los modelos neurobiológicos implican desregulación de sistemas monoaminérgicos, alteraciones en ritmos circadianos y señalización intracelular. El Litio sigue siendo el tratamiento estándar ('gold standard'), junto con otros estabilizadores del ánimo y antipsicóticos atípicos, esenciales tanto para el manejo agudo de la manía como para el mantenimiento y prevención de recaídas.

**Pregunta 1.** Basado en el texto, ¿cuál es el fármaco considerado estándar de oro para el mantenimiento y prevención de recaídas?

- ✅ Litio
- ❌ Benzodiacepinas — *Son coadyuvantes para agitación aguda o sueño, pero no estabilizan el ánimo ni previenen recaídas a largo plazo.*
- ❌ Antidepresivos Tricíclicos — *Pueden inducir viraje a manía (switch) y no son la primera línea de mantenimiento.*
- ❌ Estimulantes — *Están contraindicados en manía aguda ya que empeoran el cuadro.*

**Explicación mostrada al jugador:** El texto explicita que el Litio es el 'gold standard'. Clínicamente, es el único fármaco con evidencia robusta antisuicida y preventiva a largo plazo en TB.

**Mensaje para llevarse:** En Trastorno Bipolar, la prioridad es la estabilización del ánimo; el Litio es el pilar del tratamiento preventivo.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ASD_001_A — Autismo: Dominios Nucleares

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Trastorno del Espectro Autista (TEA) se define por déficits persistentes en dos dominios: 1) Comunicación e interacción social (reciprocidad emocional, comunicación no verbal), y 2) Patrones restringidos y repetitivos de comportamiento (rigidez, intereses fijos).

**Pregunta 1.** Identifique el descriptor clínico correspondiente al primer dominio diagnóstico mencionado.

- ✅ Dificultades persistentes en la reciprocidad socioemocional
- ❌ Hipervigilancia autonómica — *Es un síntoma de ansiedad o TEPT.*
- ❌ Fatiga crónica — *Inespecífico, común en depresión o condiciones médicas.*
- ❌ Logorrea — *Habla acelerada típica de episodios maníacos.*

**Explicación mostrada al jugador:** El Criterio A del DSM-5 para TEA exige déficits en la comunicación e interacción social, siendo la reciprocidad (ida y vuelta emocional) un componente clave.

**Mensaje para llevarse:** El TEA se diagnostica por la díada: Déficit Social + Conductas Repetitivas/Restringidas.

⚑ respuesta correcta mucho más larga (59 vs 26 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ASD_002_A — Autismo: Neurobiología y Clínica

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> La etiología del TEA es genética y ambiental. Los hallazgos incluyen conectividad atípica y alteraciones en el procesamiento sensorial (hiper o hiporreactividad a estímulos). La intervención temprana mejora el pronóstico.

**Pregunta 1.** ¿Qué manifestación clínica se deriva directamente de las alteraciones en el procesamiento sensorial descritas?

- ✅ Hiper o hiporreactividad a estímulos sensoriales
- ❌ Alucinaciones auditivas complejas — *Son percepciones sin objeto (psicosis), distintas de la percepción alterada de un estímulo real (TEA).*
- ❌ Delirios de control — *Síntoma de primer rango de esquizofrenia.*
- ❌ Aplanamiento afectivo — *Síntoma negativo de esquizofrenia; en TEA hay dificultad expresiva, no necesariamente falta de vivencia afectiva.*

**Explicación mostrada al jugador:** Las alteraciones sensoriales (ej. molestia extrema con ruidos, fascinación con luces) son parte del Criterio B del TEA y reflejan la conectividad atípica.

**Mensaje para llevarse:** La desregulación sensorial es tan prevalente en TEA que se incorporó formalmente como criterio diagnóstico en el DSM-5.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_PTSD_001_A — TEPT: Clusters Sintomáticos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El TEPT implica síntomas por >1 mes tras trauma. Clusters: 1) Intrusión (flashbacks, pesadillas), 2) Evitación, 3) Alteraciones cognitivas/anímicas negativas, 4) Hiperalerta (hipervigilancia).

**Pregunta 1.** Identifique un síntoma característico del clúster de 'Intrusión'.

- ✅ Recuerdos angustiosos recurrentes (flashbacks)
- ❌ Aplanamiento afectivo — *Más asociado a esquizofrenia o al cluster de evitación/anestesia emocional, no intrusión.*
- ❌ Fuga de ideas — *Síntoma cardinal de la manía.*
- ❌ Verborrea — *Aumento del flujo del habla, típico de ansiedad o manía.*

**Explicación mostrada al jugador:** La intrusión se define como la reexperimentación involuntaria del evento traumático. Los flashbacks son la forma más severa de intrusión.

**Mensaje para llevarse:** Para diagnosticar TEPT se requiere al menos un síntoma de intrusión; es la 'huella' del trauma que invade el presente.

⚑ respuesta correcta mucho más larga (46 vs 21 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_PTSD_002_A — TEPT: Neurobiología y Emoción

*Dificultad:* media · *Nivel:* especialidad · *Tipo:* razonamiento_clinico

**Historia clínica**

> La neurobiología del TEPT muestra hiperactividad de la amígdala (miedo) y fallo en la regulación prefrontal (freno). Esto explica la dificultad para regular la respuesta emocional y la extinción del miedo.

**Pregunta 1.** ¿Qué manifestación clínica resulta de la falla en la regulación prefrontal sobre la amígdala?

- ✅ Dificultad para regular la respuesta emocional (disregulación)
- ❌ Aplanamiento afectivo total — *El TEPT suele cursar con *exceso* de reactividad emocional (o alternancia con entumecimiento), no aplanamiento constante.*
- ❌ Euforia persistente — *Característica de la manía.*
- ❌ Amnesia anterógrada — *Dificultad para crear memorias nuevas (ej. Korsakoff), no típica de TEPT (donde hay amnesia del trauma).*

**Explicación mostrada al jugador:** El córtex prefrontal normalmente inhibe la amígdala. Si falla, la respuesta de miedo/emoción se vuelve descontrolada y persistente.

**Mensaje para llevarse:** El TEPT es una falla en los mecanismos de extinción del miedo; el cerebro 'no aprende' que ya está a salvo.

⚑ respuesta correcta mucho más larga (62 vs 27 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SLEEP_001_A — Parasomnias: Fenomenología

*Dificultad:* media · *Nivel:* especialidad · *Tipo:* razonamiento_clinico

**Historia clínica**

> Las parasomnias son eventos físicos indeseables al dormir. Incluyen sonambulismo (NREM) y trastorno conductual del sueño REM (actuación de sueños). Se manifiestan como conductas automáticas o complejas durante el sueño.

**Pregunta 1.** Identifique el descriptor fenomenológico central de las parasomnias descrito.

- ✅ Conductas automáticas o complejas durante el sueño
- ❌ Hipervigilancia nocturna — *Síntoma de insomnio o ansiedad.*
- ❌ Hipersomnia diurna aislada — *Sugiere Narcolepsia o Apnea, no parasomnia primariamente.*
- ❌ Parálisis total al despertar — *Es la parálisis del sueño, un tipo específico, pero 'conductas automáticas' abarca mejor el grupo descrito (sonambulismo/REM).*

**Explicación mostrada al jugador:** Lo definitorio de la parasomnia es la 'conducta' o 'experiencia' superpuesta al sueño, no la cantidad de sueño (insomnio/hipersomnia).

**Mensaje para llevarse:** Es crucial distinguir parasomnias NREM (confusión, amnesia, infancia) de REM (actuación de sueños, riesgo neurodegenerativo).

⚑ respuesta correcta mucho más larga (50 vs 28 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SEX_001_A — Disfunciones Sexuales: Definición

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Las disfunciones sexuales son alteraciones clínicamente significativas en la capacidad de responder sexualmente o experimentar placer (deseo, excitación, orgasmo). Etiología biopsicosocial.

**Pregunta 1.** Identifique el descriptor fenomenológico esencial de la disfunción sexual.

- ✅ Dificultades en la respuesta sexual o el placer
- ❌ Alucinaciones visuales — *Psicosis.*
- ❌ Fuga de ideas — *Manía.*
- ❌ Compulsiones — *TOC (salvo que sea compulsión sexual, pero eso es adicción/impulsos, no disfunción por déficit).*

**Explicación mostrada al jugador:** La definición nuclear es la falla en el ciclo de respuesta sexual humana (Deseo-Excitación-Orgasmo).

**Mensaje para llevarse:** Para ser trastorno, la disfunción debe causar malestar clínicamente significativo; si no hay distrés, es una variación, no una patología.

⚑ respuesta correcta mucho más larga (47 vs 22 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_HIST_001_A — Historia de la Psiquiatría: Evolución Conceptual

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> La historia de la psiquiatría refleja la evolución de las concepciones de la enfermedad mental, influenciada por cambios culturales y científicos. Desde explicaciones morales y sobrenaturales tempranas, hasta los modelos biomédicos y psicosociales contemporáneos, la teoría y práctica psiquiátrica han experimentado una profunda transformación hacia la medicina basada en evidencia y los derechos humanos.

**Pregunta 1.** Identifique el paradigma integrador dominante en la práctica psiquiátrica actual descrito en el texto.

- ✅ Modelo biomédico y psicosocial basado en evidencia
- ❌ Modelo sobrenatural y moral — *Corresponde a etapas 'tempranas' de la historia, no a la práctica contemporánea.*
- ❌ Institucionalización asilar exclusiva — *Es un modelo histórico de custodia que ha sido reemplazado por la atención comunitaria y derechos humanos.*
- ❌ Enfoque puramente psicodinámico — *Aunque relevante, el modelo actual es integrador (biopsicosocial), no restringido a una sola escuela.*

**Explicación mostrada al jugador:** El texto describe una transición histórica que culmina en la integración de modelos ('biomédicos y psicosociales') y la adopción de la 'medicina basada en evidencia' como estándar actual.

**Mensaje para llevarse:** La psiquiatría moderna no rechaza lo biológico ni lo social, sino que los integra bajo el paraguas de la evidencia científica.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_01_HIST — Evaluación: Signos de Psicosis Activa

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Paciente de 28 años. Motivo: 'mis vecinos me vigilan'. Evolución: 5 meses de deterioro funcional. Observación: higiene deficiente, contacto visual pobre, actitud suspicaz. Conducta: hipervigilante. Pensamiento: contenido con ideas de autorreferencia ('cuando la gente ríe, es por mí'). Niega alucinaciones. Signos vitales estables.

**Pregunta 1 de 2.** ¿Qué hallazgo del examen mental apoya con mayor especificidad un proceso psicótico activo?

- ✅ Ideas de autorreferencia con suspicacia
- ❌ Higiene deficiente — *Puede verse en depresión grave, demencia o autismo.*
- ❌ Latencia del discurso — *La latencia del discurso (pausa antes de responder) es inespecífica y puede verse en depresión, timidez o procesamiento cognitivo lento; no es un signo de psicosis activa por sí solo.*
- ❌ Contacto visual pobre — *El contacto visual pobre es inespecífico (ansiedad social, TEA, timidez cultural); no tiene valor diagnóstico para psicosis si no se acompaña de otros signos como las ideas de referencia.*

**Explicación mostrada al jugador:** Las ideas de autorreferencia son un síntoma positivo (distorsión del contenido del pensamiento) inequívoco de psicosis. La higiene y el contacto visual son signos de deterioro inespecíficos.

**Mensaje para llevarse:** En un primer episodio psicótico, prioriza descartar causas metabólicas (tiroides) y tóxicas antes que buscar causas estructurales raras.

⚑ respuesta correcta mucho más larga (39 vs 21 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Estudios iniciales para descartar causa orgánica (médica/neurológica):

- ✅ Biometría hemática, TSH/T4 y tamiz toxicológico
- ❌ Resonancia magnética funcional (fMRI) — *Es una herramienta de investigación, no de diagnóstico clínico rutinario.*
- ❌ Punción lumbar inmediata — *Invasiva; se reserva para sospecha de infección (fiebre, rigidez nuca) que este paciente no tiene.*
- ❌ Electroencefalograma (EEG) de rutina — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 1

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_03_AFECTO — Trastorno del Estado de Ánimo: Rasgos Melancólicos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Depresión: Rasgos Melancólicos

**Historia clínica**

> 50 años. 6 semanas de ánimo bajo y anhedonia. Empeoramiento matutino ('peor por las mañanas'). Despertar precoz (3:00 am). Pérdida de peso significativa y culpa excesiva.

**Pregunta 1 de 2.** Identifique el especificador del episodio depresivo más probable.

- ✅ Con rasgos melancólicos
- ❌ Con rasgos atípicos — *Se caracteriza por reactividad del humor, parálisis plúmbea y síntomas vegetativos inversos (comer/dormir mucho).*
- ❌ Con ansiedad — *El especificador DSM-5 'con angustia ansiosa' requiere síntomas de tensión, agitación o miedo a perder el control predominantes. Este caso muestra el perfil biológico melancólico (empeoramiento matutino, insomnio terminal, pérdida de peso) sin que la ansiedad sea el síntoma dominante.*
- ❌ Patrón estacional — *Requiere relación temporal recurrente con estaciones del año (ej. invierno).*

**Explicación mostrada al jugador:** La tríada de insomnio terminal (despertar precoz), variación diurna (peor am) y anorexia/pérdida de peso define la Melancolía biológica clásica.

**Mensaje para llevarse:** Identificar melancolía es crucial porque suele responder mejor a fármacos duales o tricíclicos que a psicoterapia sola.

⚑ el título comparte con la respuesta: rasgos, melancolicos

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué síntoma sería característico de rasgos ATÍPICOS (opuesto al caso descrito)?

- ✅ Hipersomnia y aumento de apetito/peso
- ❌ Despertar precoz — *(sin explicación)*
- ❌ Variación diurna matutina — *(sin explicación)*
- ❌ Anhedonia absoluta — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_04_ANSIEDAD — Ansiedad: Diagnóstico Diferencial Orgánico

*Dificultad:* dificil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Mujer de 32 años con 'pánico'. Palpitaciones, intolerancia al calor, pérdida de peso. Bocio leve, exoftalmos y temblor fino. TA 155/95, FC 128, febrícula (37.8°C).

**Pregunta 1 de 2.** Diagnóstico médico prioritario a descartar antes de confirmar crisis de pánico:

- ✅ Tirotoxicosis / Tormenta Tiroidea
- ❌ Trastorno de Estrés Postraumático — *No explica la fiebre, el bocio ni el exoftalmos.*
- ❌ Simulación — *No se pueden simular signos vitales alterados (fiebre, taquicardia) ni hallazgos anatómicos (bocio).*
- ❌ Trastorno de personalidad — *Un trastorno de personalidad no explica signos vitales objetivos (TA 155/95, FC 128, febrícula) ni hallazgos anatómicos (bocio, exoftalmos); estos obligan a descartar una causa médica con perfil tiroideo antes de cualquier diagnóstico psiquiátrico.*

**Explicación mostrada al jugador:** La presencia de bocio, exoftalmos y fiebre asociada a taquicardia son signos de organicidad (tiroides). El Pánico es un diagnóstico de exclusión.

**Mensaje para llevarse:** Taquicardia + Pérdida de Peso + Calor = Piensa en Tiroides. No psiquiatrices síntomas vitales alterados.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Estudio inicial confirmatorio:

- ✅ Perfil tiroideo (TSH, T4 libre)
- ❌ Prueba de provocación con CO2 — *Usada en investigación de pánico, pero aquí la prioridad es la causa metabólica.*
- ❌ Resonancia magnética — *(sin explicación)*
- ❌ Electroencefalograma — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 2

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_05_TEPT — TEPT: Diagnóstico Sindromático

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Tras asalto hace 2 meses. Flashbacks, pesadillas, evitación e hipervigilancia. Disfunción laboral.

**Pregunta 1 de 2.** ¿Qué síntoma corresponde al clúster de Intrusión?

- ✅ Flashbacks (reexperimentación)
- ❌ Evitación de lugares — *La evitación de lugares relacionados con el trauma pertenece al Clúster C del TEPT (evitación activa), no al Clúster B de reexperimentación. Los flashbacks son la manifestación más característica y diagnóstica del TEPT.*
- ❌ Irritabilidad — *La irritabilidad y los estallidos de ira pertenecen al Clúster E (alteraciones de activación/reactividad) del TEPT; son frecuentes pero no definen el diagnóstico con la especificidad de los flashbacks (Clúster B).*
- ❌ Anhedonia — *La anhedonia y el embotamiento afectivo pertenecen al Clúster D del TEPT (alteraciones cognitivas y del estado de ánimo). Aunque es un síntoma importante, los flashbacks son el criterio más distintivo del TEPT frente a otros trastornos.*

**Explicación mostrada al jugador:** El TEPT requiere >1 mes de síntomas. Los flashbacks son la marca distintiva de la intrusión traumática.

**Mensaje para llevarse:** La cronología define el diagnóstico: Reacción normal (<3 días) -> Estrés Agudo (<1 mes) -> TEPT (>1 mes).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Diagnóstico sindromático más probable con 2 meses de evolución:

- ✅ Trastorno de Estrés Postraumático (TEPT)
- ❌ Trastorno de Estrés Agudo — *Solo válido durante el primer mes (3 días a 4 semanas) post-trauma.*
- ❌ Trastorno de Adaptación — *Se usa cuando no se cumplen criterios completos de TEPT (ej. faltan flashbacks) o el estresor es menor.*
- ❌ Fobia específica — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 1

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_06_NEURO — Neurodesarrollo: Autismo Nivel 1 en Adultos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Autismo Nivel 1 en Adultos

**Historia clínica**

> Ingeniero de 35 años. Dificultad persistente en reciprocidad social, literalidad extrema en el lenguaje, problemas para leer indirectas. Patrones restrictivos: rituales rígidos de organización; distrés notable si se alteran. Intereses circunscritos, colecciona datos de un tema específico. Historia: reporta 'siempre fui así', pocos amigos en infancia, preferencias por rutinas. No hay historia de delirios, alucinaciones ni deterioro cognitivo progresivo.

**Pregunta 1 de 2.** ¿Cuál es el diagnóstico más probable para este paciente?

- ✅ Trastorno del Espectro Autista (Nivel 1)
- ❌ Trastorno de Personalidad Obsesivo-Compulsiva — *El TPOC se centra en el orden y control, pero no presenta necesariamente déficits en la lectura de señales sociales.*
- ❌ Esquizofrenia — *No hay síntomas psicóticos y el curso es estable desde la infancia.*
- ❌ TDAH exclusivamente — *La presentación incluye déficits sociales característicos del TEA, no solo inatención.*

**Explicación mostrada al jugador:** El TEA se define por la díada de déficit social + patrones restrictivos presentes desde el desarrollo temprano.

**Mensaje para llevarse:** En adultos 'funcionales', busca la literalidad y la historia infantil para diferenciar TEA de trastornos de personalidad.

⚑ el título comparte con la respuesta: nivel

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué elemento anamnéstico es indispensable para confirmar el diagnóstico en la adultez?

- ✅ Historia de déficits sociales y rigidez desde la infancia temprana
- ❌ Conflicto laboral reciente — *(sin explicación)*
- ❌ Respuesta a ISRS — *(sin explicación)*
- ❌ Puntaje alto en escala de tamizaje aislada — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (66 vs 42 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_07_TDAH — Trastorno del Neurodesarrollo: Fenotipo Adulto

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TDAH: Fenotipo Adulto

**Historia clínica**

> Femenina con fallas crónicas en funciones ejecutivas: procrastinación, olvidos y dificultad para sostener atención. Refiere impulsividad verbal. Describe 'inquietud interna' desde adolescencia; no necesariamente hiperactividad motora franca. Impacto: proyectos inconclusos, retrasos. Niega episodios de ánimo elevado (manía) o disminución de sueño sin fatiga. Ansiedad presente, secundaria a desorganización.

**Pregunta 1 de 2.** ¿Cuál es la manifestación clínica típica de la hiperactividad en el adulto?

- ✅ Inquietud subjetiva interna
- ❌ Correr y saltar excesivamente — *Típico de la infancia, raro en adultos por maduración y normas sociales.*
- ❌ Agresividad física — *La agresividad física no es una manifestación típica del TDAH en adultos; cuando está presente, sugiere trastornos comórbidos como TEI o TASP. La hiperactividad adulta se expresa como inquietud subjetiva, no como conducta agresiva.*
- ❌ Somnolencia diurna — *La somnolencia diurna sugiere un trastorno del sueño primario (narcolepsia, apnea), no TDAH. En el TDAH, la hiperactividad genera dificultad para 'bajar revoluciones' y descansar, pero no somnolencia diurna.*

**Explicación mostrada al jugador:** La hiperactividad motora infantil evoluciona hacia una sensación de desasosiego interno en el adulto. La ausencia de ciclicidad anímica descarta bipolaridad primaria.

**Mensaje para llevarse:** El TDAH es un trastorno del 'hacer' (ejecución), no del 'saber'. En adultos, la desorganización crónica es el sello distintivo.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Dato clave para diferenciar TDAH de Trastorno Bipolar en este caso:

- ✅ Ausencia de episodios de euforia y curso crónico estable
- ❌ Presencia de distracción — *Síntoma compartido por ambos trastornos (en manía/depresión también hay inatención), no discrimina por sí solo.*
- ❌ Quejas de memoria — *(sin explicación)*
- ❌ Inquietud motora — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (56 vs 24 car.)  
⚑ distractores sin «¿por qué no?»: 2

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_08_IMPULSOS — Control de Impulsos: Trastorno Explosivo Intermitente

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Masculino con estallidos de ira desproporcionados ante provocaciones mínimas (tráfico, filas). Episodios breves (<30 min), seguidos de culpa/remordimiento inmediatamente. No hay ganancia instrumental (no busca dinero ni poder). Niega consumo agudo de sustancias ni episodios maníacos.

**Pregunta 1 de 2.** Diagnóstico más probable ante la desproporción y falta de intencionalidad:

- ✅ Trastorno Explosivo Intermitente
- ❌ Trastorno de Personalidad Antisocial — *Utiliza la agresión de forma instrumental (para obtener algo) y típicamente carece de remordimiento.*
- ❌ Manía aguda — *La irritabilidad sería sostenida y acompañada de grandiosidad/insomnio, no episódica y breve.*
- ❌ Trastorno Límite de la Personalidad — *El TLP tiene inestabilidad crónica del afecto, miedo intenso al abandono, identidad difusa y autolesiones; la agresión surge como reacción al rechazo percibido. En el TEI, la agresión es episódica y desproporcionada al estímulo, con remordimiento posterior, sin el patrón crónico de relaciones inestables o miedo al abandono del TLP.*

**Explicación mostrada al jugador:** El TEI se caracteriza por la falla en resistir impulsos agresivos que son desproporcionados y no premeditados (impulsivos, no instrumentales).

**Mensaje para llevarse:** La presencia de remordimiento genuino post-episodio es un diferenciador clave entre TEI y psicopatía/antisocial.

⚑ el título comparte con la respuesta: trastorno, explosivo, intermitente

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Intervención de seguridad prioritaria ante riesgo de agresión:

- ✅ Plan de seguridad: identificar disparadores y retirar acceso a armas
- ❌ Ignorar el riesgo por la presencia de culpa — *(sin explicación)*
- ❌ Sedación forzada preventiva — *(sin explicación)*
- ❌ Confrontación directa durante la crisis — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (68 vs 43 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_09_TOC — Ansiedad y Conductas Repetitivas: Función de la Compulsión

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TOC: Función de la Compulsión

**Historia clínica**

> Paciente con obsesiones de contaminación (intrusivas, egodistónicas). Realiza lavado de manos 4 horas al día hasta sangrar (daño físico). Reconoce que la probabilidad de contagio es baja (insight conservado), pero la ansiedad lo obliga a continuar. Deterioro laboral severo.

**Pregunta 1 de 2.** ¿Cuál es la función conductual primaria de la compulsión en el ciclo del TOC?

- ✅ Neutralizar la ansiedad provocada por la obsesión (refuerzo negativo)
- ❌ Obtener placer directo (refuerzo positivo) — *Característica de las adicciones o impulsos, no del TOC (donde es egodistónico).*
- ❌ Higiene real necesaria — *El lavado compulsivo excede con creces cualquier estándar de higiene razonable (4 h/día hasta sangrar); responde a la neutralización de la ansiedad obsesiva, no a una necesidad higiénica real.*
- ❌ Confirmar una idea delirante — *El paciente reconoce que es excesivo (insight), lo que lo diferencia de la psicosis.*

**Explicación mostrada al jugador:** Las compulsiones son conductas repetitivas impulsadas por la necesidad de reducir el distrés de la obsesión, no por placer. El daño tisular indica una severidad que requiere tratamiento intensivo.

**Mensaje para llevarse:** El ciclo del TOC se mantiene por refuerzo negativo: la compulsión alivia la ansiedad momentáneamente, reforzando la conducta.

⚑ respuesta correcta mucho más larga (69 vs 42 car.)  
⚑ el título comparte con la respuesta: ansiedad

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué dato indica gravedad clínica severa en este caso?

- ✅ Tiempo invertido (>1 hora/día) y presencia de daño físico
- ❌ El contenido de contaminación (es común) — *(sin explicación)*
- ❌ La presencia de insight — *(sin explicación)*
- ❌ El lavado post-comida — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (57 vs 40 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_10_SUBST — Urgencias: Delirium Tremens

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> Alcohólico crónico, suspende consumo hace 48h. Presenta agitación, temblor, micropsias (alucinaciones visuales) y desorientación. Signos vitales: TA 160/100, FC 120, Temp 38.2°C (inestabilidad autonómica). Antecedente de convulsión reciente.

**Pregunta 1 de 2.** Diagnóstico de urgencia médica más probable:

- ✅ Delirium Tremens
- ❌ Encefalopatía de Wernicke — *Se presenta con confusión, ataxia y oftalmoplejia, pero no con tormenta autonómica.*
- ❌ Esquizofrenia paranoide — *No cursa con fiebre ni taquicardia severa.*
- ❌ Intoxicación aguda por cocaína — *El contexto de abstinencia alcohólica es el dato guía.*

**Explicación mostrada al jugador:** El Delirium Tremens es la forma más grave de abstinencia alcohólica, definida por alteración de conciencia + hiperactividad autonómica severa + alucinaciones.

**Mensaje para llevarse:** Ante un paciente agitado con fiebre y taquicardia tras dejar el alcohol, trata como Delirium Tremens: Benzodiacepinas + Tiamina.

⚑ el título comparte con la respuesta: delirium, tremens

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Pilar del manejo farmacológico agudo:

- ✅ Benzodiacepinas a dosis respuesta
- ❌ Antipsicóticos en monoterapia — *(sin explicación)*
- ❌ Antidepresivos — *(sin explicación)*
- ❌ Betabloqueadores aislados — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_11_PSIC — Psicosis: Fenomenología y Criterios

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> 19 años. 7 meses de voces críticas y creencia de mensajes cifrados (delirios de referencia). Afecto restringido, aislamiento y deterioro escolar.

**Pregunta 1 de 2.** Ejemplo de síntoma positivo presente en el caso:

- ✅ Ideas delirantes de referencia y alucinaciones auditivas
- ❌ Afecto restringido — *Es un síntoma negativo (déficit), no positivo (producción).*
- ❌ Aislamiento social — *El aislamiento es un síntoma negativo (déficit conductual derivado del cuadro), no una producción psicótica nueva; la pregunta pide un ejemplo de síntoma positivo.*
- ❌ Deterioro escolar — *El deterioro funcional es una consecuencia del cuadro, no un síntoma psicótico en sí mismo; la pregunta pide un ejemplo de síntoma positivo.*

**Explicación mostrada al jugador:** Las ideas delirantes de referencia y las alucinaciones auditivas son síntomas positivos y ubican el cuadro en el espectro de la esquizofrenia y otros trastornos psicóticos del DSM-5. El afecto restringido y el aislamiento corresponden a síntomas negativos.

**Mensaje para llevarse:** Los síntomas positivos (delirios, alucinaciones) son el núcleo del espectro psicótico; el afecto restringido y el aislamiento corresponden a síntomas negativos.

⚑ respuesta correcta mucho más larga (56 vs 18 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué categoría diagnóstica del DSM-5 corresponde a esta sintomatología?

- ✅ Espectro de la esquizofrenia y otros trastornos psicóticos
- ❌ Trastorno depresivo mayor — *Predominaría ánimo deprimido o anhedonia, no síntomas psicóticos.*
- ❌ Trastorno de ansiedad generalizada — *Predominaría preocupación excesiva, no delirios ni alucinaciones.*
- ❌ Trastorno de síntomas somáticos — *Predominarían síntomas físicos con malestar desproporcionado, no psicosis.*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (58 vs 34 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_12_ORG — Psiquiatría de Enlace: Delirium Infeccioso

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> 85 años con demencia previa. Cambio súbito (horas) de conducta: agitación, desorientación y fiebre (38.8°C). Atención fluctuante. Disuria reciente.

**Pregunta 1 de 2.** Conducta inicial prioritaria ante el cambio agudo:

- ✅ Buscar y tratar foco infeccioso (prob. urinario)
- ❌ Sedación profunda inmediata — *No trata la causa; puede enmascarar síntomas.*
- ❌ Ingreso a unidad psiquiátrica — *El paciente requiere manejo médico por sepsis potencial.*
- ❌ Aumentar dosis de memantina — *No trata la causa aguda.*

**Explicación mostrada al jugador:** Un cambio mental agudo con fiebre en un anciano es delirium (causa médica) hasta demostrar lo contrario. La infección urinaria es la causa más común.

**Mensaje para llevarse:** En geriatría: Agitación súbita = Delirium. Busca la infección, el fármaco o la deshidratación.

⚑ respuesta correcta mucho más larga (48 vs 29 car.)  
⚑ el título comparte con la respuesta: infeccioso

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué dato distingue este cuadro de la progresión de su demencia?

- ✅ Inicio agudo (horas) y fluctuación de la atención
- ❌ La edad del paciente — *(sin explicación)*
- ❌ La presencia de desorientación — *(sin explicación)*
- ❌ El antecedente de Alzheimer — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (49 vs 30 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_16_URGENCIAS — Urgencias: Toxicidad por Psicofármacos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Urgencias: Síndrome Serotoninérgico

**Historia clínica**

> Paciente que tomó fluoxetina + tramadol. Presenta clonus ocular y patelar, hiperreflexia generalizada, midriasis y ruidos intestinales aumentados. SIGNOS VITALES: TA 160/95 | Temp 39.0°C | FC 118. Diaforesis profusa.

**Pregunta 1 de 2.** Diagnóstico más probable ante la combinación farmacológica y clínica:

- ✅ Síndrome Serotoninérgico
- ❌ Síndrome Neuroléptico Maligno (SNM) — *Cursa con rigidez severa 'en tubo de plomo' y ausencia de clonus.*
- ❌ Crisis hipertensiva primaria — *No explica el clonus ni la hiperreflexia.*
- ❌ Meningitis bacteriana — *El clonus y la historia farmacológica clara apuntan a toxidrome.*

**Explicación mostrada al jugador:** El tramadol tiene actividad serotoninérgica y, combinado con ISRS, precipita toxicidad. La tríada de Hunter (clonus, agitación, diaforesis/hipertermia) es diagnóstica.

**Mensaje para llevarse:** Hiperreflexia + Clonus = Serotonina. Rigidez + Hiporreflexia = Dopamina (SNM).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Hallazgo clínico que distingue el Síndrome Serotoninérgico del SNM:

- ✅ Clonus e hiperreflexia (neuromuscular hiperactivo)
- ❌ Rigidez en tubo de plomo — *(sin explicación)*
- ❌ Bradicinesia marcada — *(sin explicación)*
- ❌ Hiporreflexia — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (50 vs 24 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_17_SEXUAL — Sexualidad: Efectos Adversos de Antidepresivos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Sexualidad: Disfunción por ISRS

**Historia clínica**

> Paciente en tratamiento con sertralina. Depresión mejoró, pero presenta anorgasmia y disminución de libido desde el inicio del fármaco. No hay disfunción eréctil previa. Niega síntomas depresivos actuales (eutimia). TSH normal.

**Pregunta 1 de 2.** Mecanismo fisiopatológico más probable:

- ✅ Efecto adverso serotoninérgico (estimulación 5-HT2)
- ❌ Recaída depresiva — *El paciente está eutímico ('depresión mejoró').*
- ❌ Hipogonadismo primario — *Poco probable que inicie súbitamente coincidiendo con la toma del fármaco sin otros signos.*
- ❌ Simulación — *No hay beneficio externo evidente, y la temporalidad (inicio coincidente con el fármaco, remisión de la depresión) sustenta un efecto adverso farmacológico genuino.*

**Explicación mostrada al jugador:** La disfunción sexual es un efecto adverso muy común de los ISRS (hasta 60%). La secuencia temporal (inicio con fármaco) y la mejoría anímica descartan que sea síntoma de depresión.

**Mensaje para llevarse:** Pregunta siempre por la esfera sexual en pacientes con ISRS; muchos abandonan el tratamiento por este efecto silente.

⚑ respuesta correcta mucho más larga (51 vs 22 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** ¿Qué dato descartaría la 'recaída depresiva' como causa principal?

- ✅ La ausencia de anhedonia y tristeza (eutimia)
- ❌ La presencia de anorgasmia — *(sin explicación)*
- ❌ El uso de sertralina — *(sin explicación)*
- ❌ La duración del tratamiento — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (45 vs 27 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_18_TCA — Conducta Alimentaria: Criterios de Ingreso en Trastorno de la Conducta Alimentaria

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TCA: Criterios de Ingreso en Anorexia

**Historia clínica**

> Adolescente con amenorrea, lanugo, restricción severa y miedo a ganar peso. SIGNOS VITALES: FC 42 lpm (bradicardia) | TA 80/50 | Temp 35.5°C.

**Pregunta 1 de 2.** Criterio absoluto de hospitalización médica identificado:

- ✅ Bradicardia severa (<45 lpm) e inestabilidad hemodinámica
- ❌ Presencia de lanugo — *Signo de desnutrición crónica, no de inestabilidad aguda.*
- ❌ Amenorrea secundaria — *Es un síntoma común y diagnóstico, pero no indica riesgo de muerte inminente por sí solo.*
- ❌ Deseo de hacer ejercicio — *El deseo de ejercicio refleja la drive de pérdida de peso, común incluso en cuadros estables; no indica inestabilidad hemodinámica ni riesgo vital inminente.*

**Explicación mostrada al jugador:** La bradicardia extrema y la hipotermia indican que el cuerpo está en 'modo ahorro' crítico. El riesgo de paro cardíaco es real.

**Mensaje para llevarse:** La Anorexia Nervosa tiene la mayor mortalidad de todos los trastornos psiquiátricos. Los signos vitales son la brújula de la urgencia.

⚑ respuesta correcta mucho más larga (57 vs 24 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Riesgo principal al iniciar realimentación rápida sin supervisión:

- ✅ Síndrome de Realimentación (hipofosfatemia, falla cardíaca)
- ❌ Ganancia de peso excesiva inmediata — *(sin explicación)*
- ❌ Desarrollo de diabetes tipo 2 — *(sin explicación)*
- ❌ Hipotiroidismo — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (59 vs 35 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_19_PERS — Personalidad: Rasgos de la Personalidad (Trastorno de la Personalidad)

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Personalidad: Trastorno Límite (TLP)

**Historia clínica**

> Mujer con relaciones inestables, miedo al abandono y sensación crónica de vacío. Historial de autolesiones no suicidas. Impulsividad (gastos), ira intensa. Ideación paranoide transitoria bajo estrés. Niega psicosis persistente.

**Pregunta 1 de 2.** ¿Cuál es el perfil clínico dominante del TLP?

- ✅ Desregulación emocional e impulsividad con relaciones inestables y miedo al abandono
- ❌ Desconfianza generalizada y rencor persistente, con interpretación hostil de los demás — *Describe el trastorno paranoide de la personalidad. En el TLP la ideación paranoide es transitoria y aparece bajo estrés; no es un patrón estable de desconfianza.*
- ❌ Desapego social e indiferencia afectiva, con preferencia constante por la soledad — *Describe el trastorno esquizoide. El TLP cursa con afecto intenso y lábil y con búsqueda ansiosa de vínculos, lo opuesto al desapego.*
- ❌ Grandiosidad y necesidad de admiración, con escasa empatía y sensación de privilegio — *Describe el trastorno narcisista. En el TLP la autoimagen es inestable y predomina el miedo al abandono, no la grandiosidad.*

**Explicación mostrada al jugador:** El TLP se define por la inestabilidad en afecto, autoimagen y relaciones. La ideación paranoide es reactiva al estrés, no una psicosis estructural.

**Mensaje para llevarse:** Las autolesiones en TLP suelen tener función de regulación emocional (alivio de tensión), no siempre intención de muerte, pero el riesgo suicida es alto.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Intervención de seguridad inicial ante autolesiones:

- ✅ Evaluar riesgo suicida y crear Plan de Seguridad
- ❌ Ignorar para no reforzar la conducta — *Peligroso; siempre se debe evaluar la letalidad médica y la intención suicida.*
- ❌ Hospitalización involuntaria inmediata — *(sin explicación)*
- ❌ Prescribir benzodiacepinas sin límite — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ distractores sin «¿por qué no?»: 2

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_20_TALLER — Alteraciones Psicomotoras: Diagnóstico y Manejo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Catatonia: Diagnóstico y Manejo

**Historia clínica**

> Paciente inmóvil, mutista, con flexibilidad cérea y negativismo. Ingesta pobre.

**Pregunta 1 de 2.** Prueba diagnóstica y terapéutica de primera línea:

- ✅ Prueba de desafío con Lorazepam (Benzodiacepina)
- ❌ Administración de Haloperidol — *Contraindicado de inicio; riesgo alto de SNM.*
- ❌ Antidepresivos — *No resuelven el síndrome motor agudo.*
- ❌ Estimulación magnética — *No disponible en urgencias para manejo agudo.*

**Explicación mostrada al jugador:** La catatonia responde espectacularmente a benzodiacepinas (GABA). Los antipsicóticos (bloqueo DA) pueden empeorarla gravemente.

**Mensaje para llevarse:** Ante un paciente psiquiátrico inmóvil y mudo: 1) Piensa en Catatonia, 2) No des antipsicóticos, 3) Prueba Lorazepam.

⚑ respuesta correcta mucho más larga (48 vs 29 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Riesgo de administrar antipsicóticos en catatonia no tratada:

- ✅ Empeoramiento y precipitación de Síndrome Neuroléptico Maligno
- ❌ Sedación excesiva solamente — *(sin explicación)*
- ❌ Mejoría inmediata del cuadro — *(sin explicación)*
- ❌ Aumento de peso — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (62 vs 28 car.)  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## EDU_21_ANSIEDAD_GAD — Ansiedad y Preocupación (Trastorno de Ansiedad): Diferencial

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Ansiedad Generalizada (TAG): Diferencial

**Historia clínica**

> 27 años. 8 meses de preocupación excesiva y difusa ('por todo'). Fatiga, tensión muscular, irritabilidad. Niega pánico o síntomas físicos de hipertiroidismo.

**Pregunta 1 de 2.** Diagnóstico clínico más probable:

- ✅ Trastorno de Ansiedad Generalizada (TAG)
- ❌ Trastorno de Pánico — *Requiere ataques súbitos e inesperados con miedo a morir/enloquecer.*
- ❌ Depresión Melancólica — *Predominaría la tristeza/anhedonia, no la preocupación ansiosa activa.*
- ❌ Tirotoxicosis — *La tirotoxicosis puede imitar clínicamente el TAG (ansiedad, palpitaciones, nerviosismo), pero se distingue por signos físicos objetivos: pérdida de peso, intolerancia al calor, bocio, exoftalmos y taquicardia sinusal. La ausencia de estos signos y el perfil tiroideo normal (TSH) permiten excluirla.*

**Explicación mostrada al jugador:** El TAG es el trastorno de la 'preocupación crónica'. La ausencia de crisis súbitas descarta Pánico; la ausencia de signos físicos descarta Tiroides.

**Mensaje para llevarse:** El TAG suele ser crónico y se manifiesta somáticamente como 'tensión y fatiga'; mentalmente como '¿y si pasa algo malo?'.

⚑ respuesta correcta mucho más larga (40 vs 21 car.)  
⚑ el título comparte con la respuesta: trastorno, ansiedad

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

**Pregunta 2 de 2.** Síntoma cardinal que define al TAG frente a otros trastornos de ansiedad:

- ✅ Preocupación (worry) difícil de controlar y persistente
- ❌ Miedo a morir inminente — *(sin explicación)*
- ❌ Compulsiones — *(sin explicación)*
- ❌ Evitación social — *(sin explicación)*

*La pregunta 2 reutiliza la explicación de arriba, que habla de la pregunta 1.*

⚑ respuesta correcta mucho más larga (55 vs 23 car.)  
⚑ el título comparte con la respuesta: preocupacion  
⚑ distractores sin «¿por qué no?»: 3

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_001_PANICO — Urgencias de Ansiedad: Crisis vs. Ansiedad y Preocupación

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Pánico: Crisis vs. Ansiedad Generalizada

**Historia clínica**

> El trastorno de pánico se caracteriza por crisis recurrentes e inesperadas de miedo intenso que alcanzan su máxima expresión en minutos. Los síntomas incluyen palpitaciones, sudoración, sensación de ahogo, miedo a morir o a perder el control. Para el diagnóstico, debe haber preocupación persistente por nuevas crisis o cambios conductuales maladaptativos durante al menos un mes.

**Pregunta 1.** ¿Qué elemento distingue una crisis de pánico de la ansiedad basal del Trastorno de Ansiedad Generalizada (TAG)?

- ✅ Inicio súbito y alcanza máxima intensidad en minutos
- ❌ Presencia de preocupación excesiva — *La preocupación excesiva es el sello del TAG, no del pánico aislado.*
- ❌ Duración de al menos 6 meses — *Ese criterio temporal aplica para TAG, no para definir una crisis de pánico.*
- ❌ Síntomas exclusivamente físicos sin componente cognitivo — *Los criterios DSM-5 para el trastorno de pánico requieren síntomas cognitivos (miedo a morir, miedo a 'volverse loco' o perder el control) además de los síntomas somáticos. Una crisis puramente física sin componente cognitivo apuntaría más a una causa médica cardíaca o endocrina.*

**Explicación mostrada al jugador:** La crisis de pánico es paroxística y alcanza su pico rápidamente (usualmente <10 minutos), mientras que la ansiedad del TAG es crónica, persistente y fluctuante a lo largo del día.

**Mensaje para llevarse:** Pánico = crisis aguda, breve e inesperada. TAG = preocupación crónica y difusa. Ambos pueden coexistir.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_002_FOBIA_SOCIAL — Ansiedad y Fobias: Ansiedad de Actuación

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Fobia Social: Ansiedad de Actuación

**Historia clínica**

> La fobia social (trastorno de ansiedad social) implica miedo intenso a ser evaluado negativamente por otros en situaciones sociales o de actuación. El individuo teme mostrar síntomas de ansiedad (sonrojarse, temblar) que sean juzgados como débiles o ridículos. Las situaciones se evitan o se soportan con gran malestar.

**Pregunta 1.** Un estudiante refiere que cada vez que debe exponer en clase, su corazón late muy rápido, tiembla y siente que todos notan su miedo. Evita presentaciones orales a toda costa. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno de ansiedad social (fobia social) de tipo actuación
- ❌ Trastorno de pánico con agorafobia — *No hay crisis de pánico inesperadas ni miedo a lugares abiertos o cerrados per se, sino miedo a la evaluación social.*
- ❌ Trastorno de ansiedad generalizada — *La preocupación del TAG es difusa y crónica ('por todo'), no focalizada en situaciones de evaluación social con evitación específica como en este caso.*
- ❌ Mutismo selectivo — *Es un trastorno de la infancia que implica no hablar en contextos específicos, no necesariamente por miedo a la evaluación.*

**Explicación mostrada al jugador:** El miedo a ser evaluado negativamente en situaciones de actuación (exponer en clase) con evitación activa es el núcleo de la fobia social, especialmente el especificador de 'solo actuación'.

**Mensaje para llevarse:** La fobia social es más que timidez: causa deterioro funcional y se asocia a alto riesgo de depresión secundaria.

⚑ respuesta correcta mucho más larga (61 vs 34 car.)  
⚑ el título comparte con la respuesta: ansiedad, actuacion

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_003_ANOREXIA — Trastorno de la Conducta Alimentaria Nerviosa: Criterios Diagnósticos

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Anorexia Nerviosa: Criterios Diagnósticos

**Historia clínica**

> La anorexia nerviosa se define por: 1) Restricción de ingesta que lleva a un peso corporal significativamente bajo para la edad, el sexo y la trayectoria de desarrollo (Criterio A del DSM-5; sin umbral numérico fijo), 2) Miedo intenso a ganar peso o a la obesidad, incluso con bajo peso, y 3) Distorsión de la imagen corporal (verse 'gordo' a pesar de la delgadez, o negación de la gravedad del bajo peso).

**Pregunta 1.** Adolescente femenina de 15 años con IMC 16.0. Refiere que 'se ve gorda' y hace ejercicio excesivo. ¿Qué criterio de anorexia nerviosa está ejemplificado por la percepción de verse gorda a pesar de estar bajo peso?

- ✅ Distorsión de la imagen corporal (alteración en la percepción del peso)
- ❌ Miedo intenso a ganar peso — *Ese es el Criterio B, pero la frase 'se ve gorda' apunta a la distorsión perceptual, no al miedo.*
- ❌ Restricción de la ingesta — *La restricción es el criterio A, pero la pregunta señala la frase 'se ve gorda', que corresponde específicamente a la distorsión de la imagen corporal (criterio C).*
- ❌ Amenorrea — *Ya no es criterio obligatorio en DSM-5 (fue retirado).*

**Explicación mostrada al jugador:** La distorsión de la imagen corporal (Criterio C del DSM-5) es la alteración en la forma en que el paciente experimenta su propio peso o figura, como 'sentirse gordo' cuando está objetivamente delgado. El Criterio A del DSM-5 no establece un umbral numérico fijo de IMC (a diferencia del ICD-10 que usaba IMC <17.5); la determinación de 'peso significativamente bajo' se basa en el juicio clínico contextual.

**Mensaje para llevarse:** La anorexia no es solo dieta; es un trastorno perceptual donde el espejo miente.

⚑ respuesta correcta mucho más larga (71 vs 26 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_004_BULIMIA — Caso Clínico: Mujer de 22 años

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Bulimia Nerviosa: Ciclo Atracón-Compensación

**Historia clínica**

> La bulimia nerviosa se caracteriza por episodios recurrentes de atracones (ingesta de gran cantidad de alimento en poco tiempo con sensación de pérdida de control), seguidos de conductas compensatorias inapropiadas (vómito, laxantes, ayuno, ejercicio excesivo). El peso no es un criterio diagnóstico de la bulimia en el DSM-5; los pacientes suelen presentarse con peso no significativamente bajo (frecuentemente en rango normal, aunque puede variar).

**Pregunta 1.** Mujer de 22 años, IMC 23. Refiere que dos veces por semana come grandes cantidades de comida en 1 hora, siente que no puede parar y luego se provoca el vómito. ¿Qué elemento confirma que no se trata de anorexia nerviosa?

- ✅ Peso corporal normal o superior al mínimo esperado
- ❌ Presencia de atracones — *También puede haber atracones en el subtipo purgativo de anorexia, aunque son menos frecuentes.*
- ❌ Conductas compensatorias — *Ambos trastornos pueden tener conductas purgativas.*
- ❌ Preocupación por el peso — *La preocupación por el peso es compartida por anorexia y bulimia; el dato diferencial es el peso corporal: IMC 23 (no bajo) excluye anorexia y confirma bulimia.*

**Explicación mostrada al jugador:** El DSM-5 diferencia la bulimia de la anorexia por el peso corporal: la anorexia requiere peso significativamente bajo; la bulimia NO. El IMC 23 de esta paciente confirma que el peso no es significativamente bajo, lo que descarta anorexia y orienta a bulimia.

**Mensaje para llevarse:** Diferenciador clave: Anorexia = bajo peso. Bulimia = peso normal o sobrepeso.

⚑ respuesta correcta mucho más larga (50 vs 24 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_005_TDM_ESPECIFICADOR — Trastorno del Estado de Ánimo: Especificador Atípico

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Depresión Mayor: Especificador Atípico

**Historia clínica**

> El especificador 'con características atípicas' en depresión mayor requiere reactividad del estado de ánimo (mejoría ante eventos positivos reales o potenciales) más al menos dos de: aumento de apetito/peso, hipersomnia, parálisis plúmbea (sensación de pesadez en extremidades) y patrón prolongado de rechazo interpersonal.

**Pregunta 1.** Paciente con depresión refiere que cuando sale con amigos 'se siente un poco mejor', pero duerme 12 horas diarias y ha aumentado 5 kg en 2 meses. ¿Qué especificador corresponde?

- ✅ Con características atípicas
- ❌ Con rasgos melancólicos — *La melancolía se asocia a insomnio terminal y pérdida de peso, no hipersomnia ni aumento de apetito.*
- ❌ Con angustia ansiosa — *No se menciona ansiedad ni tensión como síntomas predominantes.*
- ❌ Con patrón estacional — *El especificador 'con patrón estacional' requiere una relación temporal consistente entre el inicio de los episodios depresivos y una época del año específica (ej. invierno), con remisión completa en otra época, durante al menos 2 años consecutivos. No se menciona ningún patrón estacional en este caso.*

**Explicación mostrada al jugador:** La reactividad del ánimo (mejoría con eventos positivos) más hipersomnia y aumento de peso son los pilares del especificador atípico, opuesto a la melancolía (insomnio, anorexia).

**Mensaje para llevarse:** Depresión atípica = 'mejoro con buenas noticias' + duermo/como de más. Depresión melancólica = 'nada me alegra' + no duermo/no como.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_006_TRASTORNO_ADAPTACION — Caso Clínico: Mujer de 30 años

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Adaptación: Estrés Psicosocial

**Historia clínica**

> El trastorno de adaptación es una respuesta emocional o conductual maladaptativa a un estresor psicosocial identificable (cambio laboral, separación, enfermedad). Los síntomas aparecen dentro de los 3 meses posteriores al estresor y no persisten más de 6 meses después de que cesa el estresor.

**Pregunta 1.** Mujer de 30 años, 2 meses después de divorcio, presenta tristeza, insomnio y dificultad para concentrarse. No cumple criterios completos para depresión mayor. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno de adaptación con estado de ánimo depresivo
- ❌ Trastorno depresivo mayor — *No cumple 5 síntomas o no hay anhedonia/ánimo deprimido sostenido por 2 semanas completas según la viñeta.*
- ❌ Duelo normal — *El divorcio no es una muerte, y la intensidad de los síntomas puede ser mayor a la esperable.*
- ❌ Trastorno de estrés postraumático — *El divorcio no es un evento traumático criterio (muerte, amenaza de muerte, lesión grave o violencia sexual) y no hay clúster de intrusión ni de hiperalerta.*

**Explicación mostrada al jugador:** El trastorno de adaptación se diagnostica cuando hay un estresor claro, los síntomas son clínicamente significativos pero no alcanzan el umbral para otro trastorno, y hay una relación temporal directa (inicio a los 3 meses).

**Mensaje para llevarse:** El trastorno de adaptación es el diagnóstico más frecuente en consulta de atención primaria. Recuerda: hay un 'gatillo' externo.

⚑ respuesta correcta mucho más larga (53 vs 33 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_007_TOC_INSIGHT — Ansiedad y Conductas Repetitivas: Niveles de Insight

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TOC: Niveles de Insight

**Historia clínica**

> En el TOC, el insight se refiere a la capacidad de reconocer que las obsesiones y compulsiones son irracionales o excesivas. El DSM-5 especifica niveles: insight bueno o regular (reconoce que las creencias no son verdaderas), insight pobre (piensa que probablemente sean ciertas) y ausencia de insight (convicción delirante).

**Pregunta 1.** Paciente con TOC de limpieza afirma: 'Sé que es poco probable que me contamine, pero la ansiedad es tan intensa que debo lavarme igual'. ¿Qué nivel de insight presenta?

- ✅ Insight bueno o regular
- ❌ Insight pobre — *Implica que el paciente cree que es 'probablemente cierto', lo que no dice aquí.*
- ❌ Ausencia de insight (convicción delirante) — *La ausencia total de insight implica una convicción delirante: el paciente cree completamente que se va a contaminar. Aquí el paciente reconoce explícitamente que 'es poco probable', lo que descarta la convicción delirante.*
- ❌ Insight sobrevalorado — *'Insight sobrevalorado' no es una categoría reconocida en el especificador DSM-5 para TOC; los niveles válidos son bueno/regular, pobre, y ausencia (convicción delirante). Este distractor evalúa que el estudiante conozca la taxonomía correcta del especificador.*

**Explicación mostrada al jugador:** El paciente reconoce explícitamente que sus creencias (riesgo de contaminación) son improbables, lo que indica insight conservado. A pesar de ello, realiza la compulsión por el alivio ansioso.

**Mensaje para llevarse:** Insight en TOC no significa que el paciente deje de hacer la compulsión, solo que reconoce su irracionalidad. La mayoría de pacientes con TOC tienen insight conservado.

⚑ el título comparte con la respuesta: insight

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_008_HIPOCONDRIA — Trastorno de Ansiedad por Enfermedad (Hipocondría)

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El trastorno de ansiedad por enfermedad (antes hipocondría) se caracteriza por la preocupación persistente de tener o contraer una enfermedad grave, basada en la interpretación errónea de síntomas corporales normales o leves. A pesar de las evaluaciones médicas normales, la ansiedad persiste.

**Pregunta 1.** Paciente consulta 15 veces en 6 meses por dolor de cabeza ocasional, convencido de que es un tumor cerebral. El neurólogo le ha realizado TAC y RM normales. ¿Qué diagnóstico es más probable?

- ✅ Trastorno de ansiedad por enfermedad (hipocondría)
- ❌ Trastorno de síntomas somáticos — *El foco ahí es el malestar por los síntomas físicos en sí mismos, no el miedo a tener una enfermedad subyacente.*
- ❌ Trastorno facticio — *No hay falsificación intencional ni asunción del rol de enfermo; la ansiedad del paciente por una enfermedad que cree tener es genuina.*
- ❌ Simulación — *No hay evidencia de un beneficio externo (económico, legal, etc.).*

**Explicación mostrada al jugador:** La preocupación central es tener una enfermedad grave (tumor) a partir de síntomas leves, con persistencia a pesar de pruebas negativas. Eso es ansiedad por enfermedad.

**Mensaje para llevarse:** Hipocondría = '¿y si tengo cáncer?'. Trastorno de síntomas somáticos = 'me duele mucho la cabeza, no puedo funcionar'. Diferencia sutil pero clave.

⚑ respuesta correcta mucho más larga (50 vs 31 car.)  
⚑ el título comparte con la respuesta: trastorno, ansiedad, enfermedad, hipocondria

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_009_CONVERSION — Caso Clínico: Mujer de 25 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Conversión (Síntomas Neurológicos Funcionales)

**Historia clínica**

> El trastorno de conversión (trastorno de síntomas neurológicos funcionales) cursa con síntomas motores o sensitivos incompatibles con enfermedad neurológica conocida (debilidad, temblor, crisis no epilépticas, anestesia). El síntoma no es intencional y causa malestar. Los hallazgos típicos incluyen patrón no dermatomal, fuerza variable y prueba de Hoover positiva.

**Pregunta 1.** Mujer de 25 años con debilidad en pierna izquierda que empeora cuando se le presta atención. La exploración muestra caída de la pierna al realizar maniobra de Hoover (al levantar la pierna sana, la 'paralizada' no empuja hacia abajo). ¿Qué diagnóstico sugiere?

- ✅ Trastorno de conversión (síntoma neurológico funcional)
- ❌ Esclerosis múltiple — *La debilidad orgánica no varía con la atención ni presenta prueba de Hoover positiva.*
- ❌ Miastenia gravis — *Cursa con fatiga fluctuante de músculos oculares y bulbares con pruebas de inervación anormales; no produce prueba de Hoover positiva ni variabilidad con la atención.*
- ❌ Lesión de neurona motora superior — *Cursaría con espasticidad, hiperreflexia y signo de Babinski, no mencionados.*

**Explicación mostrada al jugador:** La prueba de Hoover es positiva cuando la extensión de la cadera en la pierna 'paralizada' no ocurre al intentar levantar la pierna sana (porque el paciente no realiza el movimiento voluntario de extensión, que sería automático si hubiera debilidad orgánica). Es altamente específica para debilidad funcional.

**Mensaje para llevarse:** La prueba de Hoover es tu mejor aliada para diferenciar debilidad funcional de orgánica en extremidad inferior.

⚑ respuesta correcta mucho más larga (55 vs 33 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_010_TRASTORNO_FACTICIO — Trastorno Facticio (Síndrome de Münchausen)

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El trastorno facticio implica la falsificación intencional de síntomas físicos o psicológicos, sin un incentivo externo evidente (a diferencia de la simulación). El paciente asume el rol de 'enfermo'. Puede incluir autoinducción de lesiones, adulteración de muestras o mentiras sobre historia clínica. El motivo es psicológico (necesidad de atención médica, asumir rol de paciente).

**Pregunta 1.** Paciente que se inyecta heces para causarse sepsis, ha sido operado en 7 hospitales diferentes, pero no busca compensación económica ni evita responsabilidades legales. ¿Cuál es el diagnóstico?

- ✅ Trastorno facticio (Síndrome de Münchausen)
- ❌ Simulación — *Implica un objetivo externo evidente (dinero, evasión de responsabilidades).*
- ❌ Trastorno de síntomas somáticos — *En el trastorno de síntomas somáticos los síntomas NO son fabricados intencionalmente; aquí la autoinyección de heces demuestra falsificación deliberada, núcleo del trastorno facticio.*
- ❌ Trastorno facticio por poderes — *Es cuando se induce enfermedad en otra persona (ej. un padre a un hijo).*

**Explicación mostrada al jugador:** La falsificación activa de síntomas (autoinyección de heces) sin un incentivo externo claro, solo el rol de enfermo, es característico del trastorno facticio. La ausencia de ganancia secundaria (dinero, evitar prisión) lo diferencia de la simulación.

**Mensaje para llevarse:** Trastorno facticio = paciente quiere estar enfermo. Simulación = paciente quiere un beneficio externo.

⚑ el título comparte con la respuesta: trastorno, facticio, sindrome, munchausen

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_011_ABSTINENCIA_ALCOHOL — Síndrome de Abstinencia Alcohólica

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> La abstinencia alcohólica aparece dentro de las 6-24 horas posteriores a la reducción o cese del consumo intenso y prolongado. Los síntomas incluyen temblor, ansiedad, insomnio, náuseas, taquicardia e hipertensión. En formas graves (delirium tremens) se agregan desorientación, alucinaciones (típicamente visuales: zoopsias) e inestabilidad autonómica severa (fiebre, taquicardia marcada).

**Pregunta 1.** Paciente alcohólico de 45 años, última ingesta hace 36 horas. Presenta temblor fino, ansiedad, insomnio, TA 150/95 y FC 110. ¿Cuál es el manejo farmacológico de primera línea?

- ✅ Benzodiacepinas (ej. lorazepam o diazepam) con dosis ajustadas según síntomas
- ❌ Haloperidol IM — *Puede bajar el umbral convulsivo y empeorar la abstinencia; no es primera línea.*
- ❌ Carbamazepina sola — *La carbamazepina es una alternativa reconocida en guías europeas (NICE, AWMF) para abstinencia leve-moderada, pero su eficacia para prevenir convulsiones en abstinencia grave es inferior a las benzodiacepinas. En este caso con taquicardia (FC 110) e hipertensión, las BZD son claramente de primera línea.*
- ❌ Beta-bloqueadores como única terapia — *Los beta-bloqueadores controlan síntomas autonómicos (taquicardia, temblor) pero no actúan sobre los receptores GABA, por lo que no previenen convulsiones ni delirium tremens, que son las complicaciones graves de la abstinencia alcohólica.*

**Explicación mostrada al jugador:** Las benzodiacepinas son el tratamiento gold standard para la abstinencia alcohólica porque actúan como sustitutos del alcohol en los receptores GABA. Disminuyen el riesgo de crisis convulsivas y delirium tremens.

**Mensaje para llevarse:** En abstinencia alcohólica: BZD + Tiamina. El CIWA-Ar es tu guía.

⚑ respuesta correcta mucho más larga (77 vs 36 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_012_DUELO_COMPLICADO — Reacción ante Pérdidas Afectivas vs. Trastorno del Estado de Ánimo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Duelo vs. Depresión Mayor

**Historia clínica**

> El duelo normal se caracteriza por sentimientos de pérdida que vienen en oleadas, preservación de la autoestima y capacidad de experimentar emociones positivas. La depresión mayor en cambio presenta ánimo deprimido persistente sin relación con pensamientos del ser querido, anhedonia generalizada, baja autoestima y pensamientos de muerte no relacionados con 'unirse' al fallecido.

**Pregunta 1.** Viudo refiere que 8 meses después de la muerte de su esposa sigue sintiendo tristeza intensa todos los días, no puede disfrutar nada (ni con sus hijos ni hobbies), siente que es 'inútil' y tiene ideas de que 'la vida no vale la pena'. ¿Qué orientación diagnóstica tiene mayor peso?

- ✅ Trastorno depresivo mayor
- ❌ Duelo normal — *En el duelo normal, la tristeza es en oleadas y se preserva la capacidad de alegría. Aquí la anhedonia es total y sostenida (8 meses).*
- ❌ Trastorno de adaptación — *Los síntomas superan en intensidad y duración lo esperable para un trastorno de adaptación y cumplen criterios de TDM.*
- ❌ Trastorno de duelo prolongado — *El duelo prolongado (DSM-5-TR) se define por anhelo intenso por el fallecido, dificultad para aceptar la muerte e identidad centrada en la pérdida. Esta viñeta muestra anhedonia global, baja autoestima e ideación de muerte no ligada al deseo de 'reunirse' — rasgos propios del TDM comórbido.*

**Explicación mostrada al jugador:** La anhedonia generalizada (no puede disfrutar nada, ni con hijos ni hobbies), la baja autoestima ('soy inútil') y la ideación de muerte sin la intención de 'unirse' al ser querido son características del Trastorno Depresivo Mayor (TDM), no del duelo prolongado. El TDM puede precipitarse por una pérdida, pero se distingue por la anhedonia global y la pérdida de autoestima independientes del recuerdo del fallecido. Además, a los 8 meses no cumple el criterio temporal del trastorno de duelo prolongado del DSM-5-TR (≥12 meses en adultos; ≥6 meses en niños y adolescentes), por lo que la orientación de mayor peso es TDM comórbido al duelo.

**Mensaje para llevarse:** Si el paciente no puede sentir placer en nada (no solo en relación al fallecido) y tiene baja autoestima, piensa en depresión, no solo duelo.

⚑ el título comparte con la respuesta: trastorno

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_013_INSOMNIO — Trastorno de Alteraciones del Ciclo Vigilia-Sueño: Criterios

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Insomnio: Criterios

**Historia clínica**

> El trastorno de insomnio se caracteriza por dificultad para iniciar o mantener el sueño, o despertar temprano sin poder volver a dormir, al menos 3 noches por semana durante 3 meses, a pesar de una adecuada oportunidad para dormir. Causa malestar o deterioro diurno (fatiga, irritabilidad, problemas de concentración).

**Pregunta 1.** Paciente refiere que se acuesta a las 23:00 pero se queda dando vueltas hasta las 2:00 am, 4-5 noches por semana, desde hace 4 meses. Durante el día está cansado e irritable. ¿Cuál es el diagnóstico?

- ✅ Trastorno de insomnio (dificultad para iniciar el sueño)
- ❌ Insomnio situacional agudo — *Es de menos de 3 meses, aquí lleva 4 meses.*
- ❌ Trastorno de fase de sueño retardada — *Se caracteriza por un retraso del reloj biológico (no puede dormir antes de las 2 am, pero si duerme a esa hora, lo hace bien). Aquí la dificultad es para iniciar el sueño a la hora deseada.*
- ❌ Síndrome de piernas inquietas — *El SPI se caracteriza por una urgencia irresistible de mover las piernas, con sensaciones desagradables (hormigueo, quemazón) que empeoran en reposo y mejoran con el movimiento. La viñeta describe únicamente dificultad para conciliar el sueño sin sensaciones en las extremidades.*

**Explicación mostrada al jugador:** Cumple con criterios temporales (>3 meses, ≥3 noches/semana), hay oportunidad para dormir (se acuesta a las 23:00) y hay deterioro diurno (cansancio, irritabilidad).

**Mensaje para llevarse:** Insomnio crónico requiere síntomas ≥3 meses. La higiene del sueño y TCC-I son primera línea, no solo fármacos.

⚑ respuesta correcta mucho más larga (56 vs 36 car.)  
⚑ el título comparte con la respuesta: trastorno, sueno

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_014_NARCOLEPSIA — Caso Clínico: Joven de 20 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Narcolepsia: Tetrada Clásica

**Historia clínica**

> La narcolepsia tipo 1 se asocia a cataplejía (pérdida súbita del tono muscular desencadenada por emociones intensas, especialmente risa o sorpresa). La tetrada incluye: somnolencia diurna excesiva, cataplejía, alucinaciones hipnagógicas (al dormir) e hipnopómpicas (al despertar), y parálisis del sueño.

**Pregunta 1.** Joven de 20 años refiere que cuando se ríe a carcajadas, a veces se le caen los objetos de las manos y siente que las rodillas se le doblan. Además, tiene mucha somnolencia diurna. ¿Cuál es el diagnóstico más probable?

- ✅ Narcolepsia tipo 1 (con cataplejía)
- ❌ Narcolepsia tipo 2 (sin cataplejía) — *No hay cataplejía, por definición.*
- ❌ Apnea obstructiva del sueño — *Causa somnolencia pero no cataplejía.*
- ❌ Trastorno de conducta del sueño REM — *En el RBD el paciente actúa sus sueños durante la fase REM nocturna; no hay pérdida de tono desencadenada por emociones durante la vigilia, que es la cataplejía.*

**Explicación mostrada al jugador:** La cataplejía (pérdida de tono muscular por emociones, como la risa) es patognomónica de narcolepsia tipo 1. Asociada a somnolencia diurna, es altamente sugestiva.

**Mensaje para llevarse:** Si un paciente se cae o se le caen objetos cuando se ríe o se enoja, piensa en cataplejía y narcolepsia tipo 1.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_015_TRASTORNO_PERSONALIDAD_LIMITE_CRITERIOS — Trastorno de la Personalidad: Criterios DSM-5

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TLP: Criterios DSM-5

**Historia clínica**

> El trastorno límite de la personalidad (TLP) requiere al menos 5 de 9 criterios: 1) miedo al abandono, 2) relaciones inestables e intensas, 3) alteración de identidad, 4) impulsividad (gastos, sexo, sustancias), 5) conductas suicidas o autolesiones, 6) inestabilidad afectiva, 7) sentimiento de vacío, 8) ira intensa, 9) ideación paranoide transitoria o síntomas disociativos bajo estrés.

**Pregunta 1.** Paciente con cambios de humor intensos en el mismo día, se siente vacío, se ha cortado los brazos en varias ocasiones sin intención suicida y tiene miedo extremo a que su pareja lo abandone. ¿Cuántos criterios de TLP están ejemplificados?

- ✅ Al menos 4: inestabilidad afectiva, vacío, autolesiones, miedo al abandono
- ❌ Cumple solo 2 criterios — *No se mencionan impulsividad en gastos/sustancias, alteración de identidad, ira intensa, etc.*
- ❌ Cumple 3 criterios — *No se mencionan impulsividad en gastos/sustancias, alteración de identidad, ira intensa, etc.*
- ❌ Cumple los 9 criterios — *No se mencionan impulsividad en gastos/sustancias, alteración de identidad, ira intensa, etc.*

**Explicación mostrada al jugador:** Los criterios mencionados son: inestabilidad afectiva (cambios de humor en el día), sentimiento de vacío, conductas autolesivas (cortes) y miedo al abandono. Eso son 4. Se necesitan 5 para el diagnóstico, pero la pregunta pide cuántos están ejemplificados.

**Mensaje para llevarse:** El TLP es el 'gran simulador' de la psiquiatría. El miedo al abandono y las autolesiones sin ideación suicida son pistas clave.

⚑ respuesta correcta mucho más larga (74 vs 23 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_016_TRASTORNO_PERSONALIDAD_ANTISOCIAL — Caso Clínico: Hombre de 28 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Antisocial de la Personalidad (TASP)

**Historia clínica**

> El trastorno antisocial de la personalidad se caracteriza por un patrón general de desprecio y violación de los derechos de los demás desde los 15 años, con evidencia de trastorno de conducta previo a los 15. Incluye fracaso para adaptarse a normas sociales, mentiras repetidas, impulsividad, irritabilidad y agresividad, despreocupación por su seguridad o la de otros, irresponsabilidad consistente y falta de remordimiento.

**Pregunta 1.** Hombre de 28 años con múltiples arrestos por estafas, ha golpeado a su pareja, nunca ha pagado la manutención de sus hijos y dice que 'la gente se merece lo que le pasa'. Refiere que desde los 12 años robaba en tiendas. ¿Qué diagnóstico es más probable?

- ✅ Trastorno antisocial de la personalidad
- ❌ Trastorno límite de la personalidad — *El TLP tiene miedo al abandono, vacío y autolesiones; la agresión en TLP es reactiva, no instrumental como aquí.*
- ❌ Trastorno narcisista de la personalidad — *El TNP implica grandiosidad, búsqueda de admiración y falta de empatía, pero sin el patrón de violación activa de normas legales, agresión física ni el antecedente de trastorno de conducta antes de los 15 años que caracteriza al TASP.*
- ❌ Trastorno explosivo intermitente — *Solo explica la agresión, no el patrón de estafas, irresponsabilidad crónica ni falta de remordimiento.*

**Explicación mostrada al jugador:** Cumple con los criterios: violación de derechos de otros (estafas, agresiones), irresponsabilidad (manutención), falta de remordimiento ('se lo merecen'), y antecedente de trastorno de conducta desde antes de los 15 años (robos a los 12).

**Mensaje para llevarse:** El TASP requiere antecedente de trastorno de conducta antes de los 15 años. No hay remordimiento (a diferencia del TLP, donde sí lo hay post-crisis).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_017_EFECTOS_ADVERSOS_ISRS — Efectos Adversos de ISRS: Náuseas, Cefalea y Disfunción Sexual

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* farmacologia · *Título interno:* Efectos Adversos de ISRS: Efectos Tempranos vs. Persistentes

**Historia clínica**

> Los efectos adversos comunes de los ISRS (fluoxetina, sertralina, escitalopram) incluyen: náuseas, cefalea, insomnio o somnolencia, disfunción sexual (anorgasmia, disminución de libido), y bruxismo. Las náuseas y la cefalea son transitorias (1-2 semanas). La disfunción sexual puede persistir durante todo el tratamiento. El síndrome serotoninérgico (leve a grave) cursa con inquietud, diaforesis, temblor, hiperreflexia y clonus.

**Pregunta 1.** Paciente que inició sertralina hace 3 días refiere náuseas, cefalea y dificultad para alcanzar el orgasmo. ¿Cuál es la conducta más adecuada?

- ✅ Informar que náuseas y cefalea son transitorias (1-2 semanas); la disfunción sexual puede persistir y manejarse específicamente; mantener dosis
- ❌ Suspender sertralina inmediatamente por intolerancia — *Suspensión abrupta antes del mes puede provocar síndrome de discontinuación (mareos, náuseas, parestesias). Los efectos adversos iniciales son esperables y no constituyen intolerancia real; deben manejarse con educación y espera.*
- ❌ Aumentar la dosis para acelerar efecto terapéutico — *Aumentar la dosis empeoraría los efectos adversos dosis-dependientes (náuseas, disfunción sexual) sin acortar el inicio del efecto antidepresivo, que tarda 2-4 semanas independientemente de la dosis.*
- ❌ Cambiar a un antidepresivo tricíclico — *Los tricíclicos (amitriptilina, clomipramina) tienen un perfil de efectos adversos mucho más amplio (anticolinérgicos, cardiotóxicos) que los ISRS. Cambiar a ellos en la primera semana por efectos menores esperados sería un error de manejo.*

**Explicación mostrada al jugador:** Las náuseas y cefalea son efectos adversos tempranos y autolimitados de los ISRS (suelen ceder en 1-2 semanas). La disfunción sexual (anorgasmia, disminución de libido) puede persistir durante todo el tratamiento y no es transitoria; puede requerir reducción de dosis, adición de bupropión o cambio de fármaco. No se debe suspender abruptamente por efectos leves en la primera semana.

**Mensaje para llevarse:** Los efectos adversos de ISRS: náuseas y cefalea son transitorias (ceden en 1-2 semanas). La disfunción sexual puede ser persistente y requiere manejo activo si interfiere con el tratamiento.

⚑ respuesta correcta mucho más larga (143 vs 52 car.)  
⚑ el título comparte con la respuesta: nauseas, cefalea, disfuncion, sexual

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_018_ANTIPSICOTICOS_METABOLICOS — Antipsicóticos Atípicos: Síndrome Metabólico

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* farmacologia

**Historia clínica**

> Los antipsicóticos atípicos (clozapina, olanzapina, risperidona, quetiapina) difieren en su perfil de efectos metabólicos. Clozapina y olanzapina tienen el mayor riesgo de aumento de peso, dislipidemia y diabetes mellitus tipo 2. Risperidona tiene riesgo moderado. Aripiprazol y ziprasidona tienen riesgo bajo. Se recomienda monitoreo de peso, perímetro abdominal, glucemia y perfil lipídico al inicio y periódicamente.

**Pregunta 1.** Paciente con esquizofrenia inicia tratamiento con olanzapina. ¿Qué monitoreo metabólico debe realizarse al inicio y a los 3 meses?

- ✅ Peso, glucemia en ayunas, perfil lipídico y presión arterial
- ❌ Solo peso y perímetro abdominal — *No es suficiente; la glucemia y los lípidos pueden alterarse incluso sin gran aumento de peso.*
- ❌ Hemograma completo y función hepática — *El riesgo prioritario de olanzapina es el síndrome metabólico, que hemograma y hepático no detectan; el hemograma es obligatorio en clozapina (agranulocitosis), no aquí.*
- ❌ Niveles de prolactina exclusivamente — *Eso es para risperidona y paliperidona (efecto hiperprolactinémico), no el monitoreo metabólico primario de olanzapina.*

**Explicación mostrada al jugador:** El síndrome metabólico (obesidad, hiperglucemia, dislipidemia, HTA) es un efecto adverso grave y frecuente de olanzapina. El monitoreo debe incluir los cuatro componentes según guías clínicas.

**Mensaje para llevarse:** Olanzapina y clozapina = campeones en efectividad, también campeones en diabetes y obesidad. Monitorea cada 3 meses.

⚑ respuesta correcta mucho más larga (60 vs 37 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_019_LITIO_MONITOREO — Litio: Niveles Terapéuticos y Tóxicos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* farmacologia

**Historia clínica**

> El litio tiene un índice terapéutico estrecho. Niveles recomendados: para manía aguda 0.8-1.2 mEq/L, para mantenimiento 0.6-0.8 mEq/L. Toxicidad leve (1.5-2.0): náuseas, temblor fino, letargo. Toxicidad moderada (2.0-2.5): ataxia, disartria, confusión. Toxicidad severa (>2.5): convulsiones, coma, falla renal. La deshidratación, AINEs y diuréticos tiazídicos aumentan los niveles.

**Pregunta 1.** Paciente en mantenimiento con litio (nivel previo 0.7) inicia ibuprofeno por dolor lumbar. Alos 5 días refiere temblor fino, náuseas y 'sensación de mareo'. ¿Cuál es la causa más probable?

- ✅ Aumento del nivel de litio por interacción con AINE (ibuprofeno)
- ❌ Toxicidad por litio independiente de interacción — *El paciente estaba estable con nivel 0.7; el factor desencadenante es el ibuprofeno.*
- ❌ Efecto adverso del ibuprofeno (neurológico) — *El ibuprofeno rara vez causa temblor y mareo como efecto primario.*
- ❌ Progresión de enfermedad de base — *La estabilidad previa con nivel 0.7 y el inicio temporal tras el AINE señalan interacción farmacocinética, no progresión del trastorno bipolar.*

**Explicación mostrada al jugador:** Los AINE (excepto aspirina) disminuyen la excreción renal de litio, elevando sus niveles. La tríada temblor + náuseas + inestabilidad sugiere toxicidad leve, precipitada por la interacción.

**Mensaje para llevarse:** Siempre pregunta por AINEs de venta libre en pacientes con litio. Ibuprofeno y naproxeno son peligrosos.

⚑ respuesta correcta mucho más larga (64 vs 48 car.)  
⚑ el título comparte con la respuesta: litio

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## CLIN_020_BENZODIACEPINAS_DEPENDENCIA — Benzodiacepinas: Tolerancia y Dependencia

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* farmacologia

**Historia clínica**

> Las benzodiacepinas (alprazolam, lorazepam, clonazepam, diazepam) son efectivas a corto plazo para ansiedad e insomnio. El uso crónico (>4 semanas) conlleva riesgo de tolerancia (necesidad de dosis crecientes), dependencia física y síndrome de abstinencia al suspender (ansiedad rebote, insomnio, irritabilidad, temblor, crisis convulsivas). Se recomienda uso intermitente o por menos de 2-4 semanas.

**Pregunta 1.** Paciente toma alprazolam 2 mg al día desde hace 8 meses para ansiedad. Quiere suspenderlo porque 'ya no le hace efecto'. ¿Cuál es la conducta más segura?

- ✅ Reducción gradual de la dosis (desescalada) durante semanas o meses
- ❌ Suspensión abrupta del alprazolam — *Peligroso: riesgo de abstinencia grave y convulsiones.*
- ❌ Sustituir el alprazolam por zolpidem a dosis equivalentes, sin reducción gradual — *El zolpidem también produce dependencia y su intercambio sin taper no evita la abstinencia de benzodiacepinas ni trata la ansiedad de retirada; además no es eficaz para la indicación original (ansiedad).*
- ❌ Aumentar dosis de alprazolam a 4 mg/día — *Refuerza la tolerancia y dependencia, no resuelve el problema de fondo.*

**Explicación mostrada al jugador:** La suspensión abrupta de BZD después de uso crónico (>8 meses) puede causar abstinencia severa, incluyendo crisis convulsivas. La desescalada lenta es obligatoria (10-25% de la dosis cada 1-2 semanas). El cambio a diazepam previo al taper (protocolo de Ashton) es una alternativa válida en la práctica, pero la respuesta más directa y segura en cualquier contexto es la reducción gradual del propio fármaco.

**Mensaje para llevarse:** Las benzodiacepinas no son para uso crónico. Si llevan >4 semanas, no suspendas de golpe. La retirada debe ser lenta (10-25% de la dosis cada 1-2 semanas).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_001_DELIRIUM_UCI — Delirium en Paciente Crítico: Manejo de Agitación

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El delirium (síndrome confusional agudo) es muy frecuente en UCI. Se caracteriza por alteración de la atención y la conciencia, de inicio agudo y curso fluctuante. El manejo no farmacológico (reorientación, luz diurna, evitar sujeciones) es prioritario. Las guías actuales (SCCM PADIS 2018) no recomiendan el uso rutinario de antipsicóticos para tratar el delirium; sin embargo, si hay agitación grave que pone en riesgo al paciente o los dispositivos, pueden usarse antipsicóticos a dosis bajas (haloperidol, quetiapina) como manejo sintomático. Las benzodiacepinas suelen empeorar el cuadro (excepto en abstinencia de alcohol/BZD).

**Pregunta 1.** Paciente de 70 años en UCI, desorientado, intenta arrancarse la sonda vesical. Ha dormido poco. ¿Cuál es el primer paso en el manejo?

- ✅ Identificar y tratar la causa subyacente (ej. infección, hipoxia, fármacos)
- ❌ Sedación profunda con propofol — *Debe evitarse a menos que sea estrictamente necesario para ventilación mecánica, ya que prolonga el delirium.*
- ❌ Administrar lorazepam 2 mg IV — *Las benzodiacepinas son un factor de riesgo para delirium y suelen causar agitación paradójica en ancianos.*
- ❌ Sujeción mecánica de cuatro puntos inmediatamente — *Es medida de último recurso: intensifica el delirium, aumenta el riesgo de lesiones y complicaciones; la prioridad es tratar la causa y aplicar medidas no farmacológicas.*

**Explicación mostrada al jugador:** El delirium es siempre secundario a una causa médica u orgánica. Tratar la causa es el único manejo definitivo.

**Mensaje para llevarse:** Delirium = ¡Busca la causa médica! (Infección, Fármacos, Electrolitos, Hipoxia).

⚑ respuesta correcta mucho más larga (75 vs 49 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_002_DEMENCIA_VASCULAR — Trastorno Deterioro Cognitivo Vascular: Inicio Escalonado

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Demencia Vascular: Inicio Escalonado

**Historia clínica**

> La demencia vascular se distingue por un deterioro cognitivo con relación temporal a eventos cerebrovasculares o evidencia de enfermedad de pequeños vasos. El curso suele ser 'en escalones' (deterioro brusco seguido de estabilidad), con síntomas focales neurológicos y disfunción ejecutiva prominente.

**Pregunta 1.** Paciente de 75 años con HTA y DM, presenta deterioro cognitivo que empeoró súbitamente tras un pequeño episodio de confusión y debilidad en mano derecha hace 6 meses. ¿Qué tipo de demencia es más probable?

- ✅ Demencia vascular
- ❌ Enfermedad de Alzheimer — *El Alzheimer tiene un inicio insidioso y progresión lenta y continua, no en escalones.*
- ❌ Demencia por cuerpos de Lewy — *Se caracteriza por alucinaciones visuales y parkinsonismo temprano.*
- ❌ Demencia frontotemporal — *La frontotemporal inicia antes de los 65 años con cambios de personalidad y desinhibición y memoria preservada; aquí predominan el curso en escalones, la focalidad y los factores de riesgo cardiovascular.*

**Explicación mostrada al jugador:** El inicio brusco, la relación con síntomas focales (debilidad) y los factores de riesgo cardiovascular (HTA, DM) son altamente sugestivos de origen vascular.

**Mensaje para llevarse:** Demencia vascular: Antecedente de riesgo CV + Deterioro en escalones + Focalidad neurológica.

⚑ el título comparte con la respuesta: vascular

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_003_DEPRESION_POSTPARTO — Trastorno del Estado de Ánimo Postparto: 'Maternity Blues' vs. Trastorno del Estado de Ánimo

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Depresión Postparto: 'Maternity Blues' vs. Depresión

**Historia clínica**

> La tristeza postparto (maternity blues) afecta hasta al 80% de las madres, inicia a los 2-3 días del parto y resuelve en 2 semanas; no requiere tratamiento. La depresión postparto es más grave, persiste más de 2 semanas, afecta el vínculo con el bebé y requiere intervención (psicoterapia o antidepresivos).

**Pregunta 1.** Madre refiere que desde hace 1 mes (su hijo tiene 5 semanas) se siente muy triste, llora diario, siente que 'no es buena madre' y le cuesta mucho cuidar al bebé. ¿Cuál es el diagnóstico?

- ✅ Depresión postparto
- ❌ Tristeza postparto (Maternity blues) — *Debe resolver antes de las 2 semanas postparto.*
- ❌ Psicosis postparto — *No hay mención de delirios, alucinaciones o desorganización severa (urgencia psiquiátrica).*
- ❌ Trastorno de adaptación — *El inicio es propio del puerperio (no un estresor psicosocial externo identificable) y los síntomas cumplen criterios de episodio depresivo mayor con duración >2 semanas.*

**Explicación mostrada al jugador:** La duración de 1 mes y la interferencia con el cuidado del bebé exceden el cuadro normal de 'maternity blues' (que dura <2 semanas).

**Mensaje para llevarse:** Postparto + Tristeza > 2 semanas = Depresión. Evaluar riesgo de infanticidio/suicidio siempre.

⚑ el título comparte con la respuesta: postparto

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_004_MANIA_CRITERIOS — Caso Clínico: Hombre de 30 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Episodio Maníaco: Criterios DSM-5

**Historia clínica**

> Un episodio maníaco requiere: Ánimo elevado, expansivo o irritable persistente (al menos 1 semana, o cualquier duración si requiere hospitalización) más 3 o más de: 1) Autoestima inflada/grandeza, 2) Disminución de necesidad de sueño, 3) Verborrea, 4) Fuga de ideas, 5) Distraibilidad, 6) Aumento de actividad dirigida o agitación, 7) Participación excesiva en actividades riesgosas. Ante el riesgo financiero grave y la imposibilidad de cuidado en casa, el equipo de urgencias decide su hospitalización.

**Pregunta 1.** Hombre de 30 años llega a urgencias: lleva 5 días sin dormir y dice no estar cansado, ha gastado sus ahorros en 3 autos nuevos y habla tan rápido que es difícil interrumpirlo. ¿Cuál es el diagnóstico?

- ✅ Episodio maníaco
- ❌ Episodio hipomaníaco — *La hipomanía no suele causar deterioro funcional severo (gastarse todos los ahorros) ni requiere hospitalización.*
- ❌ Trastorno de personalidad límite — *La impulsividad en TLP es crónica; aquí es un episodio agudo con disminución de necesidad de sueño.*
- ❌ Consumo de cocaína (intoxicación) — *No hay antecedente de consumo ni intoxicación aguda descrita; el patrón (disminución de necesidad de sueño + gastos + verborrea) es un episodio maníaco completo que además requiere hospitalización.*

**Explicación mostrada al jugador:** Presenta disminución de la necesidad de sueño, verborrea y gastos excesivos (actividades de alto riesgo). El DSM-5 establece que el episodio maníaco requiere al menos 7 días, SALVO que la gravedad requiera hospitalización — en cuyo caso puede diagnosticarse con cualquier duración. Los gastos de todos sus ahorros representan un deterioro grave que justifica el diagnóstico de episodio maníaco independientemente de los 5 días de duración.

**Mensaje para llevarse:** Manía = 1 semana + gran disfunción. Hipomanía = 4 días + no disfunción grave.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_005_ESQUIZOFRENIA_PROGNOSTICO — Psicosis y Criterios Clínicos: Factores de Buen Pronóstico

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Esquizofrenia: Factores de Buen Pronóstico

**Historia clínica**

> Factores de buen pronóstico en esquizofrenia: inicio tardío, factores precipitantes claros (estrés), inicio agudo, buen ajuste social previo, síntomas positivos predominantes, género femenino, ausencia de anomalías cerebrales estructurales.

**Pregunta 1.** ¿Cuál de los siguientes pacientes tiene, estadísticamente, un mejor pronóstico para su cuadro de esquizofrenia?

- ✅ Mujer de 35 años con inicio brusco tras despido laboral y delirios de persecución
- ❌ Varón de 18 años con inicio insidioso y aislamiento social de años — *El inicio temprano y el inicio insidioso son factores de mal pronóstico.*
- ❌ Paciente con predominio de síntomas negativos (alogia, avolición) — *El predominio de síntomas negativos se asocia a peor respuesta funcional y peor pronóstico, no a mejor pronóstico.*
- ❌ Paciente con antecedentes familiares directos de esquizofrenia — *La carga genética familiar se asocia a mayor vulnerabilidad y peor pronóstico, no a mejor pronóstico.*

**Explicación mostrada al jugador:** Mujer, inicio tardío (35 años), inicio agudo y factor precipitante (despido) son todos indicadores de mejor pronóstico funcional.

**Mensaje para llevarse:** Buen pronóstico = 'Brote agudo en persona estable'. Mal pronóstico = 'Deterioro lento en joven'.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_006_TRASTORNO_CORTA_DURACION — Espectro de la Esquizofrenia: Criterios Temporales

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Espectro Psicótico: Criterios Temporales

**Historia clínica**

> Diferenciación temporal de trastornos psicóticos: 1) Trastorno psicótico breve: <1 mes con retorno al funcionamiento basal. 2) Trastorno esquizofreniforme: 1-6 meses. 3) Esquizofrenia: >6 meses.

**Pregunta 1.** Estudiante de 20 años presenta delirios y alucinaciones auditivas de inicio súbito durante los exámenes finales. A los 15 días los síntomas desaparecen por completo y vuelve a su estado normal. ¿Diagnóstico?

- ✅ Trastorno psicótico breve
- ❌ Esquizofrenia — *Requiere al menos 6 meses de síntomas.*
- ❌ Trastorno esquizofreniforme — *Requiere al menos 1 mes de síntomas.*
- ❌ Trastorno esquizotípico — *El trastorno esquizotípico es una alteración crónica de la personalidad caracterizada por excentricidades, pensamiento mágico y retraimiento social permanente, sin episodios psicóticos agudos de inicio súbito y resolución completa.*

**Explicación mostrada al jugador:** La duración de los síntomas fue de 15 días (<1 mes) con recuperación total, lo que define al trastorno psicótico breve.

**Mensaje para llevarse:** En psicosis, el tiempo es el diagnóstico: <1 mes, 1 a 6 meses, o >6 meses.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_007_INDICACIONES_TEC — Terapia Electroconvulsiva (TEC): Indicaciones

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> La TEC es una intervención segura y eficaz. Indicaciones de primera línea: 1) Depresión con riesgo suicida inminente, 2) Depresión con catatonia, 3) Depresión con rechazo alimentario grave, 4) Depresión psicótica en el embarazo, 5) Manía resistente o maligna.

**Pregunta 1.** ¿En cuál de los siguientes casos la TEC se considera el tratamiento de elección inicial (primera línea)?

- ✅ Depresión mayor severa con rechazo absoluto a la ingesta de líquidos y sólidos
- ❌ Distimia leve de larga evolución — *La distimia representa un trastorno depresivo persistente leve y de curso crónico; no presenta criterios de gravedad ni urgencia vital que justifiquen la TEC.*
- ❌ Episodio depresivo mayor sin ideación suicida que no ha probado fármacos — *La depresión mayor no complicada debe tratarse inicialmente con psicoterapia y farmacoterapia (ISRS); la TEC se reserva como primera línea ante riesgo inminente de muerte o catatonia refractaria.*
- ❌ Fobia específica a volar — *Las fobias específicas se manejan de elección con terapia conductual de exposición; la TEC no tiene indicación en trastornos de ansiedad focalizados.*

**Explicación mostrada al jugador:** El rechazo alimentario grave es una urgencia vital por deshidratación y desnutrición, donde se necesita una respuesta terapéutica rápida que solo la TEC ofrece de forma confiable.

**Mensaje para llevarse:** La TEC es una intervención de primera línea y alta efectividad en urgencias psiquiátricas con riesgo de vida inminente, tales como depresión con rechazo alimentario, riesgo de suicidio y catatonia severa.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_008_SINDROME_NEUROLEPTICO_MALIGNO — SNM: Clínica y Manejo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Síndrome Neuroléptico Maligno (SNM) es una urgencia causada por antipsicóticos. Clínica: Tetrada de 1) Hipertermia extrema, 2) Rigidez muscular severa ('en tubo de plomo'), 3) Alteración del estado mental, 4) Inestabilidad autonómica. Laboratorio: Elevación marcada de CPK y leucocitosis. Manejo: Suspender antipsicótico, soporte vital, dantroleno o bromocriptina.

**Pregunta 1.** Paciente que toma haloperidol presenta fiebre de 40°C, rigidez muscular extrema que impide el movimiento y confusión. ¿Cuál es el hallazgo de laboratorio más característico?

- ✅ Elevación masiva de Creatina Fosfoquinasa (CPK)
- ❌ Hipopotasemia severa — *Aunque los electrólitos séricos pueden alterarse secundariamente, la elevación masiva de CPK secundaria a la rabdomiólisis extrema es el marcador patognomónico principal en el SNM.*
- ❌ Linfocitosis con eosinofilia — *Es característica de reacciones alérgicas severas a fármacos (como el síndrome de DRESS), no del SNM, el cual cursa con rigidez 'en tubo de plomo' y tormenta autonómica.*
- ❌ Trombocitosis — *El aumento de plaquetas no está fisiopatológicamente asociado al SNM; en este síndrome es característico observar leucocitosis reactiva y elevación masiva de CPK.*

**Explicación mostrada al jugador:** La rigidez muscular severa causa rabdomiólisis, lo que eleva drásticamente los niveles de CPK en sangre (usualmente >1000, llegando a decenas de miles).

**Mensaje para llevarse:** SNM = Fiebre + Rigidez + CPK alta. ¡Suspende el neuroléptico ya!

⚑ respuesta correcta mucho más larga (47 vs 28 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_009_WERNICKE — Encefalopatía de Urgencia Neuro-Nutricional

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Encefalopatía de Wernicke

**Historia clínica**

> La encefalopatía de Wernicke se debe a deficiencia de tiamina (Vitamina B1), común en alcoholismo crónico. Tríada clásica: 1) Ataxia, 2) Oftalmoplejía (usualmente nistagmo o parálisis del VI par), 3) Confusión. El tratamiento es tiamina parenteral inmediata. Si se da glucosa antes que tiamina, el cuadro puede empeorar drásticamente.

**Pregunta 1.** Paciente con dependencia al alcohol llega desorientado, con marcha inestable y nistagmo horizontal. ¿Cuál es la primera intervención terapéutica?

- ✅ Administrar Tiamina IM o IV
- ❌ Suero glucosado al 5% inmediato — *La administración de glucosa sin tiamina previa agota la poca tiamina celular y puede precipitar o agravar de forma irreversible la encefalopatía de Wernicke.*
- ❌ Lorazepam para evitar abstinencia — *El lorazepam es útil en la abstinencia alcohólica no complicada, pero no corrige la deficiencia de tiamina de la encefalopatía de Wernicke y no debe retrasar la terapia parenteral.*
- ❌ TAC de cráneo simple — *La neuroimagen es útil para descartar otras patologías (como hematomas), pero ante la sospecha clínica de Wernicke, la tiamina parenteral debe aplicarse de inmediato y sin demoras por estudios.*

**Explicación mostrada al jugador:** La sospecha de Wernicke obliga a administrar tiamina antes que cualquier otra cosa, especialmente antes de la glucosa (que consume la poca tiamina restante y puede causar daño cerebral irreversible).

**Mensaje para llevarse:** En urgencias: 'Tiamina antes que Glucosa' en el paciente alcohólico o desnutrido.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_010_INTOXICACION_LITIO — Urgencias por Consumo de Sustancias o Fármacos Aguda por Litio: Manejo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* farmacologia · *Título interno:* Intoxicación Aguda por Litio: Manejo

**Historia clínica**

> La intoxicación por litio puede ser aguda o crónica. Síntomas: gastrointestinales (tempranos en aguda), neurológicos (ataxia, temblor grueso, confusión, convulsiones). Manejo: hidratación agresiva con solución salina. Si el nivel es >4.0 mEq/L (aguda) o >2.5 mEq/L con síntomas severos, la hemodiálisis es el tratamiento de elección.

**Pregunta 1.** Paciente que tomó 20 tabletas de litio llega con nivel de 4.5 mEq/L, letargia y temblor grueso. ¿Cuál es el tratamiento definitivo?

- ✅ Hemodiálisis
- ❌ Lavado gástrico con carbón activado — *El litio es un catión cargado de tamaño muy pequeño y no se adsorbe en el carbón activado, lo que hace inútil esta medida en la descontaminación.*
- ❌ Hidratación con agua libre oral — *Se prefiere la infusión agresiva de solución salina isotónica para forzar la excreción renal de litio (compitiendo por el sodio en el túbulo proximal), y diálisis si excede los 4.0 mEq/L.*
- ❌ Forzar diuresis con furosemida — *Los diuréticos de asa como la furosemida no aumentan la depuración de litio y pueden provocar deshidratación, disminuyendo la tasa de filtración glomerular y empeorando la intoxicación.*

**Explicación mostrada al jugador:** Niveles >4.0 en intoxicación aguda o síntomas neurológicos graves son indicación clara de hemodiálisis, que es el método más rápido para eliminar el litio.

**Mensaje para llevarse:** Litio alto + síntomas neurológicos = Hemodiálisis.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_011_PARADIGMA_REDUCCION_DAÑOS — Reducción de Daños en Consumo de Sustancias

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* psiquiatria_social · *Título interno:* Reducción de Daños en Sustancias

**Historia clínica**

> La reducción de daños es un enfoque que prioriza disminuir las consecuencias negativas del consumo de sustancias (ej. sobredosis, VIH) sin exigir necesariamente la abstinencia inmediata. Ejemplos: programas de intercambio de jeringas, salas de consumo seguro y terapia de sustitución con metadona.

**Pregunta 1.** ¿Cuál es un ejemplo representativo del enfoque de 'Reducción de Daños'?

- ✅ Proporcionar naloxona a usuarios de heroína para revertir sobredosis
- ❌ Internamiento forzoso hasta lograr desintoxicación — *Es un enfoque basado en la abstinencia obligatoria, no en la reducción de daños.*
- ❌ Prohibición estricta de cualquier parafernalia — *La prohibición punitiva no reduce muertes por sobredosis y aumenta el riesgo (parafernalia compartida); la reducción de daños acepta el consumo y minimiza sus consecuencias.*
- ❌ Sanciones legales por posesión de consumo — *Las sanciones penales criminalizan sin reducir mortalidad ni transmisión de VIH; son contrarias al paradigma de reducción de daños.*

**Explicación mostrada al jugador:** El suministro de naloxona busca evitar la muerte por sobredosis, aceptando que el consumo puede ocurrir, lo cual es el núcleo de la reducción de daños.

**Mensaje para llevarse:** Reducción de daños = 'Si no puedes dejar de usar, hagamos que mueras menos por usar'.

⚑ respuesta correcta mucho más larga (68 vs 50 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_012_CRISIS_AGITACION_AGUDO — Protocolo de Agitación Aguda

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> En agitación psicomotriz, la desescalada verbal es el primer paso. Si falla y hay riesgo inminente, se usa contención farmacológica. El 'cóctel' clásico incluye un antipsicótico (haloperidol) y una benzodiacepina (midazolam o lorazepam). El monitoreo de signos vitales post-sedación es obligatorio.

**Pregunta 1.** Paciente agitado y violento amenaza al personal. La desescalada verbal ha fallado. ¿Cuál es la combinación farmacológica IM más recomendada?

- ✅ Haloperidol 5 mg + Midazolam 5 mg IM
- ❌ Amitriptilina 50 mg VO — *Es un antidepresivo tricíclico, no tiene rol en el manejo de la agitación aguda.*
- ❌ Solo Fluoxetina 20 mg — *Un ISRS no tiene efecto sedante inmediato y tarda semanas en actuar; es inútil ante agitación con riesgo inminente.*
- ❌ Diazepam 10 mg solo (riesgo de depresión respiratoria) — *La monoterapia con BZD a dosis altas aumenta el riesgo de depresión respiratoria sin controlar la psicosis; la combinación haloperidol + midazolam permite dosis menores de cada fármaco.*

**Explicación mostrada al jugador:** La combinación de un antipsicótico típico y una BZD es más efectiva que cualquiera de los dos por separado y permite usar dosis menores de cada uno, reduciendo efectos secundarios.

**Mensaje para llevarse:** Agitación = 1) Verbal, 2) Fármacos IM, 3) Sujeción (último recurso).

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_013_TCA_BULIMIA_SIGNOS — Signos Físicos en Trastorno de la Conducta Alimentaria Nerviosa

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Signos Físicos en Bulimia Nerviosa

**Historia clínica**

> Hallazgos físicos en bulimia (por vómito): Signo de Russell (callosidades en nudillos), erosión del esmalte dental (perimólisis), tumefacción de glándulas parótidas, alcalosis metabólica e hipopotasemia.

**Pregunta 1.** Paciente consulta por aumento de tamaño de ambas mejillas (parótidas) de forma indolora. A la exploración presenta lesiones cicatriciales en los nudillos. ¿Qué diagnóstico sospecha?

- ✅ Bulimia nerviosa con conductas purgativas (vómito)
- ❌ Anorexia nerviosa restrictiva — *La anorexia de tipo restrictivo no cursa con conductas purgativas frecuentes; por ende, no suele presentar signo de Russell ni hipertrofia de glándulas parótidas.*
- ❌ Parotiditis viral (paperas) — *La parotiditis viral cursa con dolor inflamatorio agudo, fiebre y malestar constitucional, y no explica las lesiones por roce (signo de Russell) en los nudillos.*
- ❌ Sialolitiasis — *La sialolitiasis es una obstrucción de conductos salivales que suele ser unilateral y dolorosa (asociada a la salivación durante comidas), sin lesiones en manos ni esmalte dental.*

**Explicación mostrada al jugador:** La hipertrofia parotídea y el signo de Russell (cicatrices en nudillos por fricción con los dientes al inducir vómito) son signos físicos clásicos de bulimia.

**Mensaje para llevarse:** En TCA, las manos y la boca dicen lo que el paciente calla.

⚑ respuesta correcta mucho más larga (50 vs 29 car.)  
⚑ el título comparte con la respuesta: nerviosa

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_014_COMPLICACION_ANTIPSICOTICOS — Antipsicóticos: Distonía Aguda

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* farmacologia

**Historia clínica**

> La distonía aguda es una reacción extrapiramidal temprana (horas a días). Clínica: contracción involuntaria de cuello (tortícolis), mandíbula (trismo) o mirada (crisis oculógiras). Manejo: Anticolinérgicos como biperideno o difenhidramina IM/IV.

**Pregunta 1.** Paciente que inició haloperidol hace 6 horas llega con la mirada fija hacia arriba y el cuello torcido dolorosamente. ¿Cuál es el tratamiento inmediato?

- ✅ Biperideno o Difenhidramina IM
- ❌ Aumentar dosis de haloperidol — *Es la causa del problema; empeoraría el cuadro.*
- ❌ Administrar un ISRS — *No corrige el desequilibrio dopamina/acetilcolina de la distonía y puede empeorar la rigidez extrapiramidal.*
- ❌ Observación solamente — *La distonía aguda es dolorosa y el trismo puede comprometer la vía aérea; requiere tratamiento inmediato con anticolinérgico.*

**Explicación mostrada al jugador:** Los síntomas describen una crisis oculógira y tortícolis (distonía aguda). El tratamiento es restaurar el balance dopamina/acetilcolina con un anticolinérgico.

**Mensaje para llevarse:** Distonía aguda = ¡Rápida respuesta a biperideno!

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_015_DELIRIUM_TREMENS_CLINICA — Delirium Tremens: Características

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Delirium Tremens (DT) es la forma más grave de abstinencia alcohólica (mortalidad histórica 5-15% sin tratamiento; con manejo actual en UCI <5%). Aparece a las 48-96 horas tras la última ingesta. Se caracteriza por delirium, agitación extrema, alucinaciones visuales/táctiles y tormenta autonómica (fiebre, diaforesis, taquicardia severa).

**Pregunta 1.** ¿Qué síntoma es fundamental para distinguir el Delirium Tremens de la abstinencia alcohólica leve?

- ✅ Desorientación y alteración de la conciencia (delirium)
- ❌ Temblor distal fino — *El temblor leve es un síntoma cardinal de la abstinencia alcohólica inicial (6-24 horas), pero no es específico del Delirium Tremens.*
- ❌ Ansiedad subjetiva — *La ansiedad subjetiva aparece tempranamente en la abstinencia leve y es inespecífica; el DT cursa con desorientación franca, delirium e inestabilidad autonómica grave.*
- ❌ Náuseas leves — *Las náuseas leves son parte de los síntomas digestivos de la abstinencia inicial (evaluada en CIWA-Ar), no un indicador de la gravedad y tormenta autonómica del DT.*

**Explicación mostrada al jugador:** La desorientación (delirium) y la inestabilidad autonómica severa marcan el paso de abstinencia simple a DT.

**Mensaje para llevarse:** Delirium Tremens: El tiempo pico es al 3er o 4to día sin alcohol.

⚑ respuesta correcta mucho más larga (55 vs 19 car.)  
⚑ el título comparte con la respuesta: delirium

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_016_SINDROME_SEROTONINERGICO_GRAVE — Toxicidad por Psicofármacos Severo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* farmacologia · *Título interno:* Síndrome Serotoninérgico Severo

**Historia clínica**

> El síndrome serotoninérgico severo ocurre por exceso de serotonina (ej. mezclar ISRS con IMAO, tramadol o éxtasis). Tríada: 1) Alteración mental, 2) Autonómica (midriasis, fiebre), 3) Neuromuscular (hiperreflexia, clonus espontáneo). El clonus es el signo más característico.

**Pregunta 1.** Paciente que toma fluoxetina ingiere tramadol por dolor. Presenta diaforesis, midriasis, fiebre y 'sacudidas' rítmicas al flexionar el pie (clonus). ¿Qué sospecha?

- ✅ Síndrome Serotoninérgico
- ❌ Síndrome Neuroléptico Maligno — *El SNM cursa con rigidez extrapiramidal 'en tubo de plomo' sin clonus ni hiperreflexia; la marcada hiperreflexia y el clonus son características definitorias del síndrome serotoninérgico, no del neuroléptico.*
- ❌ Intoxicación por opioides — *La sobredosis de opioides cursa con miosis puntiforme, bradipnea, letargo y coma; un cuadro clínico y autonómico totalmente opuesto al exceso de serotonina.*
- ❌ Crisis de pánico — *Aunque la crisis de pánico cursa con descarga adrenérgica (taquicardia, diaforesis), no presenta hipertermia física severa, clonus ni hiperreflexia neuromuscular.*

**Explicación mostrada al jugador:** La combinación de un ISRS con tramadol es un desencadenante clásico. La midriasis y la hiperreflexia/clonus orientan a exceso de serotonina.

**Mensaje para llevarse:** Serotoninérgico = Hiperreflexia/Clonus. Neuroléptico Maligno = Rigidez extrema.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_017_REACCION_COCAINA — Urgencias por Consumo de Sustancias o Fármacos por Cocaína: Manejo Inicial

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Intoxicación por Cocaína: Manejo Inicial

**Historia clínica**

> La intoxicación por cocaína causa midriasis, taquicardia, HTA y riesgo de arritmias o infarto. El manejo para la agitación y HTA son las benzodiacepinas. ¡Cuidado!: Los beta-bloqueadores están contraindicados en la fase aguda por riesgo de estimulación alfa-adrenérgica sin oposición (empeorando la HTA).

**Pregunta 1.** Paciente con midriasis, dolor torácico y TA 180/110 tras consumo de cocaína. ¿Qué fármaco NO debe administrarse inicialmente?

- ✅ Propranolol (Beta-bloqueador)
- ❌ Diazepam — *Es la primera línea para bajar la estimulación simpática central.*
- ❌ Nitroglicerina — *La nitroglicerina SÍ puede administrarse en dolor torácico por cocaína para aliviar el vasoespasmo coronario. La pregunta pregunta qué NO debe darse; la nitroglicerina NO está contraindicada en este contexto.*
- ❌ Aspirina — *La aspirina SÍ tiene indicación ante sospecha de síndrome coronario agudo por cocaína (riesgo trombótico asociado). La pregunta pregunta qué NO debe darse; la aspirina NO está contraindicada en este contexto.*

**Explicación mostrada al jugador:** El bloqueo beta deja los receptores alfa libres para recibir toda la carga simpatomimética, causando vasoconstricción coronaria y sistémica masiva.

**Mensaje para llevarse:** Cocaína = ¡Prohibido Beta-bloqueadores!

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_018_DEMENCIA_FRONTOTEMPORAL — Caso Clínico: Hombre de 55 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Demencia Frontotemporal: Variante Conductual

**Historia clínica**

> La demencia frontotemporal (variante conductual) suele iniciar jóvenes (50-60 años). Se caracteriza por cambios en la personalidad, desinhibición social (comportamientos inapropiados), apatía y pérdida de la empatía. La memoria suele estar preservada al inicio.

**Pregunta 1.** Hombre de 55 años, previamente educado, empieza a decir obscenidades en público, orina en la calle y parece no importarle el llanto de su esposa. Su memoria para hechos recientes es normal. ¿Qué sospecha?

- ✅ Demencia frontotemporal
- ❌ Enfermedad de Alzheimer — *La Enfermedad de Alzheimer típicamente inicia con fallas notables en la memoria de corto plazo y orientación espacial, preservando la conducta y la empatía social hasta fases avanzadas.*
- ❌ Depresión tardía — *Aunque la depresión tardía causa apatía y retraimiento social, no cursa con desinhibición social conductual, comentarios obscenos en público ni conductas socialmente inapropiadas.*
- ❌ Tumor frontal — *Un tumor en el lóbulo frontal (ej. meningioma) puede mimetizar este síndrome conductual frontal. Se diferencia por la presencia de datos de alarma neurológica (cefalea progresiva, hipertensión intracraneal) y se confirma mediante neuroimagen (RMN).*

**Explicación mostrada al jugador:** La desinhibición y pérdida de empatía en un paciente relativamente joven con memoria preservada son típicas de la degeneración lobar frontal.

**Mensaje para llevarse:** Cambio de personalidad + Desinhibición + Paciente < 65 años = Frontotemporal.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_019_TDAH_NIÑOS_CRITERIOS — Caso Clínico: Niño de 8 años

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TDAH: Criterios de Escolaridad

**Historia clínica**

> El TDAH requiere que los síntomas (inatención e/o hiperactividad-impulsividad) estén presentes antes de los 12 años y se manifiesten en al menos DOS ambientes (ej. casa y escuela).

**Pregunta 1.** Niño de 8 años es muy inquieto en casa, pero su maestra reporta que en la escuela se porta excelente, sigue reglas y termina sus trabajos. ¿Cumple criterios para TDAH?

- ✅ No, porque los síntomas no se presentan en dos o más ambientes
- ❌ Sí, la inquietud en casa es suficiente — *Va en contra del Criterio D del DSM-5 que exige varios ambientes.*
- ❌ Sí, porque tiene menos de 12 años — *Tener menos de 12 años no es criterio suficiente; se requiere que los síntomas se manifiesten en al menos dos ambientes, lo que aquí no ocurre.*
- ❌ No, requiere tener al menos 12 años para el diagnóstico — *El criterio es que los síntomas inicien ANTES de los 12 años, no tener 12 años al diagnóstico; la verdadera razón de exclusión es la falta de manifestación en dos ambientes.*

**Explicación mostrada al jugador:** La ubicuidad de los síntomas es fundamental para el TDAH. Si solo ocurre en un lugar, es probable que se deba a factores ambientales específicos de ese sitio.

**Mensaje para llevarse:** TDAH = ¡Preguntar siempre por el reporte escolar!

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_020_PSICOSIS_BREVE — Trastorno Psicótico Breve post-estrés

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El trastorno psicótico breve a menudo ocurre tras un estresor traumático. Los síntomas (delirios, alucinaciones o lenguaje desorganizado) duran entre 1 día y 1 mes. El tratamiento suele ser con antipsicóticos a dosis bajas por tiempo corto.

**Pregunta 1.** Tras un terremoto, una mujer de 40 años empieza a decir que tiene 'poderes para leer el futuro' y escucha voces de ángeles. Llevaba 3 días sin dormir. Al cabo de una semana, tras dormir y tomar risperidona 1 mg, vuelve a ser la de siempre. ¿Diagnóstico?

- ✅ Trastorno psicótico breve con estresor notable
- ❌ Esquizofrenia de inicio tardío — *Se descarta debido a la resolución completa de los síntomas en una semana y el retorno al funcionamiento basal previo, mientras que la esquizofrenia requiere signos continuos por al menos 6 meses.*
- ❌ Trastorno afectivo bipolar — *Aunque la grandiosidad y la reducción de sueño pueden aparecer en un episodio maníaco, el TAB I requiere mínimo 7 días de síntomas (o cualquier duración si se hospitaliza) con historia de ciclos recurrentes. La resolución completa en una semana tras un estresor masivo (terremoto), sin episodios previos documentados, es más compatible con psicosis breve reactiva que con debut de TAB.*
- ❌ Trastorno esquizofreniforme — *El trastorno esquizofreniforme requiere que la sintomatología psicótica se mantenga activa durante al menos 1 mes y menos de 6 meses.*

**Explicación mostrada al jugador:** La aparición tras un trauma (terremoto) y la resolución en una semana (< 1 mes) encajan perfectamente en psicosis breve.

**Mensaje para llevarse:** Psicosis breve: < 1 mes. Es la reacción 'fractura' ante un estrés masivo.

⚑ respuesta correcta mucho más larga (46 vs 30 car.)  
⚑ el título comparte con la respuesta: trastorno, psicotico, breve

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_GAD_001_A — Trastorno de Ansiedad y Preocupación: Preocupación Excesiva

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Ansiedad Generalizada: Preocupación Excesiva

**Historia clínica**

> El Trastorno de Ansiedad Generalizada (TAG) se caracteriza por una ansiedad y preocupación excesivas que ocurren la mayoría de los días durante al menos seis meses. La persona encuentra difícil controlar la preocupación. Se asocia a síntomas como inquietud, fatiga, dificultad para concentrarse, irritabilidad, tensión muscular y alteraciones del sueño. Causa malestar clínicamente significativo o deterioro en el funcionamiento social, laboral u otras áreas importantes.

**Pregunta 1.** ¿Cuál es la característica central y definitoria del Trastorno de Ansiedad Generalizada (TAG)?

- ✅ Preocupación excesiva y difícil de controlar sobre múltiples eventos
- ❌ Ataques de pánico recurrentes e inesperados — *Esta es la característica definitoria del Trastorno de Pánico, no del TAG.*
- ❌ Miedo intenso a ser evaluado negativamente — *Este es el núcleo del Trastorno de Ansiedad Social (Fobia Social).*
- ❌ Conductas repetitivas para neutralizar la ansiedad — *Este es el componente compulsivo del Trastorno Obsesivo-Compulsivo (TOC).*

**Explicación mostrada al jugador:** La preocupación excesiva y difícil de controlar es la característica central del TAG. Los ataques de pánico son propios del trastorno de pánico, el miedo a la evaluación es típico de la ansiedad social y las conductas repetitivas son características del TOC.

**Mensaje para llevarse:** El TAG se define por una preocupación crónica, excesiva e incontrolable que persiste durante al menos seis meses y se acompaña de síntomas somáticos como tensión muscular y fatiga.

⚑ respuesta correcta mucho más larga (68 vs 50 car.)  
⚑ el título comparte con la respuesta: preocupacion, excesiva

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_PANIC_001_A — Urgencias de Ansiedad: Crisis Inesperadas

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Pánico: Crisis Inesperadas

**Historia clínica**

> El Trastorno de Pánico se caracteriza por la presencia de ataques de pánico recurrentes e inesperados. Un ataque de pánico es un período de miedo o malestar intenso en el que aparecen de forma súbita cuatro o más de los siguientes síntomas: palpitaciones, sudoración, temblores, sensación de ahogo, dolor torácico, náuseas, mareo, desrealización, miedo a perder el control o a morir. Para el diagnóstico, al menos uno de los ataques debe ir seguido de un mes o más de preocupación persistente por tener más ataques o un cambio de comportamiento maladaptativo.

**Pregunta 1.** Un paciente describe episodios repentinos de miedo intenso que alcanzan su punto máximo en minutos, acompañados de palpitaciones, sudoración y miedo a morir. Estos episodios ocurren sin un desencadenante claro. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno de Pánico
- ❌ Trastorno de Ansiedad Generalizada — *El TAG se caracteriza por una preocupación crónica y difusa, no por ataques de pánico agudos e inesperados.*
- ❌ Trastorno de Ansiedad Social — *El miedo en la ansiedad social está vinculado a situaciones de evaluación social, no a ataques espontáneos.*
- ❌ Fobia Específica — *La fobia específica implica miedo a un objeto o situación particular, no a ataques inesperados.*

**Explicación mostrada al jugador:** La presencia de ataques de pánico recurrentes e inesperados, con síntomas somáticos y cognitivos intensos, es el sello distintivo del Trastorno de Pánico. La preocupación persistente por las crisis es clave para el diagnóstico.

**Mensaje para llevarse:** El Trastorno de Pánico se define por ataques de pánico inesperados y recurrentes, seguidos de una preocupación persistente por las consecuencias de los ataques o un cambio significativo en el comportamiento relacionado con ellos.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SAD_001_A — Trastorno de Ansiedad Social: Miedo a la Evaluación

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Trastorno de Ansiedad Social (Fobia Social) se caracteriza por un miedo o ansiedad intensa y persistente en una o más situaciones sociales o de actuación en las que la persona está expuesta al posible escrutinio por parte de otros. El individuo teme actuar de una manera que sea evaluada negativamente. Las situaciones sociales casi siempre provocan miedo o ansiedad y se evitan o soportan con gran malestar. El miedo o la ansiedad es desproporcionado y causa un deterioro clínicamente significativo.

**Pregunta 1.** Un paciente evita activamente hablar en público, asistir a fiestas y comer en restaurantes por miedo a ser juzgado y humillado. Reconoce que su miedo es excesivo. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno de Ansiedad Social (Fobia Social)
- ❌ Trastorno de Pánico con Agorafobia — *El miedo en la agorafobia se centra en lugares de los que podría ser difícil escapar o donde no se podría recibir ayuda, no en la evaluación social.*
- ❌ Trastorno de Ansiedad Generalizada — *La preocupación en el TAG es generalizada y no se limita a situaciones sociales.*
- ❌ Trastorno de Personalidad por Evitación — *Aunque el TPE tiene un patrón de evitación social, el Trastorno de Ansiedad Social es un diagnóstico más específico y se diagnostica cuando los síntomas son prominentes y causan un deterioro significativo. Pueden ser comórbidos, pero la descripción encaja mejor con el trastorno de ansiedad.*

**Explicación mostrada al jugador:** El miedo intenso y persistente a ser evaluado negativamente en situaciones sociales, con la consiguiente evitación, es el núcleo del Trastorno de Ansiedad Social.

**Mensaje para llevarse:** El Trastorno de Ansiedad Social no es timidez; es un miedo intenso y debilitante a la evaluación negativa que conduce a la evitación de situaciones sociales, interfiriendo significativamente en la vida de la persona.

⚑ el título comparte con la respuesta: trastorno, ansiedad, social

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_OCD_001_A — Ansiedad y Conductas Repetitivas: Obsesiones y Compulsiones

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TOC: Obsesiones y Compulsiones

**Historia clínica**

> El Trastorno Obsesivo-Compulsivo (TOC) se caracteriza por la presencia de obsesiones, compulsiones, o ambas. Las obsesiones son pensamientos, impulsos o imágenes recurrentes y persistentes que se experimentan como intrusivos y no deseados, causando ansiedad o malestar. Las compulsiones son comportamientos repetitivos o actos mentales que la persona se siente impulsada a realizar en respuesta a una obsesión, con el objetivo de neutralizarla o reducir el malestar. Estas obsesiones y compulsiones consumen tiempo (más de una hora al día) o causan un deterioro clínicamente significativo.

**Pregunta 1.** Un paciente describe pensamientos repetitivos e intrusivos de que sus manos están contaminadas, lo que le causa una gran ansiedad. Para aliviar esta ansiedad, se lava las manos hasta 50 veces al día, llegando a dañarse la piel. Reconoce que sus pensamientos son irracionales. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno Obsesivo-Compulsivo (TOC)
- ❌ Trastorno de Ansiedad por Enfermedad (Hipocondría) — *La hipocondría se centra en el miedo a tener una enfermedad grave, no en pensamientos intrusivos que se neutralizan con rituales.*
- ❌ Trastorno de Ansiedad Generalizada — *La preocupación en el TAG es sobre eventos de la vida real, no sobre pensamientos intrusivos egodistónicos.*
- ❌ Trastorno de Personalidad Obsesivo-Compulsiva — *El TPOC es un patrón de personalidad caracterizado por un perfeccionismo y control excesivos, no por obsesiones y compulsiones egodistónicas como en el TOC.*

**Explicación mostrada al jugador:** La presencia de obsesiones (pensamientos de contaminación) y compulsiones (lavado de manos) que consumen tiempo y causan deterioro, junto con el reconocimiento de su irracionalidad (insight), es el cuadro clásico del TOC.

**Mensaje para llevarse:** El TOC se diferencia de la preocupación normal por la naturaleza egodistónica de las obsesiones (el paciente las reconoce como producto de su mente) y el tiempo significativo que consumen las compulsiones, causando un deterioro funcional.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_PTSD_003_A — TEPT: Clasificación y Síntomas Nucleares

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Trastorno de Estrés Postraumático (TEPT) puede desarrollarse tras la exposición a la muerte, amenaza de muerte, lesión grave o violencia sexual. Los síntomas se agrupan en cuatro clusters: 1) Intrusión (recuerdos angustiosos, pesadillas, flashbacks), 2) Evitación (de estímulos relacionados con el trauma), 3) Alteraciones negativas en la cognición y el estado de ánimo, y 4) Alteraciones en la activación y reactividad (hipervigilancia, respuesta de sobresalto exagerada). Los síntomas deben durar más de un mes.

**Pregunta 1.** Un veterano de guerra presenta recurrentes pesadillas sobre el combate, evita activamente cualquier lugar o conversación que le recuerde la guerra, se siente constantemente alerta y tiene dificultades para conciliar el sueño. Los síntomas comenzaron hace 3 meses. ¿Cuál es el diagnóstico más probable y qué cluster de síntomas representan las pesadillas?

- ✅ Trastorno de Estrés Postraumático (TEPT); las pesadillas pertenecen al cluster de Intrusión.
- ❌ Trastorno de Estrés Agudo; las pesadillas pertenecen a la Evitación. — *El Trastorno de Estrés Agudo se diagnostica si los síntomas duran menos de un mes. Además, las pesadillas son un síntoma de intrusión, no de evitación.*
- ❌ Trastorno de Adaptación; las pesadillas son un síntoma de activación. — *El Trastorno de Adaptación se da en respuesta a un estresor psicosocial identificable y no suele presentar el patrón completo de síntomas de TEPT, como flashbacks o hipervigilancia.*
- ❌ Trastorno de Pánico; las pesadillas son un síntoma cognitivo. — *El Trastorno de Pánico se caracteriza por ataques de pánico, no por pesadillas relacionadas con un trauma.*

**Explicación mostrada al jugador:** La duración de más de un mes y los síntomas de los cuatro clusters (intrusión, evitación y activación) cumplen con los criterios para TEPT. Las pesadillas son una forma de reexperimentación o intrusión del evento traumático.

**Mensaje para llevarse:** El TEPT se diagnostica cuando los síntomas persisten más de un mes después de la exposición a un trauma. Sus cuatro clusters de síntomas (intrusión, evitación, alteraciones cognitivo-anímicas y alteraciones de la activación) son clave para su identificación.

⚑ respuesta correcta mucho más larga (92 vs 69 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_BIP_003_A — Trastorno del Afecto: Episodio Hipomaníaco vs. Maníaco

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Bipolar: Episodio Hipomaníaco vs. Maníaco

**Historia clínica**

> El Trastorno Bipolar I se define por la presencia de al menos un episodio maníaco. Un episodio maníaco es un período de estado de ánimo anormal y persistentemente elevado, expansivo o irritable, y un aumento anormal y persistente de la actividad o la energía, que dura al menos una semana y está presente la mayor parte del día, casi todos los días. Causa un deterioro funcional marcado o requiere hospitalización. El Trastorno Bipolar II se caracteriza por uno o más episodios depresivos mayores y al menos un episodio hipomaníaco, pero nunca un episodio maníaco. La hipomanía dura al menos cuatro días y no causa un deterioro funcional grave.

**Pregunta 1.** Un paciente presenta un período de 5 días de estado de ánimo inusualmente alegre, con menos necesidad de sueño, mayor energía y productividad en el trabajo. Sus amigos notan el cambio, pero no interfiere significativamente con su vida. Adicionalmente, refiere que el año pasado tuvo un episodio de 2 meses donde no podía levantarse de la cama y perdió el interés en todo. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno Bipolar II (episodio hipomaníaco)
- ❌ Trastorno Bipolar I (episodio maníaco) — *Un episodio maníaco requiere una duración de al menos una semana y causa un deterioro funcional significativo o requiere hospitalización, lo cual no se describe en este caso.*
- ❌ Trastorno Ciclotímico — *El trastorno ciclotímico implica numerosos períodos de síntomas hipomaníacos y depresivos que no cumplen los criterios completos para un episodio, durante al menos dos años. El caso describe episodios que sí cumplen criterios.*
- ❌ Trastorno de Personalidad Límite — *La inestabilidad anímica en el TLP es reactiva y de corta duración (horas), no se presenta como un episodio sostenido de euforia y aumento de energía.*

**Explicación mostrada al jugador:** La duración de 5 días, la ausencia de deterioro funcional grave en el episodio actual y la presencia de un episodio depresivo mayor previo apuntan a un episodio hipomaníaco, característico del Trastorno Bipolar II.

**Mensaje para llevarse:** La diferencia clave entre un episodio maníaco (Bipolar I) y uno hipomaníaco (Bipolar II) es la duración (1 semana vs. 4 días) y la gravedad (deterioro marcado vs. cambio leve). El Bipolar II requiere además la presencia de al menos un episodio depresivo mayor.

⚑ el título comparte con la respuesta: trastorno, episodio, hipomaniaco

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_SUD_001_A — Trastorno por Consumo de Sustancias: Criterios

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico

**Historia clínica**

> El Trastorno por Consumo de Sustancias (TCS) se diagnostica según 11 criterios que se agrupan en cuatro categorías: 1) Control deficiente (consumir en mayor cantidad o por más tiempo del deseado, deseo persistente o esfuerzos infructuosos por controlar el consumo), 2) Deterioro social (incumplimiento de obligaciones, problemas interpersonales), 3) Consumo de riesgo (uso en situaciones físicamente peligrosas, consumo a pesar de problemas físicos o psicológicos), y 4) Criterios farmacológicos (tolerancia y abstinencia). La gravedad se clasifica como leve (2-3 criterios), moderada (4-5) o grave (6 o más).

**Pregunta 1.** Un paciente refiere que ha intentado dejar de beber alcohol en varias ocasiones sin éxito. Bebe cantidades mayores de las que planeaba, ha llegado a faltar al trabajo por resaca y su familia se ha quejado repetidamente. ¿Cuántos criterios para el Trastorno por Consumo de Alcohol se están ejemplificando en esta viñeta?

- ✅ Al menos 4: control deficiente (intentos fallidos y consumo mayor al deseado), deterioro social (incumplimiento de obligaciones y problemas familiares).
- ❌ 1 criterio: solo se menciona el deseo de beber. — *El caso menciona múltiples problemas: falta de control, problemas laborales y familiares, no solo el deseo.*
- ❌ 2 criterios: el consumo en situaciones peligrosas y la abstinencia. — *Estos criterios específicos (consumo de riesgo y abstinencia) no se mencionan en la viñeta.*
- ❌ 3 criterios: la tolerancia, la abstinencia y el consumo a pesar de los problemas. — *La viñeta no menciona tolerancia ni abstinencia, sino falta de control y consecuencias sociales.*

**Explicación mostrada al jugador:** Los criterios de TCS incluyen 'consumir en mayor cantidad de lo planeado', 'intentos fallidos por controlar el consumo', 'incumplimiento de obligaciones' y 'problemas interpersonales'. Esto ejemplifica al menos 4 criterios, lo que constituye un trastorno moderado.

**Mensaje para llevarse:** El Trastorno por Consumo de Sustancias se basa en un patrón problemático de consumo que incluye falta de control, deterioro social, uso de riesgo y criterios farmacológicos. La presencia de 2-3 criterios indica un trastorno leve, 4-5 moderado y 6 o más grave.

⚑ respuesta correcta mucho más larga (152 vs 81 car.)  
⚑ el título comparte con la respuesta: consumo

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_NCD_001_A — Trastorno Deterioro Cognitivo Mayor: Trastorno Deterioro Cognitivo

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Neurocognitivo Mayor: Demencia

**Historia clínica**

> El Trastorno Neurocognitivo Mayor (demencia) se caracteriza por un deterioro significativo en uno o más dominios cognitivos (atención compleja, función ejecutiva, aprendizaje y memoria, lenguaje, percepción motora o cognición social). El deterioro debe representar una disminución respecto a un nivel previo de funcionamiento, interferir con la independencia en las actividades cotidianas y no ocurrir exclusivamente en el contexto de un delirium. El diagnóstico de la Enfermedad de Alzheimer, la demencia vascular y otras causas se basa en la presentación clínica y los hallazgos de laboratorio o de neuroimagen.

**Pregunta 1.** Un paciente de 72 años presenta un deterioro progresivo de la memoria que ha empeorado en los últimos dos años. Su familia reporta que olvida citas, se pierde en lugares conocidos y tiene dificultades para manejar sus finanzas. ¿Cuál es la característica que define a este cuadro como un Trastorno Neurocognitivo Mayor?

- ✅ El deterioro cognitivo interfiere con la independencia en las actividades cotidianas.
- ❌ La edad del paciente es superior a 65 años. — *Aunque la edad es un factor de riesgo, no es un criterio diagnóstico. El deterioro cognitivo puede ocurrir en personas más jóvenes.*
- ❌ El paciente tiene dificultades para recordar nombres. — *Los olvidos de nombres pueden ser parte del envejecimiento normal; no definen por sí solos un trastorno neurocognitivo mayor.*
- ❌ El inicio del deterioro fue repentino. — *Un inicio repentino sugiere más un delirium o una causa vascular aguda que una demencia degenerativa, que suele tener un inicio insidioso.*

**Explicación mostrada al jugador:** La característica clave que distingue el trastorno neurocognitivo mayor (demencia) del menor es el deterioro significativo que interfiere con la independencia en las actividades cotidianas.

**Mensaje para llevarse:** Los trastornos neurocognitivos se diagnostican por la presencia de un deterioro cognitivo que representa una disminución respecto a un nivel previo y que interfiere con la independencia funcional del paciente.

⚑ respuesta correcta mucho más larga (85 vs 53 car.)  
⚑ el título comparte con la respuesta: deterioro, cognitivo

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ASD_003_A — Caso Clínico: Niño de 4 años

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TEA: Comunicación Social y Conductas Restrictivas

**Historia clínica**

> El Trastorno del Espectro Autista (TEA) se define por la presencia de: A) Déficits persistentes en la comunicación e interacción social en múltiples contextos, incluyendo problemas en la reciprocidad socioemocional, en las conductas comunicativas no verbales y en el desarrollo y mantenimiento de relaciones. B) Patrones restrictivos y repetitivos de comportamiento, intereses o actividades, como movimientos motores estereotipados, insistencia en la monotonía, intereses altamente restringidos o hiper o hiporreactividad a los estímulos sensoriales. Los síntomas deben estar presentes en las primeras fases del período de desarrollo y causar un deterioro clínicamente significativo.

**Pregunta 1.** Un niño de 4 años evita el contacto visual, no responde a su nombre y tiene un interés inusual por las aspas de los ventiladores. Se altera mucho si se cambia la ruta para ir al colegio. ¿Qué dominios del TEA están presentes en este caso?

- ✅ Déficit en la comunicación social (evita el contacto visual, no responde a su nombre) y patrones de comportamiento restringidos y repetitivos (interés por el ventilador, alteración por cambios de ruta).
- ❌ Solo presenta déficits en la comunicación social. — *El caso también describe claramente comportamientos repetitivos (interés por el ventilador) y rigidez (alteración por cambios de ruta).*
- ❌ Solo presenta patrones de comportamiento restringidos y repetitivos. — *El caso también describe déficits sociales claros (evita el contacto visual, no responde a su nombre).*
- ❌ Presenta síntomas de TDAH, no de TEA. — *Aunque la inatención puede estar presente, los déficits en la comunicación social y los patrones repetitivos son característicos del TEA y no del TDAH.*

**Explicación mostrada al jugador:** El caso presenta claramente ambos dominios necesarios para el diagnóstico de TEA: déficits en la comunicación e interacción social y patrones de comportamiento, intereses o actividades restringidos y repetitivos.

**Mensaje para llevarse:** El diagnóstico de TEA requiere la presencia de déficits en ambos dominios: 1) Comunicación e interacción social, y 2) Patrones restrictivos y repetitivos de comportamiento, intereses o actividades.

⚑ respuesta correcta mucho más larga (202 vs 68 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_ADHD_003_A — Trastorno del Neurodesarrollo: Subtipos y Persistencia en Adultos

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* TDAH: Subtipos y Persistencia en Adultos

**Historia clínica**

> El Trastorno por Déficit de Atención e Hiperactividad (TDAH) es un trastorno del neurodesarrollo que se caracteriza por un patrón persistente de inatención y/o hiperactividad-impulsividad que interfiere con el funcionamiento o desarrollo. Los síntomas deben haber estado presentes antes de los 12 años y manifestarse en dos o más contextos. Existen tres presentaciones: predominantemente inatento, predominantemente hiperactivo-impulsivo, y combinada. En adultos, la hiperactividad a menudo se manifiesta como inquietud o dificultad para relajarse.

**Pregunta 1.** Un adulto refiere dificultad para mantener la atención en el trabajo, es desorganizado y pierde objetos con frecuencia. Sus compañeros lo describen como alguien que 'siempre está en las nubes'. Refiere que desde niño ha tenido estos problemas, pero que 'la hiperactividad se le ha calmado'. ¿Cuál es la presentación más probable del TDAH en este paciente?

- ✅ Presentación predominantemente inatenta.
- ❌ Presentación predominantemente hiperactivo-impulsiva. — *El caso no describe síntomas prominentes de hiperactividad (como inquietud extrema) o impulsividad en la vida adulta, sino que se centra en la inatención.*
- ❌ Presentación combinada. — *Para la presentación combinada, se necesitan síntomas significativos tanto de inatención como de hiperactividad-impulsividad, y en este caso los síntomas de hiperactividad no son prominentes.*
- ❌ No cumple criterios para TDAH en la adultez. — *El paciente cumple con los criterios de inatención y reporta que los síntomas estaban presentes desde la infancia, lo que es consistente con el TDAH.*

**Explicación mostrada al jugador:** La descripción del paciente se centra en síntomas de inatención (dificultad para mantener la atención, desorganización, pérdida de objetos). La hiperactividad ha disminuido, lo cual es común en adultos con TDAH.

**Mensaje para llevarse:** El TDAH puede persistir en la edad adulta, aunque sus manifestaciones cambien. La hiperactividad motora tiende a disminuir, pero los síntomas de inatención suelen persistir y causar problemas significativos en el funcionamiento diario.

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## REAL_GEN_TCA_001_A — Trastorno por Trastorno Alimentario: Sin Conductas Compensatorias

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno por Atracón: Sin Conductas Compensatorias

**Historia clínica**

> El Trastorno por Atracón (Binge-Eating Disorder) se caracteriza por episodios recurrentes de atracones, que se definen por: 1) Ingesta de una cantidad de alimentos claramente superior a la que la mayoría de las personas ingerirían en un período de tiempo similar, y 2) Una sensación de falta de control sobre la ingesta durante el episodio. Los episodios se asocian a tres o más de los siguientes: comer mucho más rápido de lo normal, comer hasta sentirse incómodamente lleno, comer grandes cantidades cuando no se tiene hambre, comer solo por vergüenza, o sentirse disgustado, deprimido o culpable después. A diferencia de la bulimia, no hay conductas compensatorias inapropiadas recurrentes.

**Pregunta 1.** Un paciente describe episodios en los que come grandes cantidades de comida en poco tiempo, sintiendo que no puede parar. Después de estos episodios, se siente muy culpable y avergonzado. No se provoca el vómito ni realiza ejercicio excesivo para compensar. ¿Cuál es el diagnóstico más probable?

- ✅ Trastorno por Atracón (Binge-Eating Disorder)
- ❌ Bulimia Nerviosa — *La bulimia se caracteriza por atracones seguidos de conductas compensatorias inapropiadas, como el vómito o el uso de laxantes, que este paciente no presenta.*
- ❌ Anorexia Nerviosa, tipo purgativo — *La anorexia purgativa implica un peso corporal significativamente bajo y un miedo intenso a ganar peso, además de las conductas purgativas. El caso no menciona bajo peso.*
- ❌ Otro trastorno de la conducta alimentaria especificado (OSFED) — *Este diagnóstico se usa cuando los síntomas no cumplen los criterios completos para otro trastorno, pero el caso descrito sí cumple los criterios para el Trastorno por Atracón.*

**Explicación mostrada al jugador:** La presencia de atracones recurrentes con sensación de pérdida de control y malestar posterior, sin conductas compensatorias inapropiadas, es el sello distintivo del Trastorno por Atracón.

**Mensaje para llevarse:** El Trastorno por Atracón se diferencia de la Bulimia Nerviosa por la ausencia de conductas compensatorias recurrentes (vómitos, laxantes, ejercicio excesivo) después de los episodios de atracón.

⚑ el título comparte con la respuesta: trastorno

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## HOSP_021_TDPM — Salud Reproductiva: Síndrome Premenstrual vs. Trastorno Disfórico Premenstrual

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Disfórico Premenstrual: Diagnóstico Diferencial

**Historia clínica**

> El Trastorno Disfórico Premenstrual (TDPM) se caracteriza por síntomas de ánimo, irritabilidad, disforia y ansiedad que aparecen en la fase lútea del ciclo menstrual y remiten en la fase folicular. Los síntomas deben ser graves y causar deterioro funcional significativo. Se diferencia del Síndrome Premenstrual (SPM) por la severidad de los síntomas y el deterioro funcional. Los síntomas incluyen: labilidad afectiva, irritabilidad intensa, sentimientos de desesperanza, ansiedad, dificultad de concentración, fatiga, cambios en el apetito, insomnio o hipersomnia, y síntomas físicos como dolor o inflamación. Niega interferencia laboral o social grave derivada de estos síntomas.

**Pregunta 1.** Mujer de 32 años refiere irritabilidad, llanto fácil, fatiga e hinchazón abdominal que aparecen 10 días antes de la menstruación y desaparecen con el inicio del ciclo. Esto ocurre en al menos 3 de los últimos 4 ciclos. Niega depresión o ansiedad fuera de la fase lútea. ¿Cuál es el diagnóstico más probable?

- ✅ Síndrome Premenstrual (SPM)
- ❌ Depresión Mayor (TDM) — *El TDM requiere síntomas persistentes por al menos 2 semanas sin relación con el ciclo menstrual. La paciente niega síntomas fuera de la fase lútea.*
- ❌ Trastorno Disfórico Premenstrual (TDPM) — *El TDPM requiere síntomas más severos que causen deterioro funcional significativo (ej. interferencia laboral, conflictos interpersonales graves). La descripción sugiere síntomas leves-moderados.*
- ❌ Trastorno de Ansiedad Generalizada (TAG) — *El TAG se caracteriza por preocupación excesiva y persistente que no se limita a la fase lútea del ciclo menstrual.*

**Explicación mostrada al jugador:** El SPM se caracteriza por síntomas cíclicos predecibles que aparecen en la fase lútea y resuelven con la menstruación. A diferencia del TDPM, los síntomas no alcanzan la severidad para causar deterioro funcional significativo. La paciente niega síntomas fuera de la fase lútea, lo que descarta TDM o TAG.

**Mensaje para llevarse:** El SPM se distingue del TDPM por la severidad de los síntomas y el grado de deterioro funcional. El TDPM es un diagnóstico psiquiátrico que requiere síntomas graves y deterioro significativo.

⚑ el título comparte con la respuesta: sindrome, premenstrual

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_001_BDD — Espectro Obsesivo-Compulsivo: Trastorno Dismórfico Corporal

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Dismórfico Corporal: Insight

**Historia clínica**

> Joven de 22 años con preocupación persistente (6 horas/día) por sus poros faciales, que considera 'enormes y repulsivos', un defecto imperceptible o mínimo para los demás. Se mira al espejo repetidamente, evita salir y ha consultado a dos cirujanos plásticos. Refiere: 'sé que probablemente me veo normal, pero no puedo dejar de pensarlo'.

**Pregunta 1.** ¿Qué característica distingue al trastorno dismórfico corporal de un delirio somático?

- ✅ La capacidad de reconocer, al menos en algún momento, que la preocupación por el defecto es excesiva (insight)
- ❌ Convicción delirante fija e inamovible — *Eso correspondería al especificador 'con ideas delirantes' (trastorno delirante somático), no al TDC típico con insight conservado.*
- ❌ Presencia de alucinaciones visuales complejas — *Las alucinaciones visuales complejas son propias de psicosis o demencia con cuerpos de Lewy, no del TDC.*
- ❌ Falsificación intencional del síntoma — *La falsificación intencional define al trastorno facticio o a la simulación, no al TDC (preocupación genuina y egodistónica).*

**Explicación mostrada al jugador:** El TDC se diferencia del delirio somatotipo/hipocondriaco delirante porque el paciente conserva insight parcial: reconoce que su preocupación puede ser excesiva, aunque la convicción fluctúe.

**Mensaje para llevarse:** TDC = preocupación por defecto mínimo + comportamientos compulsivos de chequeo/evitación + insight fluctuante. Es del espectro obsesivo-compulsivo.

⚑ respuesta correcta mucho más larga (110 vs 45 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_002_LEWY — Trastorno Deterioro Cognitivo: Demencia con Cuerpos de Lewy

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Demencia con Cuerpos de Lewy: Tríada Clásica

**Historia clínica**

> Varón de 78 años con deterioro cognitivo progresivo. Su familia refiere alucinaciones visuales recurrentes bien formadas (ve personas que no están), fluctuación marcada del estado de alerta (días buenos y malos) y parkinsonismo de inicio reciente (rigidez, marcha lenta). Al recibir haloperidol bajo por agitación, empeoró notablemente.

**Pregunta 1.** ¿Cuál es el diagnóstico más probable y qué característica obliga a evitar los antipsicóticos típicos?

- ✅ Demencia con cuerpos de Lewy; la extrema sensibilidad a los antipsicóticos D2 (parkinsonismo severo o síndrome neuroléptico maligno)
- ❌ Demencia de Alzheimer; la memoria episódica temprana — *El Alzheimer inicia con amnesia prominente y las alucinaciones visuales aparecen en fases tardías; el parkinsonismo temprano no es típico.*
- ❌ Delirium por infección; la fiebre — *No se mencionan datos infecciosos ni un inicio agudo horas-días; el curso descrito es progresivo con fluctuación.*
- ❌ Trastorno psicótico breve; la duración <1 mes — *El deterioro es progresivo y crónico, no un episodio psicótico agudo autolimitado.*

**Explicación mostrada al jugador:** La tríada de alucinaciones visuales recurrentes + fluctuación cognitiva + parkinsonismo es característica de la demencia con cuerpos de Lewy. Hay hipersensibilidad acentuada a antipsicóticos típicos: se prefieren medidas no farmacológicas y, si se requiere fármaco, dosis mínimas de quetiapina o clozapina.

**Mensaje para llevarse:** Alucinaciones visuales + parkinsonismo + fluctuación = Lewy. Evita haloperidol: empeora el parkinsonismo y riesgo de SNM.

⚑ respuesta correcta mucho más larga (132 vs 52 car.)  
⚑ el título comparte con la respuesta: demencia, cuerpos

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_003_TOURETTE — Neurodesarrollo: Trastorno de Tourette

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Tourette: Criterios de Tics

**Historia clínica**

> Niño de 10 años con tics motores múltiples (parpadeo, encogimiento de hombros, contorsiones faciales) y tics vocales (gruñidos, aclaración de garganta) presentes casi a diario desde los 6 años. Los síntomas fluctúan pero nunca desaparecen por más de 2 meses consecutivos.

**Pregunta 1.** ¿Qué conjunto de características confirma el trastorno de Tourette frente a un trastorno de tics transitorio o persistente (crónico) motor o vocal?

- ✅ Tics motores y vocales presentes, aunque no necesariamente concurrentes, por más de 1 año sin remisión >3 meses
- ❌ Tics motores únicamente, por más de 3 meses — *Los tics motores aislados corresponden al trastorno de tics persistente (motor) o transitorio; Tourette requiere TAMBIÉN tics vocales.*
- ❌ Tics vocales únicamente, de inicio en la adultez — *Los tics vocales aislados son trastorno de tics persistente (vocal), y el inicio adulto sugiere causa secundaria (fármacos, lesiones), no Tourette.*
- ❌ Tics presentes solo durante episodios de estrés agudo — *Los tics del Tourette son crónicos y fluctuantes, no limitados a períodos de estrés.*

**Explicación mostrada al jugador:** El DSM-5 distingue: tics transitorios (motor y/o vocal, <1 año), trastorno de tics persistente motor O vocal (≥1 año), y Tourette (tics motores Y vocales, ≥1 año). El inicio debe ser antes de los 18 años.

**Mensaje para llevarse:** Tourette = tics motores + vocales, ≥1 año, inicio <18 años. Trastorno de tics persistente = solo motores O solo vocales.

⚑ respuesta correcta mucho más larga (111 vs 53 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_004_OPIOID_OVERDOSE — Urgencias por Consumo de Sustancias: Sobredosis por Opioides

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Urgencias: Sobredosis por Opioides

**Historia clínica**

> Hombre de 29 años encontrado en la calle. Presenta miosis puntiforme bilaterales, frecuencia respiratoria de 6 rpm, hiporreflexia, letargo profundo y marca de pinchazos en el antebrazo. Su acompañante refiere consumo de heroína hace 1 hora.

**Pregunta 1.** ¿Cuál es el tratamiento específico de primera línea y qué precaución obliga su corta vida media?

- ✅ Naloxona IV/IM; vigilar recurrencia de la depresión respiratoria por vida media más corta que muchos opioides (dosis repetidas o infusión)
- ❌ Flumazenil IV; evita la resedación por vida media larga — *El flumazenil es antagonista de benzodiacepinas, no de opioides, y puede precipitar convulsiones en usuarios crónicos o mezclas.*
- ❌ Carbón activado oral; adsorbe los opioides eficazmente — *El paciente con depresión respiratoria grave no protege su vía aérea; además la vía parenteral de la heroína hace inútil la adsorción gastrointestinal.*
- ❌ Haloperidol IM; controla la agitación — *El haloperidol no revierte la depresión respiratoria opioide y añade riesgo de arritmias y convulsiones.*

**Explicación mostrada al jugador:** La tríada miosis + bradipnea + coma es el toxidrome opioide. La naloxona es antagonista específico; su vida media (30-90 min) es menor que la de muchos opioides (morfina, metadona, fentanilo), por lo que se requiere reevaluación continua y dosis repetidas o infusión.

**Mensaje para llevarse:** Miosis + bradipnea + coma = opioides → naloxona. Ojo: la naloxona dura MENOS que el opioide; la resedación vuelve.

⚑ respuesta correcta mucho más larga (138 vs 55 car.)  
⚑ el título comparte con la respuesta: opioides

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_005_SOMATIC_SYMPTOM — Somatización: Trastorno de Síntomas Somáticos

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Síntomas Somáticos: Diferencial con Ansiedad por Enfermedad

**Historia clínica**

> Mujer de 34 años con dolor lumbar intenso durante 18 meses. Múltiples evaluaciones médicas sin hallazgos que lo expliquen. Refiere: 'el dolor me consume la vida: no puedo trabajar, no puedo cuidar a mis hijos; pienso en él todo el día'. No teme tener una enfermedad grave específica, siente que el dolor mismo la incapacita.

**Pregunta 1.** ¿Qué elemento distingue al trastorno de síntomas somáticos de la ansiedad por enfermedad (hipocondría)?

- ✅ El foco está en el malestar y deterioro causados por el síntoma físico en sí, no en el miedo a una enfermedad subyacente
- ❌ El miedo persistente a tener una enfermedad grave como cáncer — *Ese es el núcleo de la ansiedad por enfermedad; aquí la paciente niega ese miedo y su sufrimiento se centra en el dolor.*
- ❌ La falsificación intencional de los síntomas — *La falsificación intencional define trastorno facticio o simulación; el síntoma somático es genuino y no intencional.*
- ❌ Un beneficio externo evidente por estar enferma — *El beneficio externo definiría la simulación; no está presente.*

**Explicación mostrada al jugador:** En el DSM-5 la diferencia clave es el foco: en síntomas somáticos el síntoma (dolor) domina la experiencia y el deterioro; en ansiedad por enfermedad domina la preocupación por una enfermedad grave. Ambos pueden coexistir.

**Mensaje para llevarse:** Síntomas somáticos = 'el dolor me incapacita'. Ansiedad por enfermedad = '¿y si es cáncer?'. Pregunta por el foco del malestar.

⚑ respuesta correcta mucho más larga (120 vs 61 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_006_PROLONGED_GRIEF — Reacción ante Pérdidas: Trastorno de Duelo Prolongado

*Dificultad:* media · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno de Duelo Prolongado (DSM-5-TR)

**Historia clínica**

> Mujer de 45 años cuya hija falleció hace 16 meses. Refiere anhelo intenso por la fallecida casi a diario, dificultad marcada para aceptar la muerte ('no puede ser, va a regresar'), identidad profundamente centrada en la pérdida y evitación de todo lo que la recuerda. Preserva el interés por otras actividades y no tiene baja autoestima global ni ideación de unirse a la hija.

**Pregunta 1.** ¿Cuál es el diagnóstico más probable y qué criterio temporal lo sustenta?

- ✅ Trastorno de duelo prolongado; síntomas persistentes ≥12 meses después de la muerte en adultos
- ❌ Trastorno depresivo mayor; la anhedonia global y baja autoestima — *La paciente preserva interés y autoestima fuera del anhelo por la hija; el sufrimiento se ancla en la pérdida, no es generalizado.*
- ❌ Duelo normal; la ausencia de deterioro — *A los 16 meses con anhelo diario, negación de la muerte e identidad centrada en la pérdida, el cuadro excede lo esperable del duelo normal.*
- ❌ Trastorno de adaptación; el estresor identificable — *El trastorno de adaptación se usa cuando no se cumplen criterios de otra categoría; aquí se cumplen criterios específicos de duelo prolongado y la duración (>6 meses tras el estresor) lo excede.*

**Explicación mostrada al jugador:** El duelo prolongado (DSM-5-TR) requiere muerte de una persona cercana ≥12 meses atrás (≥6 en niños) más anhelo intenso o preocupación por el fallecido casi a diario, con ≥3 síntomas (dificultad para aceptar la muerte, identidad centrada en la pérdida, evitación, embotamiento, sensación de que la vida es vacía, etc.) causando deterioro. Se diferencia del TDM porque la anhedonia y baja autoestima son globales en éste, y del duelo normal por la persistencia y severidad.

**Mensaje para llevarse:** Duelo prolongado = anhelo centrado en el fallecido + dificultad para aceptar la muerte, ≥12 meses (adultos). No es TDM si el afecto se preserva fuera del duelo.

⚑ respuesta correcta mucho más larga (94 vs 64 car.)  
⚑ el título comparte con la respuesta: trastorno, duelo, prolongado

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_007_AGORAPHOBIA — Ansiedad y Fobias: Agorafobia

*Dificultad:* facil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Agorafobia: Miedo a la Inasistencia de Ayuda

**Historia clínica**

> Mujer de 29 años que evita el transporte público, las multitudes, los centros comerciales y quedarse sola fuera de casa. Refiere: 'me da terror que me dé algo en la calle y no haya nadie que me ayude o no pueda escapar'. Las evita o las soporta solo con un acompañante. No teme ser juzgada socialmente.

**Pregunta 1.** ¿Qué define el núcleo del miedo en la agorafobia?

- ✅ Miedo a situaciones de las que escapar sería difícil o donde no se recibiría ayuda si aparecen síntomas incapacitantes
- ❌ Miedo a la evaluación negativa y la humillación social — *Ese es el núcleo de la fobia social; la paciente niega temer al juicio de otros.*
- ❌ Miedo a una enfermedad grave específica — *Ese es el núcleo de la ansiedad por enfermedad; aquí el miedo es a quedar atrapada sin ayuda.*
- ❌ Miedo intenso a un objeto o animal concreto — *Eso define la fobia específica, que se limita a un estímulo particular, no a múltiples situaciones de escape.*

**Explicación mostrada al jugador:** La agorafobia se define por miedo/ansiedad a dos o más situaciones (transporte público, espacios abiertos/cerrados, multitudes, fuera de casa sola) por la dificultad de escape o falta de ayuda. No requiere historia de crisis de pánico (aunque frecuentemente coexiste).

**Mensaje para llevarse:** Agorafobia = miedo a 'no poder escapar ni recibir ayuda' en ≥2 situaciones. Fobia social = miedo al juicio. Fobia específica = un estímulo.

⚑ respuesta correcta mucho más larga (118 vs 54 car.)

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---

## NEW_008_SCHIZOAFFECTIVE — Psicosis y Criterios Clínicos: Trastorno Esquizoafectivo

*Dificultad:* dificil · *Nivel:* licenciatura · *Tipo:* razonamiento_clinico · *Título interno:* Trastorno Esquizoafectivo: Criterio Temporal Clave

**Historia clínica**

> Varón de 34 años. Durante 6 semanas presenta delirios persecutorios y alucinaciones auditivas CONCURRENTES con un episodio depresivo mayor completo (ánimo deprimido, anhedonia, culpa). Además, refiere 2 semanas previas de delirios y alucinaciones SIN ningún síntoma afectivo.

**Pregunta 1.** ¿Qué dato obliga al diagnóstico de trastorno esquizoafectivo en lugar de esquizofrenia o depresión con características psicóticas?

- ✅ Las 2 semanas de psicosis SÍNTOMAS afectivos (requisito DSM-5 para esquizoafectivo)
- ❌ La concurrencia de psicosis y episodio depresivo — *La concurrencia sola no define esquizoafectivo: también ocurre en depresión con características psicóticas; lo decisivo es la psicosis sin afecto ≥2 semanas.*
- ❌ La duración total del cuadro de 6 semanas — *La duración total no diferencia estos diagnósticos; el esquizofreniforme (1-6 meses) tampoco exige el período psicótico sin afecto.*
- ❌ El contenido persecutorio de los delirios — *El contenido temático no es criterio diferencial entre estos trastornos.*

**Explicación mostrada al jugador:** El DSM-5 exige para esquizoafectivo: (1) un período de enfermedad con episodio anímico mayor concurrente con criterios A de esquizofrenia, y (2) delirios o alucinaciones durante al menos 2 semanas SIN síntomas anímicos mayores. Si la psicosis nunca ocurre sin afecto, es trastornos del estado de ánimo con características psicóticas; si el afecto es episódico y breve, es esquizofrenia.

**Mensaje para llevarse:** Esquizoafectivo = psicosis + episodio anímico + al menos 2 semanas de psicosis SIN síntomas anímicos. Sin ese tramo, piensa en esquizofrenia o en trastorno del ánimo con psicosis.

⚑ respuesta correcta mucho más larga (83 vs 48 car.)  
⚑ el título comparte con la respuesta: psicosis, esquizoafectivo

- [ ] Respuesta clínicamente correcta  - [ ] Distractores plausibles  - [ ] Opciones sin pista de forma  - [ ] Título no regala
- Observaciones: 

---
