import type { StateExamSpec } from '../../types/permit';

const MO_MANUAL_URL = 'https://dor.mo.gov/driver-license/resources/manuals.html';
const MO_PORTAL_URL = 'https://dor.mo.gov/driver-license/issuance/graduated-driver-license/';
const VERIFIED = '2026-12-25';

export const MISSOURI_SPEC: StateExamSpec = {
  slug: 'missouri',
  stateCode: 'MO',
  stateName: { en: 'Missouri', es: 'Missouri' },
  agencyName: {
    en: 'Missouri Department of Revenue',
    es: 'Departamento de Ingresos de Missouri (DOR)',
  },
  agencyAcronym: 'MO DOR',
  officialPortalUrl: MO_PORTAL_URL,
  officialHandbookUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Missouri Driver Guide (dor.mo.gov)',
    es: 'Guía del Conductor de Missouri (dor.mo.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 25,
  passingScorePercent: 80,
  passingScoreLabel: {
    en: '20/25 (80%)',
    es: '20/25 (80%)',
  },
  minCorrectCount: 20,
  maxMissesAllowed: 5,
  examPresets: [
    {
      id: 'mo-official',
      label: { en: 'Official 25 (20/25 · 80%)', es: 'Oficial 25 (20/25 · 80%)' },
      totalQuestions: 25,
      minCorrect: 20,
      signsCount: 8,
    },
  ],
  languagesNote: {
    en: 'Missouri Department of Revenue publishes the Missouri Driver Guide, and the Missouri State Highway Patrol administers the 25-question written test in English, Spanish, and other approved languages.',
    es: 'El Departamento de Ingresos de Missouri publica la Guía del Conductor, y la Patrulla de Carreteras del Estado de Missouri aplica el examen escrito de 25 preguntas en inglés, español y otros idiomas.',
  },
  summary: {
    en: 'Full 25-question Missouri instruction permit practice bank based on dor.mo.gov rules: 80% pass mark (20/25), 4-lane school bus rule, 15-ft hydrant clearance, GDL 182-day permit hold, and Missouri State Highway Patrol testing standards.',
    es: 'Banco completo de 25 preguntas para el permiso de instrucción de Missouri basado en dor.mo.gov: 80% para aprobar (20/25), regla de autobús escolar en 4 carriles, 15 pies en hidrantes y requisito GDL de 182 días.',
  },
  examFacts: [
    {
      label: { en: 'Official exam', es: 'Examen oficial' },
      value: { en: '25 questions (MSHP exam stations)', es: '25 preguntas (estaciones MSHP)' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '80% (20/25, max 5 misses)', es: '80% (20/25, máx. 5 fallos)' },
    },
    {
      label: { en: 'Fire hydrant rule', es: 'Distancia a hidrantes' },
      value: { en: '15 feet minimum', es: 'Mínimo 15 pies' },
    },
    {
      label: { en: 'Instruction permit age', es: 'Edad mínima permiso' },
      value: { en: '15 years old (hold 182 days)', es: '15 años (mantener 182 días)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Parking distances', es: 'Distancias para estacionar' },
      rule: {
        en: '15 ft from a fire hydrant · 20 ft from a crosswalk at an intersection · 30 ft from a stop sign or traffic signal · 50 ft from a railroad crossing.',
        es: '15 pies de un hidrante · 20 pies de un cruce peatonal · 30 pies de una señal de alto o semáforo · 50 pies de un cruce ferroviario.',
      },
      section: 'MO Driver Guide · Parking',
    },
    {
      topic: { en: 'School bus 4-lane rule', es: 'Autobús escolar en 4 carriles' },
      rule: {
        en: 'On 2-lane undivided roads, traffic in BOTH directions must stop. On highways with 4 or more lanes or a divided highway, oncoming traffic in the opposite direction does NOT have to stop.',
        es: 'En vías de 2 carriles sin dividir paran AMBOS sentidos. En vías de 4 o más carriles o divididas, el sentido contrario NO debe detenerse.',
      },
      section: 'MO Driver Guide · School Buses',
    },
    {
      topic: { en: 'Graduated Driver License (GDL)', es: 'Licencia Graduada (GDL)' },
      rule: {
        en: 'Instruction permit at age 15; hold at least 182 days and log 40 hours of supervised driving (including 10 hours at night) before applying for an intermediate license at 16.',
        es: 'Permiso de instrucción desde los 15 años; mantener al menos 182 días y registrar 40 horas de práctica (10 nocturnas) antes de la licencia intermedia a los 16.',
      },
      section: 'MO Driver Guide · GDL Program',
    },
    {
      topic: { en: 'DWI & Zero Tolerance', es: 'DWI y Tolerancia Cero' },
      rule: {
        en: 'Adult DWI limit: 0.08% BAC. Under-21 Zero Tolerance limit: 0.02% BAC. Refusing a chemical test triggers a 1-year license revocation under Implied Consent.',
        es: 'Límite DWI adulto: 0.08% BAC. Menores de 21: 0.02% BAC. Negarse a la prueba química provoca revocación de 1 año bajo Consentimiento Implícito.',
      },
      section: 'MO Driver Guide · Alcohol & Drugs',
    },
  ],
  guideParagraphs: {
    en: [
      'Missouri\'s written driver examination is administered by the Missouri State Highway Patrol and consists of 25 multiple-choice questions. You must answer at least 20 correctly (80%) to pass.',
      'Focus closely on Missouri\'s core numbers: 15 feet from fire hydrants, 20 feet from crosswalks, 30 feet from stop signs or signals, 50 feet from railroad tracks, 25 mph in urban or residential areas, and the 4-lane school bus rule where oncoming traffic on 4+ lane roads does not stop.',
    ],
    es: [
      'El examen escrito de manejo de Missouri es administrado por la Patrulla de Carreteras del Estado de Missouri y consta de 25 preguntas de opción múltiple. Debes acertar al menos 20 (80%) para aprobar.',
      'Memoriza las cifras clave de Missouri: 15 pies de hidrantes, 20 pies de cruces peatonales, 30 pies de señales de alto o semáforos, 50 pies de vías de tren, 25 mph en zonas urbanas o residenciales, y la regla de 4 carriles para autobuses escolares.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'What score do I need to pass the Missouri permit test?',
        es: '¿Qué puntaje necesito para aprobar el examen de permiso de Missouri?',
      },
      a: {
        en: 'You need at least 20 correct answers out of 25 questions (80%), meaning you can miss at most 5 questions.',
        es: 'Necesitas al menos 20 respuestas correctas de 25 preguntas (80%), es decir, puedes fallar como máximo 5 preguntas.',
      },
    },
    {
      q: {
        en: 'Who administers the Missouri written driving test?',
        es: '¿Quién administra el examen escrito de manejo en Missouri?',
      },
      a: {
        en: 'The Missouri State Highway Patrol (MSHP) administers the written, vision, and road tests; the Missouri Department of Revenue (DOR) issues the permit and license.',
        es: 'La Patrulla de Carreteras del Estado de Missouri (MSHP) aplica los exámenes escrito, de visión y práctico; el Departamento de Ingresos (DOR) emite el permiso y la licencia.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added 25-question bilingual Missouri instruction permit bank verified against the Missouri Driver Guide (dor.mo.gov).',
        es: 'Agregado banco bilingüe de 25 preguntas de Missouri verificado con la Guía del Conductor de Missouri (dor.mo.gov).',
      },
    },
  ],
  questions: [
    {
      id: 'mo-01',
      state: 'missouri',
      category: 'parking',
      prompt: {
        en: 'In Missouri, how many feet from a fire hydrant is parking prohibited?',
        es: 'En Missouri, ¿a menos de cuántos pies de un hidrante está prohibido estacionarse?',
      },
      options: {
        en: ['15 feet', '10 feet', '25 feet', '5 feet'],
        es: ['15 pies', '10 pies', '25 pies', '5 pies'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Missouri law prohibits parking within 15 feet of a fire hydrant.',
        es: 'La ley de Missouri prohíbe estacionarse a menos de 15 pies de un hidrante.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Parking', es: 'Guía MO · Estacionamiento' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-02',
      state: 'missouri',
      category: 'parking',
      prompt: {
        en: 'Under Missouri parking rules, what are the minimum clearance distances from a crosswalk, a stop sign/signal, and a railroad crossing?',
        es: 'Según las reglas de estacionamiento de Missouri, ¿cuáles son las distancias mínimas respecto a un cruce peatonal, una señal de alto/semáforo y un cruce ferroviario?',
      },
      options: {
        en: ['10 ft crosswalk, 20 ft stop sign, 30 ft railroad', '20 ft crosswalk, 30 ft stop sign/signal, 50 ft railroad', '15 ft crosswalk, 25 ft stop sign, 40 ft railroad', '25 ft crosswalk, 40 ft stop sign, 100 ft railroad'],
        es: ['10 pies cruce peatonal, 20 pies alto, 30 pies tren', '20 pies cruce peatonal, 30 pies señal de alto/semáforo, 50 pies cruce de tren', '15 pies cruce peatonal, 25 pies alto, 40 pies tren', '25 pies cruce peatonal, 40 pies alto, 100 pies tren'],
      },
      correctIndex: 1,
      explanation: {
        en: 'In Missouri, do not park within 20 feet of a crosswalk at an intersection, 30 feet of a flashing beacon, stop sign, or traffic signal, or 50 feet of the nearest railroad rail.',
        es: 'En Missouri no debes estacionarte a menos de 20 pies de un cruce peatonal, 30 pies de una señal de alto o semáforo, ni 50 pies de un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Parking', es: 'Guía MO · Estacionamiento' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-03',
      state: 'missouri',
      category: 'safety-sharing',
      prompt: {
        en: 'A school bus stops with flashing red lights on a Missouri highway with four or more lanes. Who must stop?',
        es: 'Un autobús escolar se detiene con luces rojas en una carretera de Missouri con cuatro o más carriles. ¿Quién debe detenerse?',
      },
      options: {
        en: ['Traffic in both directions', 'Only oncoming traffic', 'Only vehicles traveling in the same direction as the school bus', 'No vehicles are required to stop'],
        es: ['El tráfico en ambos sentidos', 'Solo el tráfico en sentido contrario', 'Solo los vehículos que viajan en el mismo sentido que el autobús escolar', 'Ningún vehículo está obligado a detenerse'],
      },
      correctIndex: 2,
      explanation: {
        en: 'In Missouri, oncoming traffic does not have to stop for a school bus on a highway with four or more lanes or on a divided highway; on a 2-lane undivided road, both directions must stop.',
        es: 'En Missouri, en carreteras de 4 o más carriles o divididas, el sentido contrario no se detiene; en vías de 2 carriles sin dividir sí paran ambos sentidos.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · School Buses', es: 'Guía MO · Autobuses escolares' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-04',
      state: 'missouri',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the standard speed limit in urban or residential areas in Missouri?',
        es: 'Salvo señal contraria, ¿cuál es el límite de velocidad estándar en zonas urbanas o residenciales en Missouri?',
      },
      options: {
        en: ['15 mph', '35 mph', '30 mph', '25 mph'],
        es: ['15 mph', '35 mph', '30 mph', '25 mph'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Missouri\'s default speed limit in cities, towns, and residential areas is 25 mph unless signs post a different limit.',
        es: 'El límite predeterminado en ciudades, pueblos y zonas residenciales de Missouri es de 25 mph salvo señal contraria.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Speed Limits', es: 'Guía MO · Límites de velocidad' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-05',
      state: 'missouri',
      category: 'speed-limits',
      prompt: {
        en: 'What is the maximum speed limit on most rural interstates and freeways in Missouri?',
        es: '¿Cuál es el límite máximo de velocidad en la mayoría de las autopistas interestatales rurales de Missouri?',
      },
      options: {
        en: ['70 mph (60 mph on urban interstates/freeways)', '55 mph', '80 mph', '65 mph everywhere'],
        es: ['70 mph (60 mph en interestatales urbanas)', '55 mph', '80 mph', '65 mph en todas partes'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Rural interstates and freeways in Missouri are posted up to 70 mph, while urban interstates and freeways are generally 60 mph.',
        es: 'Las interestatales y autopistas rurales en Missouri llegan hasta 70 mph, mientras que las urbanas suelen ser de 60 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Speed Limits', es: 'Guía MO · Límites de velocidad' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-06',
      state: 'missouri',
      category: 'alcohol-dui',
      prompt: {
        en: 'What is the legal BAC limit for adult drivers (21+) and for under-21 drivers in Missouri?',
        es: '¿Cuál es el límite legal de BAC para conductores adultos (21+) y para menores de 21 años en Missouri?',
      },
      options: {
        en: ['0.10% adult; 0.05% under 21', '0.08% adult; 0.02% under 21', '0.05% adult; 0.00% under 21', '0.08% for all ages'],
        es: ['0.10% adultos; 0.05% menores de 21', '0.08% adultos; 0.02% menores de 21', '0.05% adultos; 0.00% menores de 21', '0.08% para todas las edades'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Missouri sets the adult DWI threshold at 0.08% BAC and enforces a 0.02% Zero Tolerance BAC limit for drivers under 21.',
        es: 'Missouri establece 0.08% BAC para DWI en adultos y un límite de Tolerancia Cero de 0.02% BAC para menores de 21 años.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Alcohol & DWI', es: 'Guía MO · Alcohol y DWI' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-07',
      state: 'missouri',
      category: 'teen-rules',
      prompt: {
        en: 'At what age can a teen obtain a Missouri Instruction Permit, and how many days must they hold it before getting an Intermediate License?',
        es: '¿A qué edad puede un adolescente obtener un Permiso de Instrucción en Missouri y cuántos días debe mantenerlo antes de la Licencia Intermedia?',
      },
      options: {
        en: ['Age 14; hold 90 days', 'Age 16; hold 180 days', 'Age 15; hold at least 182 days', 'Age 15 and 6 months; hold 365 days'],
        es: ['14 años; mantener 90 días', '16 años; mantener 180 días', '15 años; mantener al menos 182 días', '15 años y 6 meses; mantener 365 días'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Under Missouri\'s GDL law, teens can get an Instruction Permit at age 15 and must hold it for at least 182 days before applying for an Intermediate License at age 16.',
        es: 'Bajo la ley GDL de Missouri, el permiso de instrucción inicia a los 15 años y debe mantenerse al menos 182 días antes de la licencia intermedia a los 16.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · GDL Program', es: 'Guía MO · Programa GDL' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-08',
      state: 'missouri',
      category: 'teen-rules',
      prompt: {
        en: 'How many hours of supervised driving instruction must a Missouri GDL teen complete before applying for an Intermediate License?',
        es: '¿Cuántas horas de práctica de manejo supervisada debe completar un joven en el programa GDL de Missouri antes de la Licencia Intermedia?',
      },
      options: {
        en: ['20 hours (5 at night)', '50 hours (15 at night)', '30 hours (no night requirement)', '40 hours (including at least 10 hours at night)'],
        es: ['20 horas (5 nocturnas)', '50 horas (15 nocturnas)', '30 horas (sin requisito nocturno)', '40 horas (incluyendo al menos 10 horas nocturnas)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Missouri requires 40 hours of behind-the-wheel instruction with a qualified adult, including at least 10 hours of nighttime driving.',
        es: 'Missouri exige 40 horas de práctica supervisada con un adulto calificado, incluyendo al menos 10 horas de manejo nocturno.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · GDL Program', es: 'Guía MO · Programa GDL' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-09',
      state: 'missouri',
      category: 'teen-rules',
      prompt: {
        en: 'What nighttime driving curfew applies to a Missouri Intermediate License holder (ages 16 to 17)?',
        es: '¿Qué toque de queda nocturno aplica a quien tiene Licencia Intermedia en Missouri (16 a 17 años)?',
      },
      options: {
        en: [
          'No driving between 1:00 AM and 5:00 AM (unless for work, school, emergency, or with a licensed adult)',
          'No driving after 9:00 PM on any day',
          'No nighttime curfew applies in Missouri',
          'No driving between 10:00 PM and 6:00 AM',
        ],
        es: [
          'Prohibido conducir entre la 1:00 a. m. y las 5:00 a. m. (salvo por trabajo, escuela, emergencia o con adulto con licencia)',
          'Prohibido conducir después de las 9:00 p. m. cualquier día',
          'No existe toque de queda nocturno en Missouri',
          'Prohibido conducir entre las 10:00 p. m. y las 6:00 a. m.',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Missouri Intermediate License holders cannot drive between 1:00 AM and 5:00 AM unless traveling to/from school, work, an emergency, or accompanied by a licensed adult.',
        es: 'Quienes tienen Licencia Intermedia en Missouri no pueden conducir entre la 1:00 a. m. y las 5:00 a. m., salvo por escuela, trabajo, emergencia o con adulto con licencia.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Intermediate License', es: 'Guía MO · Licencia intermedia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-10',
      state: 'missouri',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Missouri\'s Siddens Bening Hands-Free Law, what is prohibited for all drivers while operating a motor vehicle?',
        es: 'Bajo la Ley de Manos Libres de Missouri, ¿qué está prohibido para todos los conductores mientras operan un vehículo?',
      },
      options: {
        en: ['Using GPS navigation on a dashboard screen', 'Holding or supporting a cell phone with any part of the body, or manually texting/scrolling', 'Using Bluetooth voice commands', 'Making an emergency 911 call'],
        es: ['Usar navegación GPS en pantalla del tablero', 'Sostener o apoyar un celular con cualquier parte del cuerpo, o escribir mensajes manualmente', 'Usar comandos de voz por Bluetooth', 'Llamar al 911 en emergencia'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Missouri\'s Hands-Free Law prohibits physically holding a cell phone or manually typing/reading texts while driving; only hands-free voice operation or emergency calls are permitted.',
        es: 'La Ley de Manos Libres de Missouri prohíbe sostener un celular o escribir/leer mensajes manualmente al conducir; solo se permite modo manos libres o emergencias.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Distracted Driving', es: 'Guía MO · Conducción distraída' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-11',
      state: 'missouri',
      category: 'lights-weather',
      prompt: {
        en: 'In Missouri, when are you legally required to turn on your vehicle\'s headlights?',
        es: 'En Missouri, ¿cuándo estás legalmente obligado a encender las luces delanteras de tu vehículo?',
      },
      options: {
        en: ['Only between 9:00 PM and 5:00 AM', 'Only on interstate highways', 'From 30 minutes after sunset to 30 minutes before sunrise, when visibility is under 500 ft, and whenever windshield wipers are on', 'Only during heavy snowfall'],
        es: ['Solo entre las 9:00 p. m. y las 5:00 a. m.', 'Solo en autopistas interestatales', 'Desde 30 minutos tras el atardecer hasta 30 minutos antes del amanecer, con visibilidad menor a 500 pies y al usar limpiaparabrisas', 'Solo durante nevadas intensas'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Missouri law requires headlights whenever weather conditions require continuous use of windshield wipers, whenever visibility is less than 500 feet, and from half an hour after sunset to half an hour before sunrise.',
        es: 'Missouri exige encender las luces cuando usas los limpiaparabrisas por clima, cuando la visibilidad es menor a 500 pies y desde 30 minutos tras la puesta del sol hasta 30 minutos antes del amanecer.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Headlights', es: 'Guía MO · Luces delanteras' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-12',
      state: 'missouri',
      category: 'lights-weather',
      prompt: {
        en: 'In Missouri, at what distance must you dim your high-beam headlights when approaching an oncoming vehicle or following another vehicle?',
        es: 'En Missouri, ¿a qué distancia debes bajar las luces altas al acercarte a un vehículo de frente o al seguir a otro vehículo?',
      },
      options: {
        en: ['100 feet oncoming; 50 feet following', '200 feet oncoming; 100 feet following', '1,000 feet oncoming; 500 feet following', '500 feet oncoming; 300 feet following'],
        es: ['100 pies de frente; 50 pies siguiendo', '200 pies de frente; 100 pies siguiendo', '1,000 pies de frente; 500 pies siguiendo', '500 pies de frente; 300 pies siguiendo'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Dim your high beams within 500 feet of an oncoming vehicle and within 300 feet when following behind another vehicle.',
        es: 'Baja las luces altas a 500 pies de un vehículo que viene de frente y a 300 pies cuando sigues a otro vehículo.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Night Driving', es: 'Guía MO · Manejo nocturno' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-13',
      state: 'missouri',
      category: 'right-of-way',
      prompt: {
        en: 'Two vehicles arrive at an uncontrolled four-way intersection in Missouri at the exact same time. Which driver has the right-of-way?',
        es: 'Dos vehículos llegan al mismo tiempo a una intersección de cuatro vías sin control en Missouri. ¿Qué conductor tiene el derecho de paso?',
      },
      options: {
        en: ['The driver on the right', 'The driver on the left', 'The larger vehicle', 'The vehicle making a left turn'],
        es: ['El conductor de la derecha', 'El conductor de la izquierda', 'El vehículo más grande', 'El vehículo que gira a la izquierda'],
      },
      correctIndex: 0,
      explanation: {
        en: 'When two vehicles reach an intersection at the same time, the driver on the left must yield the right-of-way to the driver on the right.',
        es: 'Cuando dos vehículos llegan simultáneamente a una intersección, el conductor de la izquierda debe ceder el paso al de la derecha.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Right-of-Way', es: 'Guía MO · Derecho de paso' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-14',
      state: 'missouri',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Missouri\'s Move Over Law, what must you do when approaching a stationary emergency, tow, or MoDOT vehicle with flashing lights?',
        es: 'Bajo la Ley Move Over de Missouri, ¿qué debes hacer al acercarte a un vehículo de emergencia, grúa o de MoDOT detenido con luces intermitentes?',
      },
      options: {
        en: ['Maintain highway speed and stay in the closest lane', 'Change to a lane away from the vehicle if safe, or slow down to a safe speed if you cannot move over', 'Stop completely in the travel lane', 'Honk to alert the workers'],
        es: ['Mantener velocidad y seguir en el carril contiguo', 'Cambiar a un carril alejado si es seguro, o reducir a una velocidad segura si no puedes cambiar', 'Detenerte por completo en el carril', 'Tocar el claxon para avisar'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Missouri\'s Move Over Law requires drivers to move over a lane if safe or slow down significantly when passing stationary emergency, utility, tow, or highway maintenance vehicles with flashing lights.',
        es: 'La Ley Move Over de Missouri exige cambiar de carril si es seguro o reducir significativamente la velocidad al pasar junto a vehículos de emergencia o mantenimiento detenidos con luces.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Move Over Law', es: 'Guía MO · Ley Move Over' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-15',
      state: 'missouri',
      category: 'right-of-way',
      prompt: {
        en: 'Before turning or changing lanes in Missouri, how far in advance should you activate your turn signal?',
        es: 'Antes de girar o cambiar de carril en Missouri, ¿con cuánta anticipación debes activar la direccional?',
      },
      options: {
        en: ['At least 25 feet', 'Only after beginning the turn', 'At least 100 feet in advance', 'At least 500 feet in advance'],
        es: ['Al menos 25 pies', 'Solo después de iniciar el giro', 'Al menos 100 pies antes', 'Al menos 500 pies antes'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Missouri recommends signaling at least 100 feet before turning or changing lanes so surrounding drivers have time to react.',
        es: 'Missouri recomienda activar la direccional al menos 100 pies antes de girar o cambiar de carril.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Signaling & Turns', es: 'Guía MO · Señales y giros' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-16',
      state: 'missouri',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum following distance does the Missouri Driver Guide recommend under normal dry road conditions?',
        es: '¿Qué distancia mínima de seguimiento recomienda la Guía del Conductor de Missouri en condiciones normales de carretera seca?',
      },
      options: {
        en: ['1 second', 'Half a car length', '10 seconds', 'At least 3 seconds behind the vehicle ahead'],
        es: ['1 segundo', 'Medio auto de distancia', '10 segundos', 'Al menos 3 segundos detrás del vehículo de adelante'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Use at least a 3-second following distance on dry pavement, and increase it in rain, snow, darkness, or heavy traffic.',
        es: 'Mantén al menos 3 segundos de distancia en pavimento seco, y auméntala con lluvia, nieve, oscuridad o tráfico pesado.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Following Distance', es: 'Guía MO · Distancia de seguimiento' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-17',
      state: 'missouri',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Missouri\'s Implied Consent Law, what happens if you refuse to take a chemical breath or blood test when lawfully arrested for DWI?',
        es: 'Bajo la Ley de Consentimiento Implícito de Missouri, ¿qué sucede si te niegas a realizar una prueba química de aliento o sangre al ser arrestado legalmente por DWI?',
      },
      options: {
        en: ['Your driver\'s license will be revoked for 1 year', 'You receive only a small parking ticket', 'Nothing happens until a jury trial concludes', 'You lose 1 point on your license'],
        es: ['Tu licencia de conducir será revocada por 1 año', 'Solo recibes una multa menor de estacionamiento', 'No pasa nada hasta que termine un juicio', 'Pierdes solo 1 punto de tu licencia'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Refusing a chemical test in Missouri results in a mandatory 1-year license revocation under Implied Consent.',
        es: 'Negarse a la prueba química en Missouri conlleva la revocación obligatoria de la licencia por 1 año bajo Consentimiento Implícito.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Implied Consent', es: 'Guía MO · Consentimiento Implícito' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 8 ROAD SIGNS QUESTIONS ---
    {
      id: 'mo-18',
      state: 'missouri',
      category: 'signs',
      signCode: 'stop-ahead',
      prompt: {
        en: 'What does a yellow diamond sign showing a red octagon with an upward black arrow mean?',
        es: '¿Qué significa una señal amarilla en rombo con un octágono rojo y una flecha negra hacia arriba?',
      },
      options: {
        en: ['Traffic signal ahead', 'Stop sign ahead; begin slowing down and prepare to make a complete stop', 'Dead end street', 'No stopping allowed'],
        es: ['Semáforo adelante', 'Señal de ALTO adelante; comienza a frenar y prepárate para detenerte por completo', 'Calle sin salida', 'Prohibido detenerse'],
      },
      correctIndex: 1,
      explanation: {
        en: 'This advance warning sign alerts drivers to an upcoming STOP sign that may be partially hidden by curves, hills, or trees.',
        es: 'Esta señal preventiva avisa que hay una señal de ALTO más adelante que podría estar oculta por curvas o árboles.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Warning Signs', es: 'Guía MO · Señales de advertencia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-19',
      state: 'missouri',
      category: 'signs',
      signCode: 'merge',
      prompt: {
        en: 'What does a yellow diamond sign showing a side arrow joining a straight vertical arrow warn you about?',
        es: '¿Qué advierte una señal amarilla en rombo con una flecha lateral uniéndose a una flecha vertical recta?',
      },
      options: {
        en: ['Road divides ahead', 'Two-way traffic ahead', 'Traffic is merging from the right; adjust speed and lane position to allow safe entry', 'Right turn prohibited'],
        es: ['La carretera se divide adelante', 'Tráfico de doble sentido adelante', 'El tráfico se incorpora desde la derecha; ajusta velocidad y carril para facilitar el acceso', 'Prohibido girar a la derecha'],
      },
      correctIndex: 2,
      explanation: {
        en: 'A MERGE warning sign tells you traffic from a ramp or side lane is entering your roadway; cooperate by adjusting speed or changing lanes if safe.',
        es: 'La señal de INCORPORACIÓN (MERGE) indica que vehículos entran desde un carril lateral; ajusta tu velocidad o cámbiate de carril si es seguro.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Warning Signs', es: 'Guía MO · Señales de advertencia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-20',
      state: 'missouri',
      category: 'signs',
      signCode: 'divided-highway-ends',
      prompt: {
        en: 'What does a yellow diamond sign with two arrows separated at the bottom and running side-by-side at the top indicate?',
        es: '¿Qué indica una señal amarilla en rombo con dos flechas separadas abajo que continúan juntas arriba?',
      },
      options: {
        en: ['Divided highway begins ahead', 'One-way street ahead', 'Passing lane begins', 'Divided highway ends ahead; prepare for two-way traffic without a median'],
        es: ['Inicia carretera dividida', 'Calle de un solo sentido', 'Comienza carril para rebasar', 'Termina la carretera dividida; prepárate para tráfico de doble sentido sin mediana'],
      },
      correctIndex: 3,
      explanation: {
        en: 'When the divider icon is at the bottom of the diamond, the divided highway is ending and you will soon share an undivided two-way road.',
        es: 'Cuando el separador aparece abajo en el rombo, significa que la carretera dividida termina y sigue tráfico en doble sentido sin mediana.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Warning Signs', es: 'Guía MO · Señales de advertencia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-21',
      state: 'missouri',
      category: 'signs',
      signCode: 'slippery-wet',
      prompt: {
        en: 'What should you do when you see a yellow diamond sign showing a car with wavy skid marks behind its tires?',
        es: '¿Qué debes hacer al ver una señal amarilla en rombo con un auto y marcas onduladas detrás de las llantas?',
      },
      options: {
        en: ['Slow down when pavement is wet or icy and avoid sudden braking or sharp turns', 'Accelerate to clear the section quickly', 'Turn on hazard lights and stop', 'Drive on the shoulder'],
        es: ['Reducir velocidad cuando el pavimento esté mojado o helado y evitar frenados o giros bruscos', 'Acelerar para cruzar rápido', 'Encender intermitentes y detenerte', 'Conducir por el acotamiento'],
      },
      correctIndex: 0,
      explanation: {
        en: 'The SLIPPERY WHEN WET sign warns that the road surface becomes extra slick in rain, snow, or ice; reduce speed and increase following distance.',
        es: 'La señal de PAVIMENTO RESBALADIZO advierte pérdida de tracción con lluvia o hielo; reduce velocidad y aumenta distancia.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Warning Signs', es: 'Guía MO · Señales de advertencia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-22',
      state: 'missouri',
      category: 'signs',
      signCode: 'wrong-way',
      prompt: {
        en: 'What does a red rectangular sign with white lettering reading "WRONG WAY" mean?',
        es: '¿Qué significa un letrero rectangular rojo con letras blancas que dice "WRONG WAY"?',
      },
      options: {
        en: ['Detour ahead for trucks', 'You are driving against traffic on a one-way road or ramp; pull over safely and turn around immediately', 'Road closed for parade', 'Left lane must turn left'],
        es: ['Desvío para camiones', 'Conduces en sentido contrario en una vía o rampa de un sentido; oríllate con seguridad y da la vuelta de inmediato', 'Calle cerrada por desfile', 'El carril izquierdo debe girar'],
      },
      correctIndex: 1,
      explanation: {
        en: 'A WRONG WAY sign alerts you that you have entered a one-way roadway or exit ramp in the wrong direction. Pull over safely and turn around.',
        es: 'La señal WRONG WAY indica que circulas en sentido contrario en una vía o rampa de un sentido; detente con seguridad y corrige tu dirección.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Regulatory Signs', es: 'Guía MO · Señales reglamentarias' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-23',
      state: 'missouri',
      category: 'signs',
      signCode: 'pedestrian-crossing',
      prompt: {
        en: 'What does a yellow or fluorescent yellow-green diamond sign displaying a walking person symbol warn you of?',
        es: '¿Qué advierte una señal en rombo amarilla o verde-amarillo fluorescente con el símbolo de una persona caminando?',
      },
      options: {
        en: ['Hiking trail parking only', 'No pedestrians permitted', 'Pedestrian crosswalk ahead; watch for people crossing and yield to pedestrians in the crosswalk', 'School bus stop only'],
        es: ['Estacionamiento de sendero solamente', 'Prohibido el paso a peatones', 'Cruce peatonal adelante; vigila y cede el paso a peatones en el cruce', 'Solo parada de autobús escolar'],
      },
      correctIndex: 2,
      explanation: {
        en: 'The Pedestrian Crossing sign warns drivers to watch for people crossing the roadway and yield right-of-way to pedestrians in the crosswalk.',
        es: 'La señal de cruce peatonal advierte que hay personas cruzando; reduce velocidad y cede el paso a peatones en el cruce.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Warning Signs', es: 'Guía MO · Señales de advertencia' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-24',
      state: 'missouri',
      category: 'signs',
      signCode: 'keep-right',
      prompt: {
        en: 'What does a white rectangular regulatory sign showing a black curved arrow going around a median divider to the right mean?',
        es: '¿Qué significa una señal reglamentaria blanca rectangular con una flecha negra rodeando un separador hacia la derecha?',
      },
      options: {
        en: ['Right turn only at next intersection', 'Passing allowed on the left', 'Road curves sharply left', 'Keep right of the traffic island, median, or obstruction ahead'],
        es: ['Solo giro a la derecha en el próximo cruce', 'Se permite rebasar por la izquierda', 'Curva cerrada a la izquierda', 'Mantente a la derecha de la isla de tráfico, mediana u obstrucción adelante'],
      },
      correctIndex: 3,
      explanation: {
        en: 'The KEEP RIGHT sign directs drivers to stay to the right of a divided highway median, traffic island, or roadway obstruction.',
        es: 'La señal KEEP RIGHT ordena circular a la derecha de una mediana, isla de tráfico u obstáculo en la vía.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Regulatory Signs', es: 'Guía MO · Señales reglamentarias' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'mo-25',
      state: 'missouri',
      category: 'signs',
      signCode: 'flagger-ahead',
      prompt: {
        en: 'What does an orange diamond sign showing a person holding a flag mean?',
        es: '¿Qué significa una señal naranja en forma de rombo con una persona sosteniendo una bandera?',
      },
      options: {
        en: ['A work-zone flagger is controlling traffic ahead; slow down and be prepared to stop on their signal', 'Parade route ahead', 'Toll booth ahead', 'School crossing guard ahead'],
        es: ['Un banderero de zona de obra controla el tráfico adelante; reduce velocidad y prepárate para detenerte', 'Ruta de desfile adelante', 'Caseta de peaje adelante', 'Guardia escolar adelante'],
      },
      correctIndex: 0,
      explanation: {
        en: 'An orange Flagger Ahead sign warns that a construction flagger is directing traffic ahead. Obey all flagger hand signals and paddles.',
        es: 'La señal naranja de Banderero Adelante indica que un trabajador dirige el tránsito en obra; obedece todas sus indicaciones.',
      },
      manualYear: 2026,
      manualSection: { en: 'MO Driver Guide · Work Zones', es: 'Guía MO · Zonas de trabajo' },
      sourceUrl: { en: MO_MANUAL_URL, es: MO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
