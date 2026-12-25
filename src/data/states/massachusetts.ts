import type { StateExamSpec } from '../../types/permit';

const MA_MANUAL_URL = 'https://www.mass.gov/lists/drivers-manuals';
const MA_PORTAL_URL = 'https://www.mass.gov/how-to/apply-for-a-passenger-class-d-learners-permit';
const VERIFIED = '2026-12-25';

export const MASSACHUSETTS_SPEC: StateExamSpec = {
  slug: 'massachusetts',
  stateCode: 'MA',
  stateName: { en: 'Massachusetts', es: 'Massachusetts' },
  agencyName: {
    en: 'Massachusetts Registry of Motor Vehicles',
    es: 'Registro de Vehículos Motorizados de Massachusetts (RMV)',
  },
  agencyAcronym: 'MassDOT RMV',
  officialPortalUrl: MA_PORTAL_URL,
  officialHandbookUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Massachusetts Driver\'s Manual (mass.gov)',
    es: 'Manual del Conductor de Massachusetts (mass.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 25,
  passingScorePercent: 72,
  passingScoreLabel: {
    en: '18/25 (72%)',
    es: '18/25 (72%)',
  },
  minCorrectCount: 18,
  maxMissesAllowed: 7,
  examPresets: [
    {
      id: 'ma-official',
      label: { en: 'Official 25 (18/25 · 72%)', es: 'Oficial 25 (18/25 · 72%)' },
      totalQuestions: 25,
      minCorrect: 18,
      signsCount: 8,
    },
  ],
  languagesNote: {
    en: 'MassDOT RMV publishes the Massachusetts Driver\'s Manual in English and Spanish and offers the 25-question Class D learner\'s permit exam (25-minute time limit) in multiple languages.',
    es: 'MassDOT RMV publica el Manual del Conductor de Massachusetts en inglés y español y aplica el examen de permiso Clase D de 25 preguntas (límite de 25 minutos) en varios idiomas.',
  },
  summary: {
    en: 'Complete 25-question Massachusetts Class D learner\'s permit test bank grounded in mass.gov RMV rules: 72% pass mark (18/25 in 25 minutes), 10-ft fire hydrant rule, thickly settled speed limits, Melanie\'s Law OUI penalties, and JOL teen restrictions.',
    es: 'Banco completo de 25 preguntas para el permiso de aprendiz Clase D de Massachusetts basado en reglas del RMV (mass.gov): 72% para aprobar (18/25 en 25 minutos), regla de 10 pies en hidrantes, límites en zonas pobladas, Ley de Melanie por OUI y reglas juveniles JOL.',
  },
  examFacts: [
    {
      label: { en: 'Official format', es: 'Formato oficial' },
      value: { en: '25 questions (25-minute limit)', es: '25 preguntas (límite de 25 min)' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '72% (18/25, max 7 misses)', es: '72% (18/25, máx. 7 fallos)' },
    },
    {
      label: { en: 'Fire hydrant rule', es: 'Distancia a hidrantes' },
      value: { en: '10 feet minimum', es: 'Mínimo 10 pies' },
    },
    {
      label: { en: 'Permit minimum age', es: 'Edad mínima permiso' },
      value: { en: '16 years old (JOL: 6 mo hold)', es: '16 años (JOL: 6 meses)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Parking distances', es: 'Distancias para estacionar' },
      rule: {
        en: '10 ft from a fire hydrant (shorter than 15 ft in most states) · 20 ft from an intersection · 12 inches max from the curb.',
        es: '10 pies de un hidrante (menor a los 15 pies de otros estados) · 20 pies de una intersección · máx. 12 pulgadas de la acera.',
      },
      section: 'RMV Manual · Parking Rules',
    },
    {
      topic: { en: 'Default speed limits', es: 'Límites de velocidad' },
      rule: {
        en: '20 mph school zone · 30 mph thickly settled or business district (25 mph where municipalities opt in) · 40 mph outside thickly settled · 50 mph divided highway outside.',
        es: '20 mph zona escolar · 30 mph zona densamente poblada o comercial (25 mph en municipios adheridos) · 40 mph fuera de zona poblada · 50 mph autopista dividida exterior.',
      },
      section: 'RMV Manual · Speed Limits',
    },
    {
      topic: { en: 'OUI & Melanie\'s Law', es: 'OUI y Ley de Melanie' },
      rule: {
        en: 'Adult OUI limit is 0.08% BAC; under-21 zero tolerance is 0.02% BAC. Refusing a chemical test triggers immediate RMV license suspension under Implied Consent.',
        es: 'Límite OUI adulto: 0.08% BAC; menores de 21: 0.02% BAC. Negarse a la prueba química causa suspensión inmediata bajo Consentimiento Implícito.',
      },
      section: 'RMV Manual · Alcohol & OUI',
    },
    {
      topic: { en: 'JOL & learner\'s permit', es: 'Permiso y licencia juvenil JOL' },
      rule: {
        en: 'Learner\'s permit starts at age 16. Teens under 18 must hold the permit for at least 6 months with a clean record and complete 40 hours of supervised driving (30 with parent-taught course).',
        es: 'Permiso desde los 16 años. Menores de 18 deben mantenerlo 6 meses sin infracciones y completar 40 horas supervisadas.',
      },
      section: 'RMV Manual · Junior Operator Law',
    },
  ],
  guideParagraphs: {
    en: [
      'The Massachusetts Class D learner\'s permit exam consists of 25 multiple-choice questions with a 25-minute time limit. You must answer at least 18 questions correctly (72%) to pass.',
      'Pay close attention to Massachusetts-specific numbers: parking is banned within 10 feet of a fire hydrant (not 15 feet), thickly settled districts default to 30 mph (or 25 mph in opted-in cities and towns), and drivers must stop in both directions for a stopped school bus with flashing red lights unless separated by a physical divided median.',
    ],
    es: [
      'El examen para el permiso de aprendiz Clase D de Massachusetts tiene 25 preguntas de opción múltiple con un límite de 25 minutos. Debes responder al menos 18 correctamente (72%) para aprobar.',
      'Presta mucha atención a las cifras propias de Massachusetts: está prohibido estacionarse a menos de 10 pies de un hidrante (no 15), las zonas densamente pobladas tienen límite de 30 mph (o 25 mph donde el municipio lo adoptó), y ambos sentidos deben detenerse ante un autobús escolar con luces rojas salvo que exista una mediana física divisoria.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions can I miss on the Massachusetts RMV permit test?',
        es: '¿Cuántas preguntas puedo fallar en el examen de permiso del RMV de Massachusetts?',
      },
      a: {
        en: 'You can miss up to 7 questions out of 25. You need at least 18 correct answers (72%) within 25 minutes to pass.',
        es: 'Puedes fallar hasta 7 preguntas de 25. Necesitas al menos 18 respuestas correctas (72%) en 25 minutos para aprobar.',
      },
    },
    {
      q: {
        en: 'How far from a fire hydrant must you park in Massachusetts?',
        es: '¿A qué distancia de un hidrante debes estacionarte en Massachusetts?',
      },
      a: {
        en: 'At least 10 feet from a fire hydrant. Massachusetts uses 10 feet rather than the 15-foot rule common in many other states.',
        es: 'Al menos a 10 pies de un hidrante. Massachusetts aplica 10 pies en lugar de los 15 pies comunes en otros estados.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added 25-question bilingual Massachusetts Class D permit bank verified against the MassDOT RMV Driver\'s Manual.',
        es: 'Agregado banco bilingüe de 25 preguntas de Massachusetts verificado con el Manual del Conductor de MassDOT RMV.',
      },
    },
  ],
  questions: [
    {
      id: 'ma-01',
      state: 'massachusetts',
      category: 'parking',
      prompt: {
        en: 'Under Massachusetts law, you must NOT park within how many feet of a fire hydrant?',
        es: 'Según la ley de Massachusetts, ¿a menos de cuántos pies de un hidrante está PROHIBIDO estacionarse?',
      },
      options: {
        en: ['10 feet', '15 feet', '20 feet', '5 feet'],
        es: ['10 pies', '15 pies', '20 pies', '5 pies'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Massachusetts prohibits parking within 10 feet of a fire hydrant, which is shorter than the 15-foot rule used in many other states.',
        es: 'Massachusetts prohíbe estacionarse a menos de 10 pies de un hidrante, una distancia menor a los 15 pies de otros estados.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Parking Regulations', es: 'Manual RMV · Normas de estacionamiento' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-02',
      state: 'massachusetts',
      category: 'parking',
      prompt: {
        en: 'In Massachusetts, how close to an intersection is parking prohibited?',
        es: 'En Massachusetts, ¿a menos de cuántos pies de una intersección está prohibido estacionarse?',
      },
      options: {
        en: ['10 feet', '20 feet', '35 feet', '50 feet'],
        es: ['10 pies', '20 pies', '35 pies', '50 pies'],
      },
      correctIndex: 1,
      explanation: {
        en: 'You may not park within 20 feet of an intersection in Massachusetts, ensuring clear sightlines for turning and crossing traffic.',
        es: 'No puedes estacionarte a menos de 20 pies de una intersección en Massachusetts para mantener visibilidad clara en los cruces.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Parking Regulations', es: 'Manual RMV · Normas de estacionamiento' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-03',
      state: 'massachusetts',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the Massachusetts speed limit in a school zone when children are present or lights are flashing?',
        es: 'Salvo señal contraria, ¿cuál es el límite de velocidad en una zona escolar de Massachusetts cuando hay niños o luces intermitentes?',
      },
      options: {
        en: ['15 mph', '25 mph', '20 mph', '30 mph'],
        es: ['15 mph', '25 mph', '20 mph', '30 mph'],
      },
      correctIndex: 2,
      explanation: {
        en: 'The default Massachusetts school zone speed limit is 20 mph.',
        es: 'El límite de velocidad predeterminado en zonas escolares de Massachusetts es de 20 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Speed Limits', es: 'Manual RMV · Límites de velocidad' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-04',
      state: 'massachusetts',
      category: 'speed-limits',
      prompt: {
        en: 'What is the statutory speed limit in a thickly settled or business district in Massachusetts (unless a city or town has opted into 25 mph)?',
        es: '¿Cuál es el límite de velocidad legal en una zona densamente poblada o comercial de Massachusetts (salvo que el municipio haya adoptado 25 mph)?',
      },
      options: {
        en: ['20 mph', '35 mph', '40 mph', '30 mph'],
        es: ['20 mph', '35 mph', '40 mph', '30 mph'],
      },
      correctIndex: 3,
      explanation: {
        en: 'In Massachusetts, thickly settled or business districts default to 30 mph, though municipalities may opt into a 25 mph citywide limit.',
        es: 'En Massachusetts las zonas densamente pobladas o comerciales tienen un límite general de 30 mph, aunque los municipios pueden adoptar 25 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Speed Limits', es: 'Manual RMV · Límites de velocidad' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-05',
      state: 'massachusetts',
      category: 'speed-limits',
      prompt: {
        en: 'Outside a thickly settled or business district, what are the default speed limits on an undivided highway and a divided highway in Massachusetts?',
        es: 'Fuera de una zona densamente poblada o comercial, ¿cuáles son los límites predeterminados en una carretera sin dividir y en una carretera dividida en Massachusetts?',
      },
      options: {
        en: ['40 mph undivided; 50 mph divided', '35 mph undivided; 45 mph divided', '45 mph undivided; 55 mph divided', '50 mph undivided; 65 mph divided'],
        es: ['40 mph sin dividir; 50 mph dividida', '35 mph sin dividir; 45 mph dividida', '45 mph sin dividir; 55 mph dividida', '50 mph sin dividir; 65 mph dividida'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Unless posted otherwise, Massachusetts sets 40 mph outside a thickly settled district on undivided roads and 50 mph on divided highways.',
        es: 'Salvo señal distinta, Massachusetts fija 40 mph fuera de zonas pobladas en vías sin dividir y 50 mph en carreteras divididas.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Speed Limits', es: 'Manual RMV · Límites de velocidad' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-06',
      state: 'massachusetts',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Massachusetts OUI law, what Blood Alcohol Concentration (BAC) makes an adult driver (21 or older) legally impaired?',
        es: 'Bajo la ley OUI de Massachusetts, ¿qué concentración de alcohol en sangre (BAC) hace que un conductor adulto (21 años o más) esté legalmente incapacitado?',
      },
      options: {
        en: ['0.05% or higher', '0.08% or higher', '0.10% or higher', '0.02% or higher'],
        es: ['0.05% o más', '0.08% o más', '0.10% o más', '0.02% o más'],
      },
      correctIndex: 1,
      explanation: {
        en: 'For drivers 21 and older in Massachusetts, a BAC of 0.08% or higher is legally OUI (Operating Under the Influence).',
        es: 'Para conductores de 21 años o más en Massachusetts, un BAC de 0.08% o más constituye OUI (conducir bajo la influencia).',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Alcohol & OUI', es: 'Manual RMV · Alcohol y OUI' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-07',
      state: 'massachusetts',
      category: 'alcohol-dui',
      prompt: {
        en: 'What is the BAC limit for drivers under age 21 in Massachusetts under Zero Tolerance and Melanie\'s Law?',
        es: '¿Cuál es el límite de BAC para conductores menores de 21 años en Massachusetts bajo Tolerancia Cero y la Ley de Melanie?',
      },
      options: {
        en: ['0.08%', '0.05%', '0.02%', '0.04%'],
        es: ['0.08%', '0.05%', '0.02%', '0.04%'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Drivers under 21 face immediate license suspension and Youth Alcohol Program requirements at a BAC of 0.02% or higher.',
        es: 'Los menores de 21 años enfrentan suspensión inmediata y programa juvenil de alcohol con un BAC de 0.02% o superior.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Melanie\'s Law & Under 21', es: 'Manual RMV · Ley de Melanie y menores de 21' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-08',
      state: 'massachusetts',
      category: 'safety-sharing',
      prompt: {
        en: 'When a school bus stops with flashing red lights and an extended stop arm on a Massachusetts road, when is oncoming traffic NOT required to stop?',
        es: 'Cuando un autobús escolar se detiene con luces rojas y brazo de alto en Massachusetts, ¿cuándo NO está obligado a detenerse el tráfico en sentido contrario?',
      },
      options: {
        en: ['Whenever the road has four or more lanes', 'Whenever the speed limit is above 45 mph', 'Only on state highways', 'Only when traveling on the opposite side of a physically divided highway with a median or barrier'],
        es: ['Siempre que la vía tenga cuatro o más carriles', 'Cuando el límite supere 45 mph', 'Solo en carreteras estatales', 'Solo cuando circula al otro lado de una carretera dividida físicamente por mediana o barrera'],
      },
      correctIndex: 3,
      explanation: {
        en: 'In Massachusetts, traffic in both directions must stop for a school bus with flashing red lights unless separated by a physical divided median or barrier.',
        es: 'En Massachusetts ambos sentidos deben detenerse ante un autobús escolar con luces rojas salvo que exista una mediana física o barrera divisoria.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · School Buses', es: 'Manual RMV · Autobuses escolares' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-09',
      state: 'massachusetts',
      category: 'teen-rules',
      prompt: {
        en: 'What is the minimum age to apply for a Massachusetts Class D learner\'s permit, and how long must a Junior Operator hold it before taking the road test?',
        es: '¿Cuál es la edad mínima para solicitar un permiso de aprendiz Clase D en Massachusetts y cuánto tiempo debe mantenerlo un operador juvenil antes del examen práctico?',
      },
      options: {
        en: ['Age 16; hold for at least 6 months with a clean record', 'Age 15; hold for 12 months', 'Age 15 and 6 months; hold for 9 months', 'Age 16 and 6 months; hold for 3 months'],
        es: ['16 años; mantenerlo al menos 6 meses con historial limpio', '15 años; mantenerlo 12 meses', '15 años y 6 meses; mantenerlo 9 meses', '16 años y 6 meses; mantenerlo 3 meses'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Massachusetts requires applicants to be at least 16 for a learner\'s permit, and Junior Operators under 18 must hold it for at least 6 months without surchargeable incidents.',
        es: 'Massachusetts exige al menos 16 años para el permiso de aprendiz, y los menores de 18 deben mantenerlo al menos 6 meses sin infracciones.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Junior Operator Law', es: 'Manual RMV · Ley de Operador Juvenil' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-10',
      state: 'massachusetts',
      category: 'teen-rules',
      prompt: {
        en: 'How many hours of supervised behind-the-wheel driving must a Massachusetts Junior Operator complete with a licensed parent or guardian before the road test?',
        es: '¿Cuántas horas de manejo supervisado debe completar un operador juvenil de Massachusetts con un padre o tutor con licencia antes del examen práctico?',
      },
      options: {
        en: ['20 hours', '40 hours (or 30 hours if completing a parent-taught driver skills program)', '60 hours', '15 hours'],
        es: ['20 horas', '40 horas (o 30 horas si completa un programa de habilidades para padres)', '60 horas', '15 horas'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Massachusetts requires 40 hours of supervised driving practice (reduced to 30 hours if the parent completes the RMV-approved parent skills course).',
        es: 'Massachusetts exige 40 horas de práctica supervisada (30 horas si el padre completa el programa de capacitación aprobado por el RMV).',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Junior Operator Law', es: 'Manual RMV · Ley de Operador Juvenil' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-11',
      state: 'massachusetts',
      category: 'teen-rules',
      prompt: {
        en: 'During the first 6 months of a Massachusetts Junior Operator License (JOL), what passenger restriction applies?',
        es: 'Durante los primeros 6 meses de una Licencia de Operador Juvenil (JOL) de Massachusetts, ¿qué restricción de pasajeros aplica?',
      },
      options: {
        en: ['Up to 2 friends under 18 are allowed', 'Only passengers over 16 are allowed', 'No passengers under 18 (except immediate family) unless accompanied by a licensed adult 21+ with 1+ year experience', 'No passenger restrictions apply during daytime'],
        es: ['Se permiten hasta 2 amigos menores de 18', 'Solo pasajeros mayores de 16', 'Ningún pasajero menor de 18 (salvo familia inmediata) sin un adulto de 21+ con licencia de 1+ año', 'No hay restricciones durante el día'],
      },
      correctIndex: 2,
      explanation: {
        en: 'For the first 6 months of a JOL, you cannot carry passengers under 18 (other than immediate family) unless a licensed driver 21+ with at least 1 year of experience sits beside you.',
        es: 'Durante los primeros 6 meses de la JOL no puedes llevar pasajeros menores de 18 (salvo familia inmediata) sin un adulto de 21+ con al menos 1 año de licencia al frente.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · JOL Passenger Restriction', es: 'Manual RMV · Restricción de pasajeros JOL' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-12',
      state: 'massachusetts',
      category: 'right-of-way',
      prompt: {
        en: 'When entering a rotary (roundabout) in Massachusetts, who has the right-of-way?',
        es: 'Al entrar a una rotonda (rotary) en Massachusetts, ¿quién tiene el derecho de paso?',
      },
      options: {
        en: ['Vehicles entering from the right', 'The largest vehicle', 'Vehicles entering at higher speed', 'Vehicles already circulating inside the rotary'],
        es: ['Los vehículos que entran por la derecha', 'El vehículo más grande', 'Los vehículos que entran más rápido', 'Los vehículos que ya circulan dentro de la rotonda'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Drivers entering a Massachusetts rotary must yield to traffic already inside the circle and travel counterclockwise around the center island.',
        es: 'Quienes entran a una rotonda en Massachusetts deben ceder el paso al tráfico que ya circula dentro y avanzar en sentido antihorario.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Rotaries & Roundabouts', es: 'Manual RMV · Rotondas' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-13',
      state: 'massachusetts',
      category: 'lights-weather',
      prompt: {
        en: 'Under Massachusetts law, when are you required to turn on your headlights during daytime?',
        es: 'Según la ley de Massachusetts, ¿cuándo estás obligado a encender las luces delanteras durante el día?',
      },
      options: {
        en: ['Whenever windshield wipers are in use or visibility is less than 500 feet', 'Only inside highway tunnels', 'Only when it is snowing heavily', 'Only between 5:00 PM and 7:00 AM'],
        es: ['Siempre que uses los limpiaparabrisas o la visibilidad sea menor a 500 pies', 'Solo dentro de túneles', 'Solo cuando nieva intensamente', 'Solo entre las 5:00 p. m. y las 7:00 a. m.'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Massachusetts requires headlights from 30 minutes after sunset to 30 minutes before sunrise, whenever wipers are on, or when visibility is under 500 feet.',
        es: 'Massachusetts exige luces desde 30 minutos después del atardecer hasta 30 minutos antes del amanecer, cuando uses limpiaparabrisas o con visibilidad menor a 500 pies.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Headlight Law', es: 'Manual RMV · Uso de luces delanteras' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-14',
      state: 'massachusetts',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Massachusetts\' Vulnerable Road User Law, how much safe passing clearance must drivers give bicyclists and pedestrians?',
        es: 'Bajo la Ley de Usuarios Vulnerables de Massachusetts, ¿cuánta distancia lateral mínima deben dar los conductores al rebasar ciclistas y peatones?',
      },
      options: {
        en: ['At least 2 feet', 'At least 4 feet', 'At least 1 foot', 'At least 10 feet'],
        es: ['Al menos 2 pies', 'Al menos 4 pies', 'Al menos 1 pie', 'Al menos 10 pies'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Massachusetts requires drivers to leave at least 4 feet of passing distance when overtaking vulnerable road users such as cyclists and pedestrians.',
        es: 'Massachusetts exige dejar al menos 4 pies de distancia lateral al rebasar a usuarios vulnerables como ciclistas y peatones.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Sharing the Road', es: 'Manual RMV · Compartir la vía' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-15',
      state: 'massachusetts',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Massachusetts\' Hands-Free Law, how may an adult driver (18+) legally use a cell phone while driving?',
        es: 'Bajo la Ley de Manos Libres de Massachusetts, ¿cómo puede un conductor adulto (18+) usar legalmente un celular mientras conduce?',
      },
      options: {
        en: ['Hold the phone only while stopped at a red light', 'Text briefly when driving under 25 mph', 'Use hands-free mode only (single tap or swipe to activate, with the device mounted)', 'Hold the phone on speakerphone'],
        es: ['Sostener el teléfono solo en semáforo rojo', 'Enviar mensajes breves a menos de 25 mph', 'Solo en modo manos libres (un solo toque o deslizamiento, con el dispositivo montado)', 'Sostener el teléfono en altavoz'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Drivers 18+ may only use electronic devices in hands-free mode (one tap or swipe on a mounted device). Drivers under 18 cannot use mobile devices at all, even hands-free.',
        es: 'Los mayores de 18 solo pueden usar dispositivos en modo manos libres (un toque en soporte fijo). Los menores de 18 tienen prohibido todo uso, incluso manos libres.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Hands-Free Law', es: 'Manual RMV · Ley de Manos Libres' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-16',
      state: 'massachusetts',
      category: 'right-of-way',
      prompt: {
        en: 'In Massachusetts, when approaching a stationary emergency or maintenance vehicle with flashing lights on the roadside, what does the Move Over Law require?',
        es: 'En Massachusetts, al acercarte a un vehículo de emergencia o mantenimiento detenido con luces intermitentes al costado, ¿qué exige la Ley Move Over?',
      },
      options: {
        en: ['Maintain speed and honk', 'Stop completely in your travel lane', 'Flash your high beams to warn other drivers', 'Move into an adjacent lane away from the vehicle if safe, and reduce speed'],
        es: ['Mantener velocidad y tocar el claxon', 'Detenerte por completo en tu carril', 'Encender luces altas para avisar a otros', 'Cambiarte a un carril alejado si es seguro y reducir la velocidad'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Massachusetts\' Move Over Law requires you to slow down and move over a lane away from stopped emergency, highway maintenance, or recovery vehicles when safe.',
        es: 'La Ley Move Over de Massachusetts exige reducir la velocidad y cambiar de carril alejándote de vehículos de emergencia o mantenimiento detenidos cuando sea seguro.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Move Over Law', es: 'Manual RMV · Ley Move Over' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-17',
      state: 'massachusetts',
      category: 'right-of-way',
      prompt: {
        en: 'In Massachusetts, when is a right turn on a steady red traffic signal permitted?',
        es: 'En Massachusetts, ¿cuándo se permite girar a la derecha con luz roja fija?',
      },
      options: {
        en: ['After coming to a full stop and yielding to pedestrians and oncoming traffic, unless a "No Turn on Red" sign is posted', 'Without stopping if the lane looks clear', 'Never; right turns on red are banned statewide', 'Only between 10:00 PM and 6:00 AM'],
        es: ['Después de detenerte por completo y ceder el paso a peatones y tráfico, salvo señal de "No Turn on Red"', 'Sin detenerte si el carril parece libre', 'Nunca; está prohibido en todo el estado', 'Solo entre las 10:00 p. m. y las 6:00 a. m.'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Right turn on red is allowed in Massachusetts only after a complete stop and yielding to all pedestrians and cross traffic, provided no sign prohibits it.',
        es: 'El giro a la derecha en rojo está permitido en Massachusetts solo tras alto total y cediendo el paso a peatones y tráfico, si no hay señal que lo prohíba.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Traffic Signals', es: 'Manual RMV · Semáforos' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 8 ROAD SIGNS QUESTIONS ---
    {
      id: 'ma-18',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'stop',
      prompt: {
        en: 'What action is required at an octagonal red STOP sign in Massachusetts?',
        es: '¿Qué acción exige una señal roja octagonal de ALTO (STOP) en Massachusetts?',
      },
      options: {
        en: ['Slow down and roll through if clear', 'Come to a complete stop behind the stop line or crosswalk and yield before proceeding', 'Yield only to vehicles on your left', 'Stop only when pedestrians are present'],
        es: ['Reducir velocidad y seguir si está libre', 'Hacer alto total detrás de la línea o cruce peatonal y ceder el paso antes de avanzar', 'Ceder solo a vehículos de la izquierda', 'Detenerse solo si hay peatones'],
      },
      correctIndex: 1,
      explanation: {
        en: 'An octagonal red STOP sign always requires a complete stop before the stop line or crosswalk and yielding to cross traffic and pedestrians.',
        es: 'La señal octagonal roja de ALTO exige siempre detención completa antes de la línea o cruce peatonal y ceder el paso.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Regulatory Signs', es: 'Manual RMV · Señales reglamentarias' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-19',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'yield',
      prompt: {
        en: 'What does a downward-pointing red and white triangular YIELD sign mean?',
        es: '¿Qué significa la señal triangular roja y blanca apuntando hacia abajo de CEDA EL PASO (YIELD)?',
      },
      options: {
        en: ['Merge immediately without slowing', 'You have priority over cross traffic', 'Slow down, give right-of-way to traffic and pedestrians, and stop if necessary', 'No left turns permitted'],
        es: ['Incorporarse de inmediato sin frenar', 'Tienes prioridad sobre el tráfico cruzado', 'Reducir velocidad, ceder el paso a vehículos y peatones, y detenerte si es necesario', 'Prohibido girar a la izquierda'],
      },
      correctIndex: 2,
      explanation: {
        en: 'A YIELD sign requires you to slow down and let pedestrians and cross or merging traffic pass before entering the intersection or lane.',
        es: 'La señal de CEDA EL PASO indica reducir velocidad y dejar pasar peatones y tráfico antes de incorporarte o cruzar.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Regulatory Signs', es: 'Manual RMV · Señales reglamentarias' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-20',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'school-zone',
      prompt: {
        en: 'What does a five-sided (pentagon) fluorescent yellow-green sign indicate?',
        es: '¿Qué indica una señal pentagonal (de cinco lados) de color amarillo-verde fluorescente?',
      },
      options: {
        en: ['Railroad crossing ahead', 'Road construction zone', 'Divided highway ends', 'School zone or school crossing ahead'],
        es: ['Cruce ferroviario adelante', 'Zona de obra vial', 'Fin de carretera dividida', 'Zona escolar o cruce escolar adelante'],
      },
      correctIndex: 3,
      explanation: {
        en: 'The pentagon shape is reserved exclusively for school zones and school crossings; slow to 20 mph when active and watch for children.',
        es: 'La forma pentagonal es exclusiva de zonas y cruces escolares; reduce a 20 mph cuando esté activa y vigila a los niños.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Warning & School Signs', es: 'Manual RMV · Señales escolares' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-21',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'no-passing-zone',
      prompt: {
        en: 'Where is a yellow pennant-shaped "NO PASSING ZONE" sign placed, and what does it mean?',
        es: '¿Dónde se coloca la señal amarilla en forma de banderín "NO PASSING ZONE" y qué significa?',
      },
      options: {
        en: ['On the left side of the road; marks the start of a zone where passing is prohibited', 'On the right side; allows passing slow trucks', 'At highway exits only', 'Above traffic signals to ban right turns'],
        es: ['En el lado izquierdo de la vía; marca el inicio de una zona donde está prohibido rebasar', 'En el lado derecho; permite rebasar camiones lentos', 'Solo en salidas de autopista', 'Sobre semáforos para prohibir giros a la derecha'],
      },
      correctIndex: 0,
      explanation: {
        en: 'The yellow pennant sign is mounted on the left side of two-lane roads to warn drivers of the beginning of a no-passing zone.',
        es: 'El banderín amarillo se coloca del lado izquierdo en vías de dos carriles para avisar el inicio de una zona de no rebasar.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Warning Signs', es: 'Manual RMV · Señales de advertencia' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-22',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'roundabout-ahead',
      prompt: {
        en: 'What does a yellow diamond sign showing three arrows forming a circle warn you about?',
        es: '¿Qué advierte una señal amarilla en forma de rombo con tres flechas formando un círculo?',
      },
      options: {
        en: ['U-turn required ahead', 'Roundabout or rotary intersection ahead; slow down and prepare to yield', 'Slippery pavement ahead', 'Two-way traffic begins'],
        es: ['Giro en U obligatorio adelante', 'Rotonda adelante; reduce velocidad y prepárate para ceder el paso', 'Pavimento resbaladizo adelante', 'Inicia tráfico en doble sentido'],
      },
      correctIndex: 1,
      explanation: {
        en: 'This warning sign alerts drivers to an approaching roundabout or rotary; slow down and yield to circulating traffic.',
        es: 'Esta señal advierte la proximidad de una rotonda; reduce velocidad y cede el paso a los vehículos que ya circulan dentro.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Warning Signs', es: 'Manual RMV · Señales de advertencia' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-23',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'do-not-enter',
      prompt: {
        en: 'What does a square white sign with a red circle and a horizontal white bar reading "DO NOT ENTER" mean?',
        es: '¿Qué significa la señal cuadrada blanca con un círculo rojo y una barra blanca horizontal que dice "DO NOT ENTER"?',
      },
      options: {
        en: ['Stop and check for trains', 'One-way street ahead in your direction', 'You are facing oncoming traffic; do not enter that roadway or ramp', 'Authorized buses only during rush hour'],
        es: ['Detenerte y revisar si viene tren', 'Calle de un sentido a tu favor', 'Estás frente a tráfico en sentido contrario; no entres a esa vía o rampa', 'Solo autobuses en hora pico'],
      },
      correctIndex: 2,
      explanation: {
        en: 'A DO NOT ENTER sign marks the exit of a one-way street or freeway ramp where traffic flows toward you. Never proceed past it.',
        es: 'La señal DO NOT ENTER marca el extremo contrario de una calle de un sentido o rampa; nunca debes ingresar más allá de ella.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Regulatory Signs', es: 'Manual RMV · Señales reglamentarias' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-24',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'railroad-advance',
      prompt: {
        en: 'What does a round yellow warning sign with a black "X" and the letters "RR" tell you?',
        es: '¿Qué indica una señal circular amarilla con una "X" negra y las letras "RR"?',
      },
      options: {
        en: ['Rest area ahead', 'Road repair ahead', 'Right lane ends', 'You are approaching a railroad crossing; slow down, look, and listen for trains'],
        es: ['Área de descanso adelante', 'Reparación de carretera adelante', 'El carril derecho termina', 'Te acercas a un cruce ferroviario; reduce velocidad, mira y escucha si viene un tren'],
      },
      correctIndex: 3,
      explanation: {
        en: 'The round yellow RR sign is the advance warning for a railroad grade crossing. Slow down and be ready to stop if a train approaches.',
        es: 'La señal circular amarilla RR advierte con anticipación un cruce ferroviario. Reduce la velocidad y prepárate para detenerte.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Railroad Signs', es: 'Manual RMV · Señales ferroviarias' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ma-25',
      state: 'massachusetts',
      category: 'signs',
      signCode: 'work-zone',
      prompt: {
        en: 'What color are temporary work-zone warning signs, and what does a "ROAD WORK AHEAD" sign mean?',
        es: '¿De qué color son las señales temporales de zona de obra y qué significa "ROAD WORK AHEAD"?',
      },
      options: {
        en: ['Orange with black lettering; slow down, stay alert for workers and lane shifts, and note fines double in work zones', 'Blue with white lettering; service area ahead', 'Green with white lettering; highway exit ahead', 'Brown with white lettering; state park ahead'],
        es: ['Naranja con letras negras; reduce velocidad, vigila trabajadores y cambios de carril, y recuerda que las multas se duplican', 'Azul con letras blancas; área de servicio adelante', 'Verde con letras blancas; salida de autopista', 'Marrón con letras blancas; parque estatal'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Orange diamond signs warn of road work or maintenance zones. Slow down, follow flaggers, and remember that speeding fines double in Massachusetts work zones.',
        es: 'Las señales naranjas en rombo advierten obras viales. Reduce la velocidad y recuerda que las multas por exceso de velocidad se duplican en zonas de obra de Massachusetts.',
      },
      manualYear: 2026,
      manualSection: { en: 'RMV Manual · Work Zones', es: 'Manual RMV · Zonas de trabajo' },
      sourceUrl: { en: MA_MANUAL_URL, es: MA_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
