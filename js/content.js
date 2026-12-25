"use strict";
/* ============================================================================
   content.js — GENERADO por tools/editDoc.js a partir de EDITAR_JUEGO.md.
   No lo edites a mano: el próximo «npm run apply» lo sobrescribe.
   Para cambiar un número o una frase, edita EDITAR_JUEGO.md.
   ============================================================================ */

const GAME_CONFIG = {
  "maxLives": 3,
  "startCoins": 150,
  "baseTurnSeconds": 45,
  "minTurnSeconds": 15,
  "difficultyScale": 4.5,
  "advanceDelayMs": 3500,
  "modalDelayMs": 450,
  "baseReward": 25,
  "baseXP": 50,
  "hardReward": 50,
  "hardXP": 100,
  "speedBonusMax": 30,
  "fastThreshold": 0.6,
  "streakStep": 3,
  "maxMultiplier": 3,
  "signFine": 60,
  "casesPerRound": 5,
  "flashCount": 5,
  "flashSeconds": 6,
  "flashReward": 10,
  "costs": {
    "hint": 50,
    "life": 100,
    "time": 30
  },
  "lifeCostGrowth": 2,
  "timeBoostSeconds": 30,
  "rankXP": {
    "R2": 500,
    "R3": 2000,
    "JEFE": 5000,
    "LEYENDA": 12000
  }
};

const NARRATIVE = {
  "intro": "Estás de guardia. No eres observador: decides con información incompleta en un servicio saturado.",
  "rules": [
    "Decide con la información disponible: no siempre tendrás el panorama completo.",
    "Responde rápido: el reloj que te sobra se paga en monedas, y cada racha lo acorta.",
    "Firma la nota si estás seguro: cobras el doble, o pagas la multa.",
    "Cada {pase} pacientes el Dr. Celada pasa lista y te lanza una ronda relámpago."
  ],
  "consequence": "El error honesto pesa menos que una decisión mal razonada."
};

const BOSS_ROUNDS = [
  {
    "min": 1,
    "label": "PASE IMPECABLE",
    "mood": "streak",
    "tone": "perfect",
    "bonus": 200,
    "heal": true,
    "lines": [
      "Todo el bloque sin un error. Así se ve una guardia bien llevada.",
      "Ni un tropiezo en todo el bloque. El servicio lo nota.",
      "Impecable. Ni una decisión que reprocharte."
    ]
  },
  {
    "min": 0.8,
    "label": "BUEN BLOQUE",
    "mood": "ok",
    "tone": "good",
    "bonus": 110,
    "heal": false,
    "lines": [
      "Sólido. Un desliz no arruina un bloque bien resuelto.",
      "Vas bien. Sostén el criterio y no te enamores de la primera hipótesis.",
      "Buen ritmo. Sigue así y salimos vivos del turno."
    ]
  },
  {
    "min": 0.6,
    "label": "ACEPTABLE",
    "mood": "normal",
    "tone": "ok",
    "bonus": 55,
    "heal": false,
    "lines": [
      "Pasable. Te faltó rigor en un par de decisiones.",
      "Ni brillante ni desastroso. Afina el razonamiento.",
      "Aquí el margen es estrecho. Ajusta antes del siguiente bloque."
    ]
  },
  {
    "min": 0,
    "label": "REVISIÓN NECESARIA",
    "mood": "angry",
    "tone": "bad",
    "bonus": 0,
    "heal": false,
    "lines": [
      "Demasiados errores. Vuelve a leer los casos que fallaste.",
      "Esto no se sostiene. Baja la velocidad y piensa.",
      "El servicio no aguanta este margen de error. Corrígelo ya."
    ]
  }
];

const ROSTER = [
  {
    "name": "Aguilar",
    "title": "Dra.",
    "signature": "Ya lo interrogué; te resumo lo importante.",
    "sprite": "aguilar_atlas.png",
    "role": "interconsulta"
  },
  {
    "name": "Solis",
    "title": "Dra.",
    "signature": "Yo ya le hubiera dado algo, pero mejor dime tú.",
    "sprite": "solis_atlas.png",
    "role": "urgencias"
  },
  {
    "name": "Ríos",
    "title": "Dra.",
    "signature": "Con calma: los datos están completos, la decisión es tuya.",
    "sprite": "rios_atlas.png"
  },
  {
    "name": "Mendoza",
    "title": "Dr.",
    "signature": "No me gusta cómo se ve… ¿lo checas conmigo?",
    "sprite": "mendoza_atlas.png"
  },
  {
    "name": "Ferrer",
    "title": "Dra.",
    "signature": "Te lo pongo en una línea: hay que decidir ya.",
    "sprite": "ferrer_atlas.png"
  },
  {
    "name": "Castañeda",
    "title": "Dr.",
    "signature": "El interrogatorio no me cuadra del todo, júzgalo tú.",
    "sprite": "castaneda_atlas.png"
  },
  {
    "name": "Herrera",
    "title": "Dra.",
    "signature": "La familia está afuera preguntando. ¿Qué les digo?",
    "sprite": "herrera_atlas.png"
  },
  {
    "name": "Valdez",
    "title": "Dr.",
    "signature": "Tranquilidad… bueno, la que se pueda a esta hora.",
    "sprite": "valdez_atlas.png"
  }
];

const RESIDENT_LINES = {
  "presentNormal": [
    "No tengo tiempo para revisar todo, dime qué hacemos.",
    "Esto puede esperar… o no. Tú decides.",
    "Si lo mandamos a casa y se complica, va a rebotar.",
    "Te presento el caso; la sala está llena y hay prisa.",
    "Ya está el expediente. ¿Cuál es tu impresión?"
  ],
  "presentTachy": [
    "Viene muy agitado, apenas podemos contenerlo. ¿Qué hacemos?",
    "Está taquicárdico y no coopera. Necesito una indicación ya.",
    "Se altera más con cada minuto. Tú decides.",
    "Seguridad ya está enterada, pero esto es clínico. ¿Indicaciones?"
  ],
  "presentBrady": [
    "Casi no responde; lo trajeron los familiares.",
    "Lleva horas sin moverse ni comer. Esto no me gusta.",
    "Hipoactivo, apenas contesta. ¿Por dónde empezamos?"
  ],
  "presentHard": [
    "Este me lo quedé yo porque no es fácil. Piénsalo conmigo.",
    "Aquí el detalle importa. Léelo dos veces.",
    "Me llamaron a interconsulta. Quiero oír tu razonamiento.",
    "Si fuera evidente, no estaría yo aquí. ¿Qué ves?"
  ],
  "hint": [
    "Esa opción no se sostiene. Quítala de la lista.",
    "Vuelve al dato principal: esa no lo explica.",
    "Descarta esa. Con lo que queda, decides tú.",
    "Pedir ayuda también es buena medicina. Esa no es."
  ],
  "ok": [
    "¡Eso! Ya lo estamos indicando.",
    "De acuerdo, tiene sentido. Procedo.",
    "Bien visto. Aviso a enfermería.",
    "Anotado. El paciente va a agradecerlo."
  ],
  "okStreak": [
    "Otra más… hoy estás en modo intratable.",
    "Así da gusto pasar la guardia.",
    "El Dr. Celada tiene que estar viendo esto.",
    "A este ritmo, vaciamos la sala antes del cambio de turno."
  ],
  "okSigned": [
    "Firmaste y acertaste. Eso es tenerlas bien puestas.",
    "Con tu firma encima y salió limpio. Impresionante.",
    "Te comprometiste y el paciente lo agradece."
  ],
  "error": [
    "¿Seguro? El paciente no va bien…",
    "Uy… eso no salió como esperábamos.",
    "Se complicó. Hay que replantear.",
    "El adscrito va a preguntar por esto…"
  ],
  "errorSigned": [
    "Ay… y lo habías firmado. Eso va a doler.",
    "Firmaste esa nota. El adscrito la va a leer.",
    "Con tu nombre encima. Vamos a tener que rehacerlo."
  ],
  "timeout": [
    "Nos quedamos pensando demasiado…",
    "No decidimos a tiempo; ya intervino el adscrito.",
    "La demora también es una decisión, y esta costó."
  ],
  "decompensated": [
    "¡Se nos está yendo! Necesito una maniobra de rescate ya.",
    "Reaccionó mal a lo anterior y ahora está inestable. ¿Qué hacemos?",
    "Ya estoy aquí. Todavía se puede corregir: ¿qué indicamos?",
    "Está peor que hace un minuto. Rápido, ¿qué indicamos?"
  ],
  "rescued": [
    "Lo estabilizaste. Respiramos otra vez.",
    "Ya remonta. Buen rescate.",
    "Vuelve a estar estable. Estuvo cerca.",
    "Corregiste a tiempo. Eso también cuenta."
  ],
  "flashStart": [
    "¡Se llenó urgencias! Dime rápido quién pasa primero.",
    "Triaje conmigo: tú clasificas, yo muevo camillas.",
    "Cinco en la puerta y una cama. ¿Vamos?",
    "Sin pensarlo mucho: ¿quién no puede esperar?"
  ],
  "flashGood": [
    "Así sí. Te quiero en mi triaje.",
    "La sala respira. Buen ojo.",
    "Nadie se quedó esperando de más. ¡Bien!"
  ],
  "flashBad": [
    "Uf. Menos mal que esta fue de práctica.",
    "Se nos coló alguno. La próxima ronda los cachamos.",
    "Tranquilidad: el triaje se aprende haciéndolo."
  ],
  "record": [
    "¡Récord! Hoy la sala avanzó contigo.",
    "Nunca habías atendido a tantos. Se notó.",
    "Mejor guardia hasta ahora. Vete a dormir, te lo ganaste."
  ],
  "reviewMistakes": [
    "Estos se te fueron. Los vemos con calma.",
    "Elige uno y piénsalo antes de irte.",
    "Equivocarse aquí sale barato. Aprovéchalo."
  ],
  "reviewDone": [
    "Volviste por los que fallaste. Eso hace la diferencia.",
    "Los mismos pacientes, mejores decisiones.",
    "Al día. Los demás volverán cuando les toque."
  ]
};

const LIGHTNING = {
  "urgent": [
    {
      "text": "Toma clozapina y tiene fiebre de 38.7 °C",
      "why": "Hay que descartar agranulocitosis"
    },
    {
      "text": "Dejó el alcohol hace 2 días; ve insectos y no sabe dónde está",
      "why": "Delirium tremens"
    },
    {
      "text": "Inició haloperidol; está rígido, confuso y con 40 °C",
      "why": "Síndrome neuroléptico maligno"
    },
    {
      "text": "Toma litio; temblor grueso y marcha inestable",
      "why": "Toxicidad por litio"
    },
    {
      "text": "Piensa matarse hoy y tiene un arma en casa",
      "why": "Riesgo suicida inminente"
    },
    {
      "text": "Adulta mayor que amaneció confundida y somnolienta",
      "why": "Delirium: busca la causa médica"
    },
    {
      "text": "Lleva 3 días inmóvil, en silencio, sin comer ni beber",
      "why": "Catatonia con riesgo vital"
    },
    {
      "text": "Anorexia y 38 latidos por minuto",
      "why": "Bradicardia grave: requiere ingreso"
    },
    {
      "text": "Pupilas puntiformes y 6 respiraciones por minuto",
      "why": "Sobredosis de opioides"
    },
    {
      "text": "Hace 2 semanas dio a luz; una voz le ordena dañar al bebé",
      "why": "Psicosis posparto"
    },
    {
      "text": "Tomó paracetamol de más hace una hora y «se siente bien»",
      "why": "El daño hepático tarda en dar síntomas"
    },
    {
      "text": "Fluoxetina con tramadol: clonus, sudor y fiebre",
      "why": "Síndrome serotoninérgico"
    },
    {
      "text": "Dependencia al alcohol; camina mal y mueve mal los ojos",
      "why": "Wernicke: tiamina ya"
    },
    {
      "text": "Consumió cocaína y le duele el pecho",
      "why": "Posible isquemia cardiaca"
    },
    {
      "text": "Primera dosis de haloperidol; cuello torcido y ojos hacia arriba",
      "why": "Distonía aguda: se trata en el momento"
    },
    {
      "text": "Suspendió de golpe el alprazolam y convulsionó",
      "why": "Abstinencia de benzodiacepinas"
    },
    {
      "text": "Parece pánico, pero tiene bocio, fiebre y 140 latidos por minuto",
      "why": "Posible tormenta tiroidea"
    },
    {
      "text": "Adolescente que envió mensajes de despedida esta noche",
      "why": "Riesgo suicida: se evalúa hoy"
    },
    {
      "text": "Inició lamotrigina; tiene ampollas y úlceras en la boca",
      "why": "Posible síndrome de Stevens-Johnson"
    },
    {
      "text": "Tomó amitriptilina de más y el QRS está ancho",
      "why": "Cardiotoxicidad: bicarbonato"
    }
  ],
  "wait": [
    {
      "text": "Náusea leve en el tercer día de sertralina",
      "why": "Suele ceder en 1 o 2 semanas"
    },
    {
      "text": "Boca seca con su tricíclico de siempre, sin más molestias",
      "why": "Efecto anticolinérgico leve"
    },
    {
      "text": "Le aterra exponer en clase desde la secundaria",
      "why": "Ansiedad social: consulta programada"
    },
    {
      "text": "Insomnio de 4 meses, sin otros síntomas",
      "why": "Terapia para insomnio en consulta"
    },
    {
      "text": "Olvida dónde deja las llaves; trabaja sin problemas",
      "why": "Sin deterioro: valoración programada"
    },
    {
      "text": "Niño inquieto en casa; en la escuela va muy bien",
      "why": "Se estudia con calma"
    },
    {
      "text": "Un mes de duelo; llora, pero come, duerme y ve a sus amigos",
      "why": "Duelo esperable: acompañar"
    },
    {
      "text": "Algo de sueño por las noches al iniciar quetiapina",
      "why": "Efecto esperable; se vigila"
    },
    {
      "text": "Subió 4 kg en 3 meses con olanzapina",
      "why": "Importa, pero se ajusta en consulta"
    },
    {
      "text": "Niño con parpadeos y muecas leves desde hace 2 años",
      "why": "Tics: consulta programada"
    },
    {
      "text": "Miedo intenso a las arañas",
      "why": "Fobia específica: exposición gradual"
    },
    {
      "text": "Revisa la puerta 3 veces antes de dormir; le toma 2 minutos",
      "why": "Sin deterioro: se conversa en consulta"
    },
    {
      "text": "Litio en 0.7 mEq/L y sin molestias",
      "why": "Está en rango de mantenimiento"
    },
    {
      "text": "Menos deseo sexual con paroxetina; su ánimo está bien",
      "why": "Se ajusta en consulta"
    },
    {
      "text": "Un año preocupado por todo; duerme mal y sigue trabajando",
      "why": "Ansiedad generalizada: consulta pronta"
    },
    {
      "text": "Nervios la noche antes de un examen",
      "why": "Ansiedad normal"
    },
    {
      "text": "Adulto que quiere saber si tiene TDAH",
      "why": "Evaluación programada"
    },
    {
      "text": "Niño sano que camina dormido de vez en cuando",
      "why": "Sonambulismo: medidas de seguridad en casa"
    },
    {
      "text": "Irritable antes de cada menstruación; mantiene su rutina",
      "why": "Registro de síntomas y consulta"
    },
    {
      "text": "Lleva un año bien y quiere dejar su antidepresivo",
      "why": "Se planea una retirada gradual"
    }
  ]
};

const REFLECTIONS = [
  "En «{caso}», ¿qué dato te hizo decidir? ¿Y cuál dejaste pasar?",
  "Si el paciente de «{caso}» volviera mañana, ¿qué le preguntarías primero?",
  "¿Qué te faltó en «{caso}»: conocimiento, tiempo o detenerte a escuchar?",
  "¿A quién le habrías pedido ayuda en «{caso}»?",
  "¿En qué paciente de hoy acertaste sin estar seguro?",
  "¿Qué le dirías a la familia del último paciente que viste?"
];
