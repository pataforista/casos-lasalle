# Editar el juego

Este documento **es** la configuración del juego. Cambia un número o una frase, guarda, y el juego cambia.

**Cómo editarlo desde el móvil:** abre este archivo en github.com → ✏️ (lápiz) → cambia lo que quieras → *Commit changes*. En un minuto GitHub aplica el cambio solo y deja un commit «Aplicar EDITAR_JUEGO.md». Si algo está mal escrito, la acción de GitHub sale en rojo con la línea exacta y el juego no cambia.

**Reglas para no romper nada:**

- Cambia sólo lo que va **después de los dos puntos** (`- **Etiqueta:** valor`). No cambies las etiquetas en negrita.
- Las líneas con sangría (las que empiezan con espacios, en gris al verlo) son **notas de ayuda**: se regeneran solas, editarlas no cambia nada.
- Los decimales pueden ir con coma (`4,5`) o punto (`4.5`).
- Para añadir una frase, añade otra línea `- …` en su grupo. Para quitarla, borra la línea (cada grupo necesita al menos una).
- Escribe notas libres para el equipo al final, en **Notas de revisión**: es lo único que se conserva tal cual.

<!-- sección: ajustes -->
## 1. Ajustes de la guardia

- **Vidas al empezar:** 3
  - Entre 1 y 9.
- **Monedas de un jugador nuevo:** 150
  - Sólo afecta a quien juega por primera vez.
- **Segundos por pregunta:** 45
  - Reloj completo, sin racha. Los casos largos suman tiempo de lectura (hasta 30 s).
- **Segundos mínimos con racha larga:** 15
  - La racha nunca baja el reloj de aquí.
- **Cuánto aprieta la racha al reloj:** 4,5
  - 0 = la racha no acorta el reloj. 4,5 = actual.
- **Milisegundos antes del avance automático:** 3500
  - Mínimo tras un acierto; los textos largos esperan más. Tras un error el juego nunca avanza solo.
- **Pausa antes de mostrar la retroalimentación (ms):** 450
  - Deja ver qué opción era la correcta.
- **Monedas por acierto:** 25
  - Antes de bonos.
- **Experiencia por acierto:** 50
  - La experiencia sube el rango (R1 → LEYENDA).
- **Monedas por acierto en pregunta difícil:** 50
  - Sustituye a las monedas por acierto en los casos marcados «difícil» (los más específicos).
- **Experiencia por acierto en pregunta difícil:** 100
  - Sustituye a la experiencia por acierto en los casos «difícil».
- **Bono máximo por rapidez:** 30
  - Monedas extra si respondes con el reloj intacto.
- **Reloj restante para contar como reflejo:** 0,6
  - Entre 0 y 1. 0,6 = con el 60 % del reloj aún por gastar.
- **Aciertos seguidos para subir el multiplicador:** 3
  - Cada escalón suma ×0,5.
- **Multiplicador máximo:** 3
  - 3 = la racha triplica como mucho.
- **Multa por firmar una nota equivocada:** 60
  - Firmar dobla lo ganado si aciertas.
- **Pacientes por pase de visita:** 5
  - Cada cuántos pacientes evalúa el Dr. Celada.
- **Frases por ronda relámpago:** 5
  - Van después de cada pase de visita. 0 = sin ronda relámpago.
- **Segundos por frase relámpago:** 6
  - Fallar no quita vidas ni racha.
- **Monedas por acierto relámpago:** 10
- **Precio de la pista:** 50
  - Descarta una opción incorrecta.
- **Precio de una vida:** 100
- **Precio del tiempo extra:** 30
- **Segundos que compra el tiempo extra:** 30

<!-- sección: briefing -->
## 2. Briefing del menú (lo que dice el Dr. Celada)

- **Presentación:** Estás de guardia. No eres observador: decides con información incompleta en un servicio saturado.
- **Regla:** Decide con la información disponible: no siempre tendrás el panorama completo.
- **Regla:** Responde rápido: el reloj que te sobra se paga en monedas, y cada racha lo acorta.
- **Regla:** Firma la nota si estás seguro: cobras el doble, o pagas la multa.
- **Regla:** Cada {pase} pacientes el Dr. Celada pasa lista y te lanza una ronda relámpago.
- **Cierre:** El error honesto pesa menos que una decisión mal razonada.
  - `{pase}` se sustituye por el número de «Pacientes por pase de visita».

<!-- sección: residentes -->
## 3. Residentes

Cada bloque es un residente. Para añadir uno, copia un bloque entero: el sprite debe existir en `assets/sprites/`.

Dos residentes llevan **Papel** y son las voces centrales de la guardia. Cada papel debe tenerlo exactamente una persona:

  - urgencias: presenta a los pacientes agitados y dirige la ronda relámpago.
  - interconsulta: presenta los casos difíciles, da las pistas y entra al rescate cuando el paciente se descompensa.

### Dra. Aguilar
- **Frase propia:** Ya lo interrogué; te resumo lo importante.
- **Sprite:** aguilar_atlas.png
- **Papel:** interconsulta

### Dra. Solis
- **Frase propia:** Yo ya le hubiera dado algo, pero mejor dime tú.
- **Sprite:** solis_atlas.png
- **Papel:** urgencias

### Dra. Ríos
- **Frase propia:** Con calma: los datos están completos, la decisión es tuya.
- **Sprite:** rios_atlas.png

### Dr. Mendoza
- **Frase propia:** No me gusta cómo se ve… ¿lo checas conmigo?
- **Sprite:** mendoza_atlas.png

### Dra. Ferrer
- **Frase propia:** Te lo pongo en una línea: hay que decidir ya.
- **Sprite:** ferrer_atlas.png

### Dr. Castañeda
- **Frase propia:** El interrogatorio no me cuadra del todo, júzgalo tú.
- **Sprite:** castaneda_atlas.png

### Dra. Herrera
- **Frase propia:** La familia está afuera preguntando. ¿Qué les digo?
- **Sprite:** herrera_atlas.png

### Dr. Valdez
- **Frase propia:** Tranquilidad… bueno, la que se pueda a esta hora.
- **Sprite:** valdez_atlas.png

<!-- sección: frases -->
## 4. Frases de los residentes

El juego elige una al azar de cada grupo, sin repetir la última.

### Presenta un paciente estable <!-- presentNormal -->
- No tengo tiempo para revisar todo, dime qué hacemos.
- Esto puede esperar… o no. Tú decides.
- Si lo mandamos a casa y se complica, va a rebotar.
- Te presento el caso; la sala está llena y hay prisa.
- Ya está el expediente. ¿Cuál es tu impresión?

### Presenta un paciente agitado <!-- presentTachy -->
- Viene muy agitado, apenas podemos contenerlo. ¿Qué hacemos?
- Está taquicárdico y no coopera. Necesito una indicación ya.
- Se altera más con cada minuto. Tú decides.
- Seguridad ya está enterada, pero esto es clínico. ¿Indicaciones?

### Presenta un paciente hipoactivo <!-- presentBrady -->
- Casi no responde; lo trajeron los familiares.
- Lleva horas sin moverse ni comer. Esto no me gusta.
- Hipoactivo, apenas contesta. ¿Por dónde empezamos?

### Interconsulta: presenta un caso difícil <!-- presentHard -->
- Este me lo quedé yo porque no es fácil. Piénsalo conmigo.
- Aquí el detalle importa. Léelo dos veces.
- Me llamaron a interconsulta. Quiero oír tu razonamiento.
- Si fuera evidente, no estaría yo aquí. ¿Qué ves?

### Interconsulta: da una pista <!-- hint -->
- Esa opción no se sostiene. Quítala de la lista.
- Vuelve al dato principal: esa no lo explica.
- Descarta esa. Con lo que queda, decides tú.
- Pedir ayuda también es buena medicina. Esa no es.

### Tras un acierto <!-- ok -->
- ¡Eso! Ya lo estamos indicando.
- De acuerdo, tiene sentido. Procedo.
- Bien visto. Aviso a enfermería.
- Anotado. El paciente va a agradecerlo.

### Tras un acierto en racha (3 o más) <!-- okStreak -->
- Otra más… hoy estás en modo intratable.
- Así da gusto pasar la guardia.
- El Dr. Celada tiene que estar viendo esto.
- A este ritmo, vaciamos la sala antes del cambio de turno.

### Tras acertar con la nota firmada <!-- okSigned -->
- Firmaste y acertaste. Eso es tenerlas bien puestas.
- Con tu firma encima y salió limpio. Impresionante.
- Te comprometiste y el paciente lo agradece.

### Tras un error <!-- error -->
- ¿Seguro? El paciente no va bien…
- Uy… eso no salió como esperábamos.
- Se complicó. Hay que replantear.
- El adscrito va a preguntar por esto…

### Tras fallar con la nota firmada <!-- errorSigned -->
- Ay… y lo habías firmado. Eso va a doler.
- Firmaste esa nota. El adscrito la va a leer.
- Con tu nombre encima. Vamos a tener que rehacerlo.

### Cuando se agota el reloj <!-- timeout -->
- Nos quedamos pensando demasiado…
- No decidimos a tiempo; ya intervino el adscrito.
- La demora también es una decisión, y esta costó.

### Interconsulta: el paciente se descompensa <!-- decompensated -->
- ¡Se nos está yendo! Necesito una maniobra de rescate ya.
- Reaccionó mal a lo anterior y ahora está inestable. ¿Qué hacemos?
- Ya estoy aquí. Todavía se puede corregir: ¿qué indicamos?
- Está peor que hace un minuto. Rápido, ¿qué indicamos?

### Interconsulta: el paciente se estabiliza <!-- rescued -->
- Lo estabilizaste. Respiramos otra vez.
- Ya remonta. Buen rescate.
- Vuelve a estar estable. Estuvo cerca.
- Corregiste a tiempo. Eso también cuenta.

### Urgencias: abre la ronda relámpago <!-- flashStart -->
- ¡Se llenó urgencias! Dime rápido quién pasa primero.
- Triaje conmigo: tú clasificas, yo muevo camillas.
- Cinco en la puerta y una cama. ¿Vamos?
- Sin pensarlo mucho: ¿quién no puede esperar?

### Urgencias: tras una buena ronda <!-- flashGood -->
- Así sí. Te quiero en mi triaje.
- La sala respira. Buen ojo.
- Nadie se quedó esperando de más. ¡Bien!

### Urgencias: tras una ronda floja <!-- flashBad -->
- Uf. Menos mal que esta fue de práctica.
- Se nos coló alguno. La próxima ronda los cachamos.
- Tranquilidad: el triaje se aprende haciéndolo.

### Urgencias: celebra un récord de guardia <!-- record -->
- ¡Récord! Hoy la sala avanzó contigo.
- Nunca habías atendido a tantos. Se notó.
- Mejor guardia hasta ahora. Vete a dormir, te lo ganaste.

### Interconsulta: presenta los errores al cerrar la guardia <!-- reviewMistakes -->
- Estos se te fueron. Los vemos con calma.
- Elige uno y piénsalo antes de irte.
- Equivocarse aquí sale barato. Aprovéchalo.

### Interconsulta: al terminar el repaso <!-- reviewDone -->
- Volviste por los que fallaste. Eso hace la diferencia.
- Los mismos pacientes, mejores decisiones.
- Al día. Los demás volverán cuando les toque.

<!-- sección: pase -->
## 5. Pase de visita del Dr. Celada

Un nivel por bloque, del mejor al peor. **Desde** es el porcentaje mínimo de aciertos del bloque. Tiene que haber un nivel «Desde: 0 %».

### PASE IMPECABLE
- **Desde:** 100 %
- **Bono:** 200
- **Devuelve una vida:** sí
- **Cara:** euforia
- **Color:** perfecto
- **Frase:** Todo el bloque sin un error. Así se ve una guardia bien llevada.
- **Frase:** Ni un tropiezo en todo el bloque. El servicio lo nota.
- **Frase:** Impecable. Ni una decisión que reprocharte.

### BUEN BLOQUE
- **Desde:** 80 %
- **Bono:** 110
- **Devuelve una vida:** no
- **Cara:** aprueba
- **Color:** bueno
- **Frase:** Sólido. Un desliz no arruina un bloque bien resuelto.
- **Frase:** Vas bien. Sostén el criterio y no te enamores de la primera hipótesis.
- **Frase:** Buen ritmo. Sigue así y salimos vivos del turno.

### ACEPTABLE
- **Desde:** 60 %
- **Bono:** 55
- **Devuelve una vida:** no
- **Cara:** normal
- **Color:** regular
- **Frase:** Pasable. Te faltó rigor en un par de decisiones.
- **Frase:** Ni brillante ni desastroso. Afina el razonamiento.
- **Frase:** Aquí el margen es estrecho. Ajusta antes del siguiente bloque.

### REVISIÓN NECESARIA
- **Desde:** 0 %
- **Bono:** 0
- **Devuelve una vida:** no
- **Cara:** enojado
- **Color:** malo
- **Frase:** Demasiados errores. Vuelve a leer los casos que fallaste.
- **Frase:** Esto no se sostiene. Baja la velocidad y piensa.
- **Frase:** El servicio no aguanta este margen de error. Corrígelo ya.

  - Caras posibles: normal, habla, piensa, aprueba, euforia, preocupado, shock, agotado, sorprendido, enojado.
  - Colores posibles: perfecto, bueno, regular, malo.

<!-- sección: relampago -->
## 5.1 Ronda relámpago: ¿urgencia o puede esperar?

Una frase por línea: `- situación | por qué`. La situación se lee en 6 segundos, así que corta. El porqué sólo se ve al fallar.

### Es urgencia <!-- urgent -->
- Toma clozapina y tiene fiebre de 38.7 °C | Hay que descartar agranulocitosis
- Dejó el alcohol hace 2 días; ve insectos y no sabe dónde está | Delirium tremens
- Inició haloperidol; está rígido, confuso y con 40 °C | Síndrome neuroléptico maligno
- Toma litio; temblor grueso y marcha inestable | Toxicidad por litio
- Piensa matarse hoy y tiene un arma en casa | Riesgo suicida inminente
- Anciana que amaneció confundida y somnolienta | Delirium: busca la causa médica
- Lleva 3 días inmóvil, en silencio, sin comer ni beber | Catatonia con riesgo vital
- Anorexia y 38 latidos por minuto | Bradicardia grave: requiere ingreso
- Pupilas puntiformes y 6 respiraciones por minuto | Sobredosis de opioides
- Hace 2 semanas dio a luz; una voz le ordena dañar al bebé | Psicosis posparto
- Tomó paracetamol de más hace una hora y «se siente bien» | El daño hepático tarda en dar síntomas
- Fluoxetina con tramadol: clonus, sudor y fiebre | Síndrome serotoninérgico
- Dependencia al alcohol; camina mal y mueve mal los ojos | Wernicke: tiamina ya
- Consumió cocaína y le duele el pecho | Posible isquemia cardiaca
- Primera dosis de haloperidol; cuello torcido y ojos hacia arriba | Distonía aguda: se trata en el momento
- Suspendió de golpe el alprazolam y convulsionó | Abstinencia de benzodiacepinas
- Parece pánico, pero tiene bocio, fiebre y 140 latidos por minuto | Posible tormenta tiroidea
- Adolescente que envió mensajes de despedida esta noche | Riesgo suicida: se evalúa hoy
- Inició lamotrigina; tiene ampollas y úlceras en la boca | Posible síndrome de Stevens-Johnson
- Tomó amitriptilina de más y el QRS está ancho | Cardiotoxicidad: bicarbonato

### Puede esperar <!-- wait -->
- Náusea leve en el tercer día de sertralina | Suele ceder en 1 o 2 semanas
- Boca seca con su tricíclico de siempre, sin más molestias | Efecto anticolinérgico leve
- Le aterra exponer en clase desde la secundaria | Ansiedad social: consulta programada
- Insomnio de 4 meses, sin otros síntomas | Terapia para insomnio en consulta
- Olvida dónde deja las llaves; trabaja sin problemas | Sin deterioro: valoración programada
- Niño inquieto en casa; en la escuela va muy bien | Se estudia con calma
- Un mes de duelo; llora, pero come, duerme y ve a sus amigos | Duelo esperable: acompañar
- Algo de sueño por las noches al iniciar quetiapina | Efecto esperable; se vigila
- Subió 4 kg en 3 meses con olanzapina | Importa, pero se ajusta en consulta
- Niño con parpadeos y muecas leves desde hace 2 años | Tics: consulta programada
- Miedo intenso a las arañas | Fobia específica: exposición gradual
- Revisa la puerta 3 veces antes de dormir; le toma 2 minutos | Sin deterioro: se conversa en consulta
- Litio en 0.7 mEq/L y sin molestias | Está en rango de mantenimiento
- Menos deseo sexual con paroxetina; su ánimo está bien | Se ajusta en consulta
- Un año preocupado por todo; duerme mal y sigue trabajando | Ansiedad generalizada: consulta pronta
- Nervios la noche antes de un examen | Ansiedad normal
- Adulto que quiere saber si tiene TDAH | Evaluación programada
- Niño sano que camina dormido de vez en cuando | Sonambulismo: medidas de seguridad en casa
- Irritable antes de cada menstruación; mantiene su rutina | Registro de síntomas y consulta
- Lleva un año bien y quiere dejar su antidepresivo | Se planea una retirada gradual

<!-- sección: reflexion -->
## 5.2 Pregunta final del Dr. Celada

Sale una al azar al cerrar la guardia, sin puntos ni respuesta correcta. `{caso}` se sustituye por el título del último caso fallado.

- En «{caso}», ¿qué dato te hizo decidir? ¿Y cuál dejaste pasar?
- Si el paciente de «{caso}» volviera mañana, ¿qué le preguntarías primero?
- ¿Qué te faltó en «{caso}»: conocimiento, tiempo o detenerte a escuchar?
- ¿A quién le habrías pedido ayuda en «{caso}»?
- ¿En qué paciente de hoy acertaste sin estar seguro?
- ¿Qué le dirías a la familia del último paciente que viste?

<!-- sección: casos -->
## 6. Casos: título y dificultad

El título ya **no se ve mientras se decide**: el juego muestra sólo quién es el paciente, y el título aparece al final, en la lista «Para repasar». Puede nombrar el diagnóstico sin regalar nada. El ⚠️ sólo recuerda que comparte palabras con la respuesta.

Dificultades posibles: fácil, media, difícil.

**Resumen:** 103 casos · 42 con posible spoiler · 27 fácil · 61 media · 15 difícil

### REAL_GEN_SCH_001_A
- **Título:** Psicosis y Criterios Clínicos: Fenomenología y Criterios
- **Dificultad:** fácil
  - Respuesta 1: Delirios, alucinaciones y/o habla desorganizada

### REAL_GEN_SCH_002_A
- **Título:** Psicosis y Criterios Clínicos: Heterogeneidad Clínica
- **Dificultad:** media
  - Respuesta 1: Contenido delirante

### ⚠️ REAL_GEN_SUI_001_A
- **Título:** Suicidio: Fenomenología y Definiciones
- **Dificultad:** media
  - Respuesta 1: Ideación suicida
  - ⚠️ El título comparte con la respuesta: suicidio

### REAL_GEN_SUI_002_A
- **Título:** Suicidio: Factores de Riesgo
- **Dificultad:** media
  - Respuesta 1: Desesperanza persistente

### REAL_GEN_DEP_001_A
- **Título:** Adulto con dos semanas de tristeza: ¿qué criterio pesa más?
- **Dificultad:** fácil
  - Respuesta 1: Estado de ánimo deprimido o anhedonia

### REAL_GEN_ADHD_001_A
- **Título:** Trastorno del Neurodesarrollo: Fenotipo y Evolución
- **Dificultad:** fácil
  - Respuesta 1: Dificultad para sostener la atención en tareas o actividades

### REAL_GEN_ADHD_002_A
- **Título:** Trastorno del Neurodesarrollo: Diagnóstico y Circuitos
- **Dificultad:** media
  - Respuesta 1: Déficits en funciones ejecutivas y autorregulación

### REAL_GEN_DELIR_001_A
- **Título:** Delirium: Fenomenología Aguda
- **Dificultad:** media
  - Respuesta 1: Inicio agudo y fluctuación del nivel de conciencia

### REAL_GEN_DELIR_002_A
- **Título:** Delirium: Fisiopatología y Manejo
- **Dificultad:** media
  - Respuesta 1: Identificar y tratar la causa médica subyacente

### REAL_GEN_BIP_001_A
- **Título:** Trastorno del Afecto: Definiciones
- **Dificultad:** media
  - Respuesta 1: Ánimo elevado o irritable con aumento de energía

### REAL_GEN_BIP_002_A
- **Título:** Trastorno del Afecto: Neurobiología y Manejo
- **Dificultad:** media
  - Respuesta 1: Litio (estabilizador del ánimo)

### REAL_GEN_ASD_001_A
- **Título:** Autismo: Dominios Nucleares
- **Dificultad:** fácil
  - Respuesta 1: Dificultades persistentes en la reciprocidad socioemocional

### REAL_GEN_ASD_002_A
- **Título:** Autismo: Neurobiología y Clínica
- **Dificultad:** media
  - Respuesta 1: Hiper o hiporreactividad a estímulos sensoriales

### REAL_GEN_PTSD_001_A
- **Título:** TEPT: Clusters Sintomáticos
- **Dificultad:** media
  - Respuesta 1: Recuerdos intrusivos, pesadillas o flashbacks

### ⚠️ REAL_GEN_PTSD_002_A
- **Título:** TEPT: Neurobiología y Emoción
- **Dificultad:** media
  - Respuesta 1: Disregulación emocional
  - ⚠️ El título comparte con la respuesta: emocion

### REAL_GEN_SLEEP_001_A
- **Título:** Parasomnias: Fenomenología
- **Dificultad:** media
  - Respuesta 1: Conductas automáticas o complejas durante el sueño

### ⚠️ REAL_GEN_SEX_001_A
- **Título:** Disfunciones Sexuales: Definición
- **Dificultad:** media
  - Respuesta 1: Dificultades en la respuesta sexual o el placer
  - ⚠️ El título comparte con la respuesta: sexuales

### REAL_GEN_HIST_001_A
- **Título:** Historia de la Psiquiatría: Evolución Conceptual
- **Dificultad:** fácil
  - Respuesta 1: Modelo biomédico y psicosocial basado en evidencia

### EDU_01_HIST
- **Título:** Evaluación: Signos de Psicosis Activa
- **Dificultad:** media
  - Respuesta 1: Creencia firme de ser vigilado, con autorreferencia
  - Respuesta 2: Biometría hemática, TSH/T4 y tamiz toxicológico

### EDU_03_AFECTO
- **Título:** Depresión con insomnio terminal y pérdida de peso
- **Dificultad:** media
  - Respuesta 1: Con rasgos melancólicos
  - Respuesta 2: Hipersomnia y aumento de apetito/peso

### EDU_04_ANSIEDAD
- **Título:** Ansiedad: Diagnóstico Diferencial Orgánico
- **Dificultad:** media
  - Respuesta 1: Tirotoxicosis / Tormenta Tiroidea
  - Respuesta 2: Perfil tiroideo (TSH, T4 libre)

### EDU_05_TEPT
- **Título:** TEPT: Diagnóstico Sindromático
- **Dificultad:** media
  - Respuesta 1: Flashbacks (reexperimentación del trauma)
  - Respuesta 2: Trastorno de Estrés Postraumático (TEPT)

### ⚠️ EDU_06_NEURO
- **Título:** Adulto con literalidad y rutinas rígidas desde la infancia
- **Dificultad:** media
  - Respuesta 1: Trastorno del Espectro Autista (Nivel 1)
  - Respuesta 2: Historia de déficits sociales y rigidez desde la infancia temprana
  - ⚠️ El título comparte con la respuesta: infancia

### EDU_07_TDAH
- **Título:** Trastorno del Neurodesarrollo: Fenotipo Adulto
- **Dificultad:** media
  - Respuesta 1: Inquietud subjetiva interna
  - Respuesta 2: Ausencia de episodios de euforia y curso crónico estable

### EDU_08_IMPULSOS
- **Título:** Estallidos de ira breves con remordimiento posterior
- **Dificultad:** media
  - Respuesta 1: Trastorno Explosivo Intermitente
  - Respuesta 2: Plan de seguridad: identificar disparadores y retirar acceso a armas

### ⚠️ EDU_09_TOC
- **Título:** Ansiedad y Conductas Repetitivas: Función de la Compulsión
- **Dificultad:** media
  - Respuesta 1: Neutralizar la ansiedad provocada por la obsesión (refuerzo negativo)
  - Respuesta 2: Cuatro horas diarias de rituales, lesiones en la piel y deterioro laboral severo
  - ⚠️ El título comparte con la respuesta: ansiedad

### EDU_10_SUBST
- **Título:** Agitación con fiebre a las 48 h de suspender alcohol
- **Dificultad:** media
  - Respuesta 1: Delirium Tremens (abstinencia)
  - Respuesta 2: Benzodiacepinas a dosis respuesta

### EDU_11_PSIC
- **Título:** Psicosis: Fenomenología y Criterios
- **Dificultad:** fácil
  - Respuesta 1: Delirios de referencia y alucinaciones
  - Respuesta 2: Espectro de la esquizofrenia y otros trastornos psicóticos

### EDU_12_ORG
- **Título:** Anciano con agitación súbita y fiebre
- **Dificultad:** media
  - Respuesta 1: Buscar y tratar foco infeccioso (prob. urinario)
  - Respuesta 2: Inicio agudo (horas) y fluctuación de la atención

### EDU_16_URGENCIAS
- **Título:** Urgencias: Toxicidad por Psicofármacos
- **Dificultad:** media
  - Respuesta 1: Síndrome Serotoninérgico
  - Respuesta 2: Clonus e hiperreflexia

### ⚠️ EDU_17_SEXUAL
- **Título:** Sexualidad: Efectos Adversos de Antidepresivos
- **Dificultad:** media
  - Respuesta 1: Efecto adverso serotoninérgico
  - Respuesta 2: La ausencia de anhedonia y tristeza (eutimia)
  - ⚠️ El título comparte con la respuesta: efectos, adversos

### EDU_18_TCA
- **Título:** TCA: Criterios de Ingreso en Anorexia
- **Dificultad:** difícil
  - Respuesta 1: Bradicardia severa (<45 lpm) e inestabilidad hemodinámica
  - Respuesta 2: Síndrome de Realimentación (hipofosfatemia, falla cardíaca)

### EDU_19_PERS
- **Título:** Personalidad: Trastorno Límite (TLP)
- **Dificultad:** media
  - Respuesta 1: Desregulación emocional e impulsividad con relaciones inestables y miedo al abandono
  - Respuesta 2: Evaluar riesgo suicida y crear Plan de Seguridad

### EDU_20_TALLER
- **Título:** Alteraciones Psicomotoras: Diagnóstico y Manejo
- **Dificultad:** difícil
  - Respuesta 1: Prueba de desafío con Lorazepam (Benzodiacepina)
  - Respuesta 2: Precipitación de Síndrome Neuroléptico Maligno

### ⚠️ EDU_21_ANSIEDAD_GAD
- **Título:** Ansiedad y Preocupación (Trastorno de Ansiedad): Diferencial
- **Dificultad:** media
  - Respuesta 1: Trastorno de Ansiedad Generalizada (TAG)
  - Respuesta 2: Preocupación persistente difícil de controlar
  - ⚠️ El título comparte con la respuesta: ansiedad, preocupacion

### CLIN_001_PANICO
- **Título:** Urgencias de Ansiedad: Crisis vs. Ansiedad y Preocupación
- **Dificultad:** fácil
  - Respuesta 1: Inicio súbito y alcanza máxima intensidad en minutos

### CLIN_002_FOBIA_SOCIAL
- **Título:** Miedo a exponer en clase y ser evaluado
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de ansiedad social (fobia social) de tipo actuación

### CLIN_003_ANOREXIA
- **Título:** Anorexia Nerviosa: Criterios Diagnósticos
- **Dificultad:** fácil
  - Respuesta 1: Distorsión de la imagen corporal

### CLIN_004_BULIMIA
- **Título:** Bulimia Nerviosa: Ciclo Atracón-Compensación
- **Dificultad:** fácil
  - Respuesta 1: Peso no significativamente bajo

### ⚠️ CLIN_005_TDM_ESPECIFICADOR
- **Título:** Trastorno del Estado de Ánimo: Especificador Atípico
- **Dificultad:** media
  - Respuesta 1: Con características atípicas
  - ⚠️ El título comparte con la respuesta: atipico

### ⚠️ CLIN_006_TRASTORNO_ADAPTACION
- **Título:** Trastorno de Adaptación: Estrés Psicosocial
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de adaptación con estado de ánimo depresivo
  - ⚠️ El título comparte con la respuesta: adaptacion

### CLIN_007_TOC_INSIGHT
- **Título:** Niveles de reconocimiento de irracionalidad en TOC
- **Dificultad:** media
  - Respuesta 1: Insight bueno o regular

### CLIN_008_HIPOCONDRIA
- **Título:** Miedo persistente a tener cáncer pese a pruebas negativas
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de ansiedad por enfermedad (hipocondría)

### ⚠️ CLIN_009_CONVERSION
- **Título:** Trastorno de Conversión (Síntomas Neurológicos Funcionales)
- **Dificultad:** difícil
  - Respuesta 1: Trastorno de conversión (síntoma neurológico funcional)
  - ⚠️ El título comparte con la respuesta: conversion, sintomas, neurologicos, funcionales

### ⚠️ CLIN_010_TRASTORNO_FACTICIO
- **Título:** Trastorno Facticio (Síndrome de Münchausen)
- **Dificultad:** media
  - Respuesta 1: Trastorno facticio (Síndrome de Münchausen)
  - ⚠️ El título comparte con la respuesta: facticio, sindrome, munchausen

### CLIN_011_ABSTINENCIA_ALCOHOL
- **Título:** Síndrome de Abstinencia Alcohólica
- **Dificultad:** media
  - Respuesta 1: Benzodiacepinas (ej. lorazepam o diazepam) con dosis ajustadas según síntomas

### CLIN_012_DUELO_COMPLICADO
- **Título:** Reacción ante Pérdidas Afectivas vs. Trastorno del Estado de Ánimo
- **Dificultad:** difícil
  - Respuesta 1: Trastorno depresivo mayor

### ⚠️ CLIN_013_INSOMNIO
- **Título:** Trastorno de Alteraciones del Ciclo Vigilia-Sueño: Criterios
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de insomnio (dificultad para iniciar el sueño)
  - ⚠️ El título comparte con la respuesta: sueno

### ⚠️ CLIN_014_NARCOLEPSIA
- **Título:** Narcolepsia: Tetrada Clásica
- **Dificultad:** media
  - Respuesta 1: Narcolepsia tipo 1 (con cataplejía)
  - ⚠️ El título comparte con la respuesta: narcolepsia

### CLIN_015_TRASTORNO_PERSONALIDAD_LIMITE_CRITERIOS
- **Título:** Trastorno de la Personalidad: Criterios DSM-5
- **Dificultad:** media
  - Respuesta 1: Al menos 4: inestabilidad afectiva, vacío, autolesiones, miedo al abandono

### ⚠️ CLIN_016_TRASTORNO_PERSONALIDAD_ANTISOCIAL
- **Título:** Trastorno Antisocial de la Personalidad (TASP)
- **Dificultad:** media
  - Respuesta 1: Trastorno antisocial de la personalidad
  - ⚠️ El título comparte con la respuesta: antisocial, personalidad

### ⚠️ CLIN_017_EFECTOS_ADVERSOS_ISRS
- **Título:** Efectos Adversos de ISRS: Náuseas, Cefalea y Disfunción Sexual
- **Dificultad:** fácil
  - Respuesta 1: Mantener la dosis, explicar que las molestias suelen ceder y vigilar la función sexual
  - ⚠️ El título comparte con la respuesta: sexual

### CLIN_018_ANTIPSICOTICOS_METABOLICOS
- **Título:** Antipsicóticos Atípicos: Síndrome Metabólico
- **Dificultad:** media
  - Respuesta 1: Peso, perímetro abdominal, glucemia en ayunas, lípidos y presión arterial

### ⚠️ CLIN_019_LITIO_MONITOREO
- **Título:** Litio: Niveles Terapéuticos y Tóxicos
- **Dificultad:** media
  - Respuesta 1: Aumento del nivel de litio por interacción con AINE (ibuprofeno)
  - ⚠️ El título comparte con la respuesta: litio

### CLIN_020_BENZODIACEPINAS_DEPENDENCIA
- **Título:** Benzodiacepinas: Tolerancia y Dependencia
- **Dificultad:** fácil
  - Respuesta 1: Reducción gradual de la dosis (desescalada) durante semanas o meses

### HOSP_001_DELIRIUM_UCI
- **Título:** Delirium en Paciente Crítico: Manejo de Agitación
- **Dificultad:** media
  - Respuesta 1: Identificar y tratar la causa subyacente (ej. infección, hipoxia, fármacos)

### ⚠️ HOSP_002_DEMENCIA_VASCULAR
- **Título:** Demencia Vascular: Inicio Escalonado
- **Dificultad:** media
  - Respuesta 1: Demencia vascular
  - ⚠️ El título comparte con la respuesta: demencia, vascular

### ⚠️ HOSP_003_DEPRESION_POSTPARTO
- **Título:** Depresión Postparto: 'Maternity Blues' vs. Depresión
- **Dificultad:** fácil
  - Respuesta 1: Trastorno depresivo mayor con inicio en el periparto
  - ⚠️ El título comparte con la respuesta: depresion

### ⚠️ HOSP_004_MANIA_CRITERIOS
- **Título:** Episodio Maníaco: Criterios DSM-5
- **Dificultad:** media
  - Respuesta 1: Episodio maníaco (bipolar I)
  - ⚠️ El título comparte con la respuesta: episodio, maniaco

### HOSP_005_ESQUIZOFRENIA_PROGNOSTICO
- **Título:** Psicosis y Criterios Clínicos: Factores de Buen Pronóstico
- **Dificultad:** media
  - Respuesta 1: Mujer de 35 años con inicio brusco tras despido laboral y delirios de persecución

### HOSP_006_TRASTORNO_CORTA_DURACION
- **Título:** Espectro de la Esquizofrenia: Criterios Temporales
- **Dificultad:** media
  - Respuesta 1: Trastorno psicótico breve

### HOSP_007_INDICACIONES_TEC
- **Título:** Terapia Electroconvulsiva (TEC): Indicaciones
- **Dificultad:** media
  - Respuesta 1: Depresión mayor severa con rechazo absoluto a la ingesta de líquidos y sólidos

### HOSP_008_SINDROME_NEUROLEPTICO_MALIGNO
- **Título:** SNM: Clínica y Manejo
- **Dificultad:** media
  - Respuesta 1: Elevación masiva de Creatina Fosfoquinasa (CPK)

### HOSP_009_WERNICKE
- **Título:** Encefalopatía de Urgencia Neuro-Nutricional
- **Dificultad:** media
  - Respuesta 1: Administrar Tiamina IM o IV

### HOSP_010_INTOXICACION_LITIO
- **Título:** Intoxicación Aguda por Litio: Manejo
- **Dificultad:** difícil
  - Respuesta 1: Hemodiálisis urgente por toxicidad neurológica

### HOSP_011_PARADIGMA_REDUCCION_DAÑOS
- **Título:** Reducción de Daños en Consumo de Sustancias
- **Dificultad:** fácil
  - Respuesta 1: Proporcionar naloxona a usuarios de heroína para revertir sobredosis

### HOSP_012_CRISIS_AGITACION_AGUDO
- **Título:** Protocolo de Agitación Aguda
- **Dificultad:** media
  - Respuesta 1: Haloperidol 5 mg + Midazolam 5 mg IM

### ⚠️ HOSP_013_TCA_BULIMIA_SIGNOS
- **Título:** Signos Físicos en Bulimia Nerviosa
- **Dificultad:** fácil
  - Respuesta 1: Bulimia nerviosa con conductas purgativas (vómito)
  - ⚠️ El título comparte con la respuesta: bulimia, nerviosa

### HOSP_014_COMPLICACION_ANTIPSICOTICOS
- **Título:** Antipsicóticos: Distonía Aguda
- **Dificultad:** fácil
  - Respuesta 1: Biperideno o Difenhidramina IM

### ⚠️ HOSP_015_DELIRIUM_TREMENS_CLINICA
- **Título:** Delirium Tremens: Características
- **Dificultad:** media
  - Respuesta 1: Desorientación y alteración de la conciencia (delirium)
  - ⚠️ El título comparte con la respuesta: delirium

### HOSP_016_SINDROME_SEROTONINERGICO_GRAVE
- **Título:** Toxicidad por Psicofármacos Severo
- **Dificultad:** media
  - Respuesta 1: Síndrome Serotoninérgico

### HOSP_017_REACCION_COCAINA
- **Título:** Intoxicación por Cocaína: Manejo Inicial
- **Dificultad:** difícil
  - Respuesta 1: Propranolol (Beta-bloqueador)

### ⚠️ HOSP_018_DEMENCIA_FRONTOTEMPORAL
- **Título:** Demencia Frontotemporal: Variante Conductual
- **Dificultad:** media
  - Respuesta 1: Demencia frontotemporal
  - ⚠️ El título comparte con la respuesta: demencia, frontotemporal

### HOSP_019_TDAH_NIÑOS_CRITERIOS
- **Título:** TDAH: Criterios de Escolaridad
- **Dificultad:** fácil
  - Respuesta 1: No, porque los síntomas no se presentan en dos o más ambientes

### ⚠️ HOSP_020_PSICOSIS_BREVE
- **Título:** Trastorno Psicótico Breve post-estrés
- **Dificultad:** fácil
  - Respuesta 1: Trastorno psicótico breve con estresor notable
  - ⚠️ El título comparte con la respuesta: psicotico, breve, estres

### ⚠️ REAL_GEN_GAD_001_A
- **Título:** Preocupación crónica y difusa por todo
- **Dificultad:** fácil
  - Respuesta 1: Preocupación excesiva y difícil de controlar sobre múltiples eventos
  - ⚠️ El título comparte con la respuesta: preocupacion

### REAL_GEN_PANIC_001_A
- **Título:** Crisis súbitas de miedo con pico en minutos
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de pánico recurrente

### ⚠️ REAL_GEN_SAD_001_A
- **Título:** Trastorno de Ansiedad Social: Miedo a la Evaluación
- **Dificultad:** fácil
  - Respuesta 1: Trastorno de Ansiedad Social (Fobia Social)
  - ⚠️ El título comparte con la respuesta: ansiedad, social

### ⚠️ REAL_GEN_OCD_001_A
- **Título:** Ansiedad y Conductas Repetitivas: Obsesiones y Compulsiones
- **Dificultad:** media
  - Respuesta 1: Trastorno Obsesivo-Compulsivo (TOC)
  - ⚠️ El título comparte con la respuesta: obsesiones, compulsiones

### REAL_GEN_PTSD_003_A
- **Título:** TEPT: Clasificación y Síntomas Nucleares
- **Dificultad:** media
  - Respuesta 1: Trastorno de Estrés Postraumático (TEPT); las pesadillas pertenecen al cluster de Intrusión.

### ⚠️ REAL_GEN_BIP_003_A
- **Título:** Trastorno del Afecto: Episodio Hipomaníaco vs. Maníaco
- **Dificultad:** media
  - Respuesta 1: Trastorno Bipolar II (episodio hipomaníaco)
  - ⚠️ El título comparte con la respuesta: episodio, hipomaniaco

### ⚠️ REAL_GEN_SUD_001_A
- **Título:** Trastorno por Consumo de Sustancias: Criterios
- **Dificultad:** media
  - Respuesta 1: Al menos 4: control deficiente (intentos fallidos y consumo mayor al deseado), deterioro social (incumplimiento de obligaciones y problemas familiares).
  - ⚠️ El título comparte con la respuesta: consumo

### REAL_GEN_NCD_001_A
- **Título:** Trastorno Neurocognitivo Mayor: Demencia
- **Dificultad:** media
  - Respuesta 1: El deterioro cognitivo interfiere con la independencia en las actividades cotidianas.

### ⚠️ REAL_GEN_ASD_003_A
- **Título:** TEA: Comunicación Social y Conductas Restrictivas
- **Dificultad:** media
  - Respuesta 1: Déficits sociales y conductas repetitivas
  - ⚠️ El título comparte con la respuesta: social, conductas

### REAL_GEN_ADHD_003_A
- **Título:** Trastorno del Neurodesarrollo: Subtipos y Persistencia en Adultos
- **Dificultad:** fácil
  - Respuesta 1: Presentación predominantemente inatenta.

### ⚠️ REAL_GEN_TCA_001_A
- **Título:** Trastorno por Atracón: Sin Conductas Compensatorias
- **Dificultad:** media
  - Respuesta 1: Trastorno por Atracón (Binge-Eating Disorder)
  - ⚠️ El título comparte con la respuesta: atracon

### ⚠️ HOSP_021_TDPM
- **Título:** Salud Reproductiva: Síndrome Premenstrual vs. Trastorno Disfórico Premenstrual
- **Dificultad:** difícil
  - Respuesta 1: Síndrome Premenstrual (SPM)
  - ⚠️ El título comparte con la respuesta: sindrome, premenstrual

### ⚠️ NEW_001_BDD
- **Título:** Espectro Obsesivo-Compulsivo: Trastorno Dismórfico Corporal
- **Dificultad:** media
  - Respuesta 1: Trastorno dismórfico corporal con introspección buena o aceptable
  - ⚠️ El título comparte con la respuesta: dismorfico, corporal

### ⚠️ NEW_002_LEWY
- **Título:** Demencia con Cuerpos de Lewy: Tríada Clásica
- **Dificultad:** difícil
  - Respuesta 1: Demencia con cuerpos de Lewy; la hipersensibilidad a antipsicóticos
  - ⚠️ El título comparte con la respuesta: demencia, cuerpos

### NEW_003_TOURETTE
- **Título:** Neurodesarrollo: Trastorno de Tourette
- **Dificultad:** fácil
  - Respuesta 1: Tics motores y vocales por >1 año

### NEW_004_OPIOID_OVERDOSE
- **Título:** Urgencias por Consumo de Sustancias: Sobredosis por Opioides
- **Dificultad:** media
  - Respuesta 1: Naloxona IV/IM con vigilancia por vida media corta

### ⚠️ NEW_005_SOMATIC_SYMPTOM
- **Título:** Somatización: Trastorno de Síntomas Somáticos
- **Dificultad:** media
  - Respuesta 1: El foco está en el malestar y deterioro causados por el síntoma físico en sí, no en el miedo a una enfermedad subyacente
  - ⚠️ El título comparte con la respuesta: sintomas

### ⚠️ NEW_006_PROLONGED_GRIEF
- **Título:** Reacción ante Pérdidas: Trastorno de Duelo Prolongado
- **Dificultad:** difícil
  - Respuesta 1: Trastorno de duelo prolongado; síntomas persistentes ≥12 meses después de la muerte en adultos
  - ⚠️ El título comparte con la respuesta: duelo, prolongado

### NEW_007_AGORAPHOBIA
- **Título:** Ansiedad y Fobias: Agorafobia
- **Dificultad:** fácil
  - Respuesta 1: Miedo a situaciones sin escape o sin ayuda si aparecen síntomas incapacitantes

### ⚠️ NEW_008_SCHIZOAFFECTIVE
- **Título:** Psicosis y Criterios Clínicos: Trastorno Esquizoafectivo
- **Dificultad:** difícil
  - Respuesta 1: Las 2 semanas de psicosis SIN síntomas afectivos (requisito DSM-5 para esquizoafectivo)
  - ⚠️ El título comparte con la respuesta: psicosis, esquizoafectivo

### ⚠️ NEW_009_BIPOLAR_DEPRESSION
- **Título:** Depresión Bipolar Enmascarada
- **Dificultad:** difícil
  - Respuesta 1: Trastorno bipolar tipo II; quetiapina
  - ⚠️ El título comparte con la respuesta: bipolar

### ⚠️ NEW_010_AKATHISIA
- **Título:** Acatisia vs. Agitación
- **Dificultad:** difícil
  - Respuesta 1: Acatisia por antipsicótico; reducir la dosis o cambiar el fármaco y considerar propranolol
  - ⚠️ El título comparte con la respuesta: acatisia

### NEW_011_TCA_OVERDOSE
- **Título:** Intoxicación por Antidepresivos Tricíclicos
- **Dificultad:** difícil
  - Respuesta 1: Bicarbonato de sodio IV

### ⚠️ NEW_012_CLOZAPINE_AGRANULOCYTOSIS
- **Título:** Clozapina: Fiebre y Odinofagia
- **Dificultad:** difícil
  - Respuesta 1: Interrumpir la clozapina y pedir biometría hemática urgente con cuenta absoluta de neutrófilos
  - ⚠️ El título comparte con la respuesta: clozapina

### NEW_013_PSEUDODEMENTIA
- **Título:** Deterioro Cognitivo Asociado a Depresión
- **Dificultad:** media
  - Respuesta 1: Inicio subagudo, conciencia marcada de los fallos y respuestas de «no sé» que mejoran con pistas

### ⚠️ NEW_014_STEROID_PSYCHOSIS
- **Título:** Psicosis Inducida por Corticosteroides
- **Dificultad:** difícil
  - Respuesta 1: Psicosis por corticosteroides; bajar la prednisona gradualmente con reumatología y valorar antipsicótico
  - ⚠️ El título comparte con la respuesta: psicosis, corticosteroides

### ⚠️ NEW_015_OPIOID_WITHDRAWAL
- **Título:** Abstinencia de Opioides vs. Alcohol y Benzodiacepinas
- **Dificultad:** media
  - Respuesta 1: Abstinencia de opioides; muy molesta, pero rara vez letal por sí sola
  - ⚠️ El título comparte con la respuesta: abstinencia, opioides

### ⚠️ NEW_016_SUICIDE_HOSPITALIZATION
- **Título:** Riesgo Suicida: Criterio de Hospitalización
- **Dificultad:** media
  - Respuesta 1: Indicar hospitalización psiquiátrica involuntaria por riesgo suicida grave e inminente
  - ⚠️ El título comparte con la respuesta: riesgo, suicida, hospitalizacion

<!-- sección: notas -->
## Notas de revisión

_Escribe aquí comentarios para el equipo. Esta sección se conserva tal cual._
