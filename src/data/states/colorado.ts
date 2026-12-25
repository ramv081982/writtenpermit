import type { StateExamSpec } from '../../types/permit';

const CO_MANUAL_URL = 'https://dmv.colorado.gov/driver-handbook';
const CO_PORTAL_URL = 'https://dmv.colorado.gov/minor-permit';
const VERIFIED = '2026-12-25';

export const COLORADO_SPEC: StateExamSpec = {
  slug: 'colorado',
  stateCode: 'CO',
  stateName: { en: 'Colorado', es: 'Colorado' },
  agencyName: {
    en: 'Colorado Division of Motor Vehicles',
    es: 'División de Vehículos Motorizados de Colorado (DMV)',
  },
  agencyAcronym: 'CO DMV',
  officialPortalUrl: CO_PORTAL_URL,
  officialHandbookUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Colorado Driver Handbook (dmv.colorado.gov)',
    es: 'Manual del Conductor de Colorado (dmv.colorado.gov)',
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
      id: 'co-official',
      label: { en: 'Official 25 (20/25 · 80%)', es: 'Oficial 25 (20/25 · 80%)' },
      totalQuestions: 25,
      minCorrect: 20,
      signsCount: 8,
    },
  ],
  languagesNote: {
    en: 'Colorado DMV publishes the Colorado Driver Handbook in English and Spanish and offers the 25-question written permit test in English, Spanish, and other approved languages.',
    es: 'El DMV de Colorado publica el Manual del Conductor de Colorado en inglés y español y ofrece el examen escrito de 25 preguntas en inglés, español y otros idiomas.',
  },
  summary: {
    en: 'Complete 25-question Colorado minor permit knowledge test bank grounded in dmv.colorado.gov rules: 80% pass mark (20/25), mountain highway speed limits (20 mph winding / 40 mph open), 0.05% DWAI vs 0.08% DUI, 20-ft school bus stops, and 12-month minor permit rules.',
    es: 'Banco completo de 25 preguntas para el permiso de conducir de Colorado basado en dmv.colorado.gov: 80% para aprobar (20/25), límites de montaña (20 mph sinuosas / 40 mph abiertas), 0.05% DWAI vs 0.08% DUI, paradas de autobús escolar a 20 pies y reglas de permiso juvenil de 12 meses.',
  },
  examFacts: [
    {
      label: { en: 'Official exam', es: 'Examen oficial' },
      value: { en: '25 multiple-choice questions', es: '25 preguntas de opción múltiple' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '80% (20/25, max 5 misses)', es: '80% (20/25, máx. 5 fallos)' },
    },
    {
      label: { en: 'DWAI vs DUI', es: 'DWAI vs DUI' },
      value: { en: '0.05% DWAI · 0.08% DUI · 0.02% <21', es: '0.05% DWAI · 0.08% DUI · 0.02% <21' },
    },
    {
      label: { en: 'Minor permit age', es: 'Edad mínima permiso' },
      value: { en: '15 with driver ed (hold 12 mos)', es: '15 con curso (mantener 12 meses)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Mountain & statutory speed limits', es: 'Límites de montaña y estatales' },
      rule: {
        en: '20 mph narrow winding mountain highways & blind curves · 25 mph business · 30 mph residential · 40 mph open mountain highways · 55 mph urban highways · up to 75 mph rural interstates.',
        es: '20 mph carreteras estrechas y sinuosas de montaña · 25 mph comercial · 30 mph residencial · 40 mph carreteras abiertas de montaña · 55 mph autopistas urbanas · hasta 75 mph interestatales rurales.',
      },
      section: 'CO Handbook · Speed Limits',
    },
    {
      topic: { en: 'DWAI, DUI & Under-21 UDD', es: 'DWAI, DUI y menores de 21' },
      rule: {
        en: '0.05% BAC is DWAI (Driving While Ability Impaired); 0.08% BAC is DUI; under-21 limit is 0.02% BAC (Underage Drinking and Driving).',
        es: '0.05% BAC es DWAI (capacidad reducida); 0.08% BAC es DUI; menores de 21: 0.02% BAC.',
      },
      section: 'CO Handbook · Alcohol & Express Consent',
    },
    {
      topic: { en: 'Parking & school bus rules', es: 'Estacionamiento y autobús escolar' },
      rule: {
        en: '15 ft fire hydrant · 20 ft crosswalk · 30 ft traffic signal/stop sign · 50 ft railroad. Stop at least 20 ft from a stopped school bus in both directions unless separated by a physical median/barrier.',
        es: '15 pies hidrante · 20 pies cruce peatonal · 30 pies señal de alto/semáforo · 50 pies tren. Detente al menos a 20 pies de un autobús escolar en ambos sentidos salvo mediana física.',
      },
      section: 'CO Handbook · Parking & School Buses',
    },
    {
      topic: { en: 'Minor permit requirements', es: 'Requisitos de permiso juvenil' },
      rule: {
        en: 'Start at age 15 with an approved driver education course; hold the permit for at least 12 full months and complete 50 hours of supervised driving (including 10 hours at night).',
        es: 'Inicia a los 15 años con curso aprobado de educación vial; mantén el permiso 12 meses completos y registra 50 horas supervisadas (10 nocturnas).',
      },
      section: 'CO Handbook · Minor Drivers',
    },
  ],
  guideParagraphs: {
    en: [
      'Colorado\'s written driver permit test contains 25 multiple-choice questions and requires a score of 80% (at least 20 correct answers, maximum 5 misses) to pass.',
      'Be especially careful with Colorado-specific laws: narrow winding mountain highways and blind curves default to 20 mph (open mountain highways 40 mph, rural interstates up to 75 mph), Colorado enforces a lower 0.05% BAC threshold for DWAI alongside 0.08% for DUI, and minor permit holders must hold their permit for 12 full months and log 50 supervised hours (10 at night).',
    ],
    es: [
      'El examen escrito para permiso de conducir de Colorado consta de 25 preguntas de opción múltiple y exige 80% (al menos 20 aciertos, máximo 5 fallos) para aprobar.',
      'Presta especial atención a las reglas propias de Colorado: las carreteras estrechas y sinuosas de montaña tienen límite de 20 mph (40 mph en montaña abierta y hasta 75 mph en interestatales rurales), Colorado aplica 0.05% BAC para DWAI además de 0.08% para DUI, y los menores deben mantener su permiso 12 meses completos y registrar 50 horas supervisadas (10 nocturnas).',
    ],
  },
  faqs: [
    {
      q: {
        en: 'What score do I need to pass the Colorado DMV written permit test?',
        es: '¿Qué puntaje necesito para aprobar el examen escrito del DMV de Colorado?',
      },
      a: {
        en: 'You need at least 20 correct answers out of 25 questions (80%), which allows up to 5 misses.',
        es: 'Necesitas al menos 20 respuestas correctas de 25 preguntas (80%), lo que permite hasta 5 fallos.',
      },
    },
    {
      q: {
        en: 'What is DWAI in Colorado and how does it differ from DUI?',
        es: '¿Qué es DWAI en Colorado y en qué se diferencia de DUI?',
      },
      a: {
        en: 'In Colorado, a BAC of 0.05% to 0.079% can result in DWAI (Driving While Ability Impaired), while 0.08% or higher is DUI. Drivers under 21 face UDD penalties at 0.02% BAC.',
        es: 'En Colorado, un BAC de 0.05% a 0.079% puede sancionarse como DWAI (conducir con capacidad reducida), mientras que 0.08% o más es DUI. Menores de 21 enfrentan sanciones desde 0.02% BAC.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added 25-question bilingual Colorado permit bank verified against the Colorado Driver Handbook (dmv.colorado.gov).',
        es: 'Agregado banco bilingüe de 25 preguntas de Colorado verificado con el Manual del Conductor de Colorado (dmv.colorado.gov).',
      },
    },
  ],
  questions: [
    {
      id: 'co-01',
      state: 'colorado',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the Colorado speed limit on narrow, winding mountain highways and blind curves?',
        es: 'Salvo señal contraria, ¿cuál es el límite de velocidad en Colorado en carreteras estrechas y sinuosas de montaña y curvas ciegas?',
      },
      options: {
        en: ['20 mph', '30 mph', '35 mph', '40 mph'],
        es: ['20 mph', '30 mph', '35 mph', '40 mph'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Colorado sets a 20 mph statutory limit on narrow, winding mountain highways and blind curves (and 40 mph on open mountain highways).',
        es: 'Colorado establece un límite legal de 20 mph en carreteras estrechas y sinuosas de montaña y curvas ciegas (y 40 mph en carreteras abiertas de montaña).',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Speed Limits', es: 'Manual CO · Límites de velocidad' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-02',
      state: 'colorado',
      category: 'speed-limits',
      prompt: {
        en: 'In Colorado, what are the statutory speed limits in business districts, residential districts, and open mountain highways?',
        es: 'En Colorado, ¿cuáles son los límites legales en zonas comerciales, zonas residenciales y carreteras abiertas de montaña?',
      },
      options: {
        en: ['20 mph business, 25 mph residential, 35 mph open mountain', '25 mph business, 30 mph residential, 40 mph open mountain', '30 mph business, 35 mph residential, 50 mph open mountain', '15 mph business, 20 mph residential, 45 mph open mountain'],
        es: ['20 mph comercial, 25 mph residencial, 35 mph montaña abierta', '25 mph comercial, 30 mph residencial, 40 mph montaña abierta', '30 mph comercial, 35 mph residencial, 50 mph montaña abierta', '15 mph comercial, 20 mph residencial, 45 mph montaña abierta'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Unless otherwise posted, Colorado limits are 25 mph in business districts, 30 mph in residential areas, and 40 mph on open mountain highways.',
        es: 'Salvo señal distinta, los límites de Colorado son 25 mph en distritos comerciales, 30 mph en zonas residenciales y 40 mph en carreteras abiertas de montaña.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Speed Limits', es: 'Manual CO · Límites de velocidad' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-03',
      state: 'colorado',
      category: 'speed-limits',
      prompt: {
        en: 'What are the typical maximum speed limits on Colorado urban highways and posted rural interstate highways?',
        es: '¿Cuáles son los límites máximos típicos en autopistas urbanas y en carreteras interestatales rurales señalizadas de Colorado?',
      },
      options: {
        en: ['45 mph urban; 65 mph rural interstate', '50 mph urban; 70 mph rural interstate', '55 mph urban highways; up to 75 mph rural interstates', '60 mph urban; 85 mph rural interstate'],
        es: ['45 mph urbanas; 65 mph interestatal rural', '50 mph urbanas; 70 mph interestatal rural', '55 mph autopistas urbanas; hasta 75 mph interestatales rurales', '60 mph urbanas; 85 mph interestatal rural'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Colorado urban highways are generally 55 mph, while posted rural interstate highways may allow speeds up to 75 mph.',
        es: 'Las autopistas urbanas en Colorado suelen tener límite de 55 mph, mientras que las interestatales rurales señalizadas llegan hasta 75 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Speed Limits', es: 'Manual CO · Límites de velocidad' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-04',
      state: 'colorado',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Colorado alcohol laws, what BAC levels trigger DWAI, DUI, and Under-21 (UDD) violations?',
        es: 'Bajo las leyes de alcohol de Colorado, ¿qué niveles de BAC activan las infracciones de DWAI, DUI y menores de 21 (UDD)?',
      },
      options: {
        en: ['0.07% DWAI, 0.10% DUI, 0.05% under 21', '0.04% DWAI, 0.08% DUI, 0.00% under 21', '0.06% DWAI, 0.09% DUI, 0.03% under 21', '0.05% DWAI, 0.08% DUI, 0.02% under 21'],
        es: ['0.07% DWAI, 0.10% DUI, 0.05% menores de 21', '0.04% DWAI, 0.08% DUI, 0.00% menores de 21', '0.06% DWAI, 0.09% DUI, 0.03% menores de 21', '0.05% DWAI, 0.08% DUI, 0.02% menores de 21'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Colorado enforces 0.05% BAC for DWAI (Driving While Ability Impaired), 0.08% BAC for DUI, and 0.02% BAC for drivers under 21.',
        es: 'Colorado sanciona DWAI desde 0.05% BAC, DUI desde 0.08% BAC y conducción con alcohol en menores de 21 desde 0.02% BAC.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Alcohol & Drugs', es: 'Manual CO · Alcohol y drogas' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-05',
      state: 'colorado',
      category: 'parking',
      prompt: {
        en: 'In Colorado, what are the minimum prohibited parking distances from a fire hydrant, crosswalk, traffic signal/stop sign, and railroad crossing?',
        es: 'En Colorado, ¿cuáles son las distancias mínimas donde está prohibido estacionarse cerca de un hidrante, cruce peatonal, semáforo/señal de alto y cruce ferroviario?',
      },
      options: {
        en: ['15 ft hydrant, 20 ft crosswalk, 30 ft signal/stop sign, 50 ft railroad', '10 ft hydrant, 15 ft crosswalk, 25 ft signal/stop sign, 40 ft railroad', '20 ft hydrant, 30 ft crosswalk, 40 ft signal/stop sign, 75 ft railroad', '5 ft hydrant, 10 ft crosswalk, 20 ft signal/stop sign, 30 ft railroad'],
        es: ['15 pies hidrante, 20 cruce peatonal, 30 semáforo/alto, 50 cruce ferroviario', '10 pies hidrante, 15 cruce peatonal, 25 semáforo/alto, 40 tren', '20 pies hidrante, 30 cruce peatonal, 40 semáforo/alto, 75 tren', '5 pies hidrante, 10 cruce peatonal, 20 semáforo/alto, 30 tren'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Colorado prohibits parking within 15 ft of a fire hydrant, 20 ft of a crosswalk at an intersection, 30 ft of a stop sign or traffic control signal, and 50 ft of the nearest rail of a railroad crossing.',
        es: 'Colorado prohíbe estacionarse a menos de 15 pies de un hidrante, 20 pies de un cruce peatonal, 30 pies de un semáforo o señal de alto y 50 pies de un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Parking Rules', es: 'Manual CO · Estacionamiento' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-06',
      state: 'colorado',
      category: 'safety-sharing',
      prompt: {
        en: 'When a school bus stops with flashing red lights on a Colorado roadway, how far away must you stop and who must stop?',
        es: 'Cuando un autobús escolar se detiene con luces rojas intermitentes en Colorado, ¿a qué distancia debes detenerte y quiénes deben parar?',
      },
      options: {
        en: ['Stop at least 10 ft away; only same-direction traffic stops', 'Stop at least 20 ft away in BOTH directions unless separated by a physical median or barrier', 'Slow to 15 mph and pass carefully', 'Stop at least 50 ft away on all highways including interstates'],
        es: ['Parar a 10 pies; solo el mismo sentido se detiene', 'Detenerse al menos a 20 pies en AMBOS sentidos salvo mediana o barrera física', 'Reducir a 15 mph y pasar despacio', 'Detenerse a 50 pies incluso en autopistas divididas'],
      },
      correctIndex: 1,
      explanation: {
        en: 'In Colorado, drivers in both directions must stop at least 20 feet before reaching a school bus with flashing red lights, unless traveling on the opposite side of a highway separated by a physical median or barrier.',
        es: 'En Colorado ambos sentidos deben detenerse al menos a 20 pies del autobús escolar con luces rojas, salvo que exista una mediana física o barrera divisoria.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · School Buses', es: 'Manual CO · Autobuses escolares' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-07',
      state: 'colorado',
      category: 'teen-rules',
      prompt: {
        en: 'At what age can a teen obtain a Colorado minor instruction permit with driver education, and how long must they hold it before getting a driver\'s license?',
        es: '¿A qué edad puede un adolescente obtener un permiso de instrucción en Colorado con educación vial y cuánto tiempo debe mantenerlo antes de obtener la licencia?',
      },
      options: {
        en: ['Age 14 and 6 months; hold for 6 months', 'Age 15 and 6 months; hold for 6 months', 'Age 15 with approved driver ed; hold for at least 12 full months', 'Age 16; hold for 3 months'],
        es: ['14 años y 6 meses; mantener 6 meses', '15 años y 6 meses; mantener 6 meses', '15 años con curso aprobado de educación vial; mantener al menos 12 meses completos', '16 años; mantener 3 meses'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Teens in Colorado can apply for a permit at age 15 with an approved driver education course and must hold the permit for at least 12 full months before obtaining a license.',
        es: 'Los adolescentes en Colorado pueden tramitar el permiso a los 15 años con educación vial aprobada y deben mantenerlo 12 meses completos antes de obtener la licencia.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Minor Permit', es: 'Manual CO · Permiso juvenil' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-08',
      state: 'colorado',
      category: 'teen-rules',
      prompt: {
        en: 'How many supervised behind-the-wheel driving hours must a Colorado minor permit holder log before applying for a driver\'s license?',
        es: '¿Cuántas horas de práctica supervisada debe registrar un menor con permiso en Colorado antes de solicitar la licencia de conducir?',
      },
      options: {
        en: ['25 hours (5 at night)', '30 hours (no night requirement)', '40 hours (5 at night)', '50 hours (including at least 10 hours at night)'],
        es: ['25 horas (5 nocturnas)', '30 horas (sin requisito nocturno)', '40 horas (5 nocturnas)', '50 horas (incluyendo al menos 10 horas nocturnas)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Colorado requires minor permit holders to complete and log 50 hours of supervised driving practice, including at least 10 hours of nighttime driving.',
        es: 'Colorado exige completar y registrar 50 horas de manejo supervisado, incluyendo al menos 10 horas de conducción nocturna.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Drive Time Log', es: 'Manual CO · Registro de horas' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-09',
      state: 'colorado',
      category: 'right-of-way',
      prompt: {
        en: 'When two vehicles meet on a narrow mountain road in Colorado where only one vehicle can pass safely, which driver has the right-of-way?',
        es: 'Cuando dos vehículos se encuentran en un camino estrecho de montaña en Colorado donde solo uno puede pasar con seguridad, ¿qué conductor tiene el derecho de paso?',
      },
      options: {
        en: ['The vehicle traveling uphill has the right-of-way; the downhill driver must yield and back up to a wider spot if needed', 'The vehicle traveling downhill always has the right-of-way', 'The faster vehicle has the right-of-way', 'Whichever vehicle honks first'],
        es: ['El vehículo que sube tiene el derecho de paso; el que baja debe ceder y retroceder a un punto más ancho si es necesario', 'El vehículo que baja siempre tiene prioridad', 'El vehículo más rápido tiene prioridad', 'Quien toque el claxon primero'],
      },
      correctIndex: 0,
      explanation: {
        en: 'On narrow Colorado mountain roads, the driver heading downhill has better control when backing up and must yield the right-of-way to the vehicle climbing uphill.',
        es: 'En caminos estrechos de montaña en Colorado, quien baja tiene mayor control al retroceder y debe ceder el paso al vehículo que sube.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Mountain Driving', es: 'Manual CO · Manejo en montaña' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-10',
      state: 'colorado',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Colorado\'s Hands-Free Law, what is prohibited for drivers while operating a motor vehicle?',
        es: 'Bajo la Ley de Manos Libres de Colorado, ¿qué está prohibido para los conductores mientras operan un vehículo?',
      },
      options: {
        en: ['Using a hands-free Bluetooth headset (for adults 18+)', 'Holding or manually using a mobile electronic device while driving (drivers under 18 are barred from even hands-free use except emergencies)', 'Listening to AM/FM radio', 'Calling 911 during an emergency'],
        es: ['Usar manos libres Bluetooth (para mayores de 18)', 'Sostener o usar manualmente un dispositivo móvil al conducir (menores de 18 tienen prohibido incluso manos libres salvo emergencias)', 'Escuchar la radio AM/FM', 'Llamar al 911 en emergencia'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Colorado prohibits holding or manually using a cell phone while driving. Adults 18+ may use hands-free accessories; drivers under 18 may not use phones at all except for emergencies.',
        es: 'Colorado prohíbe sostener o manipular el celular al conducir. Mayores de 18 pueden usar manos libres; menores de 18 no pueden usar celular salvo emergencias.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Distracted Driving', es: 'Manual CO · Conducción distraída' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-11',
      state: 'colorado',
      category: 'safety-sharing',
      prompt: {
        en: 'When overtaking a bicyclist on a Colorado road, what minimum clearance distance must a motor vehicle driver give?',
        es: 'Al rebasar a un ciclista en una carretera de Colorado, ¿qué distancia lateral mínima debe dejar el conductor?',
      },
      options: {
        en: ['1 foot', '2 feet', 'At least 3 feet (you may cross a center line if safe to provide 3 feet)', 'At least 10 feet'],
        es: ['1 pie', '2 pies', 'Al menos 3 pies (puedes cruzar la línea central si es seguro para dar 3 pies)', 'Al menos 10 pies'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Colorado law requires at least 3 feet of buffer space between your vehicle (including mirrors) and a bicyclist when passing.',
        es: 'La ley de Colorado exige al menos 3 pies de separación entre tu vehículo (incluyendo espejos) y un ciclista al rebasar.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Bicyclists', es: 'Manual CO · Ciclistas' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-12',
      state: 'colorado',
      category: 'lights-weather',
      prompt: {
        en: 'Under Colorado\'s Traction Law (I-70 mountain corridor and winter alerts), what is required for passenger vehicles?',
        es: 'Bajo la Ley de Tracción de Colorado (corredor de montaña I-70 y alertas invernales), ¿qué se exige a los vehículos de pasajeros?',
      },
      options: {
        en: ['Driving with hazard lights on at all times', 'Any bald tires are permitted if driving under 35 mph', 'Snow chains are required even on dry summer pavement', 'Adequate tire tread (at least 3/16 inch) plus AWD/4WD, winter/M+S tires, or approved traction devices such as chains or autosocks'],
        es: ['Conducir siempre con intermitentes', 'Se permiten llantas lisas a menos de 35 mph', 'Cadenas obligatorias incluso en verano seco', 'Dibujo adecuado (al menos 3/16 de pulgada) más AWD/4WD, llantas invernales/M+S o dispositivos de tracción aprobados'],
      },
      correctIndex: 3,
      explanation: {
        en: 'When Colorado\'s Traction Law is active, motorists must have at least 3/16-inch tire tread and either AWD/4WD, winter or M+S tires, or approved traction devices.',
        es: 'Cuando la Ley de Tracción está activa en Colorado, se requiere al menos 3/16 de pulgada de dibujo y AWD/4WD, llantas de invierno/M+S o cadenas/dispositivos aprobados.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Winter & Mountain Driving', es: 'Manual CO · Manejo invernal y de montaña' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-13',
      state: 'colorado',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Colorado\'s Move Over Law, what must you do when approaching a stationary emergency, tow, utility, or disabled vehicle with hazard lights on?',
        es: 'Bajo la Ley Move Over de Colorado, ¿qué debes hacer al acercarte a un vehículo de emergencia, grúa, servicio o vehículo averiado con luces intermitentes?',
      },
      options: {
        en: ['Move over a lane away from the vehicle if safe; if you cannot move over, slow down to at least 20 mph below the posted limit (or 25 mph max if limit is 40 mph or less)', 'Maintain posted speed in the closest lane', 'Stop completely in the travel lane', 'Honk and accelerate past'],
        es: ['Cambiar a un carril alejado si es seguro; si no puedes, bajar al menos 20 mph por debajo del límite (o máx. 25 mph si el límite es 40 mph o menos)', 'Mantener la velocidad en el carril contiguo', 'Detenerte por completo en tu carril', 'Tocar claxon y acelerar'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Colorado\'s Move Over Law covers emergency, maintenance, and disabled vehicles with flashing hazard lights: move over a lane or reduce speed significantly.',
        es: 'La Ley Move Over de Colorado protege vehículos de emergencia, mantenimiento y averiados con intermitentes: cambia de carril o reduce la velocidad considerablemente.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Move Over Law', es: 'Manual CO · Ley Move Over' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-14',
      state: 'colorado',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Colorado\'s Express Consent Law, what is the penalty for a first-time refusal to submit to a chemical test after a lawful DUI arrest?',
        es: 'Bajo la Ley de Consentimiento Expreso de Colorado, ¿cuál es la sanción por negarse por primera vez a una prueba química tras un arresto legal por DUI?',
      },
      options: {
        en: ['30-day warning only', 'Automatic 1-year driver\'s license revocation and persistent drunk driver designation', 'A $50 fine with no license suspension', 'Only 2 points added to your record'],
        es: ['Solo advertencia de 30 días', 'Revocación automática de la licencia por 1 año y designación de conductor ebrio persistente', 'Multa de $50 sin suspensión', 'Solo 2 puntos en tu historial'],
      },
      correctIndex: 1,
      explanation: {
        en: 'By driving in Colorado you give Express Consent to chemical testing; a first refusal triggers a 1-year revocation and ignition interlock requirements.',
        es: 'Al conducir en Colorado das Consentimiento Expreso a pruebas químicas; negarse por primera vez implica 1 año de revocación y requisitos de alcoholímetro de encendido.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Express Consent Law', es: 'Manual CO · Consentimiento Expreso' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-15',
      state: 'colorado',
      category: 'right-of-way',
      prompt: {
        en: 'When signaling a turn or lane change in Colorado, how far in advance must you signal in urban areas (under 40 mph) versus highways (40 mph or higher)?',
        es: 'Al señalar un giro o cambio de carril en Colorado, ¿con cuánta anticipación debes poner la direccional en zonas urbanas (menos de 40 mph) frente a carreteras (40 mph o más)?',
      },
      options: {
        en: ['25 feet urban; 50 feet highway', '50 feet urban; 100 feet highway', '100 feet urban (under 40 mph); 200 feet on highways 40 mph or higher', '300 feet urban; 500 feet highway'],
        es: ['25 pies urbano; 50 pies carretera', '50 pies urbano; 100 pies carretera', '100 pies urbano (menos de 40 mph); 200 pies en vías de 40 mph o más', '300 pies urbano; 500 pies carretera'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Colorado law requires signaling at least 100 feet before turning in urban areas (under 40 mph) and at least 200 feet in advance when the speed limit is 40 mph or higher.',
        es: 'Colorado exige activar la direccional al menos 100 pies antes en zonas de menos de 40 mph y al menos 200 pies antes en vías de 40 mph o más.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Signaling', es: 'Manual CO · Direccionales' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-16',
      state: 'colorado',
      category: 'lights-weather',
      prompt: {
        en: 'When driving downhill on a steep Colorado mountain grade, what is the safest way to control your speed and prevent brake fade?',
        es: 'Al bajar por una pendiente pronunciada de montaña en Colorado, ¿cuál es la forma más segura de controlar tu velocidad y evitar el sobrecalentamiento de frenos?',
      },
      options: {
        en: ['Shift into neutral and coast', 'Ride the brake pedal continuously all the way down', 'Turn off the engine to save fuel', 'Shift into a lower gear to use engine braking and apply brakes gently in short intervals'],
        es: ['Poner en neutral y dejar rodar el auto', 'Mantener el pedal del freno pisado todo el trayecto', 'Apagar el motor para ahorrar combustible', 'Cambiar a una marcha más baja para usar freno de motor y frenar suavemente en intervalos cortos'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Shifting to a lower gear uses engine compression to control downhill speed and prevents your brakes from overheating and failing.',
        es: 'Bajar a una marcha inferior aprovecha el freno de motor para controlar la velocidad y evita que los frenos se sobrecalienten.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Mountain Driving', es: 'Manual CO · Manejo en montaña' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-17',
      state: 'colorado',
      category: 'teen-rules',
      prompt: {
        en: 'During the first 6 months of a Colorado minor driver\'s license (under 18), how many passengers under age 21 may you carry without a supervising adult?',
        es: 'Durante los primeros 6 meses de una licencia juvenil en Colorado (menor de 18), ¿cuántos pasajeros menores de 21 años puedes llevar sin un adulto supervisor?',
      },
      options: {
        en: ['Zero passengers under 21 (except siblings or medical emergency)', 'Up to 2 passengers under 21', 'Up to 3 passengers under 21', 'Unlimited passengers during daytime'],
        es: ['Cero pasajeros menores de 21 (salvo hermanos o emergencia médica)', 'Hasta 2 pasajeros menores de 21', 'Hasta 3 pasajeros menores de 21', 'Pasajeros ilimitados durante el día'],
      },
      correctIndex: 0,
      explanation: {
        en: 'For the first 6 months, Colorado minor drivers may not carry any passengers under 21 (except siblings or emergencies). For months 6 to 12, only 1 passenger under 21 is permitted.',
        es: 'Durante los primeros 6 meses los conductores juveniles en Colorado no pueden llevar pasajeros menores de 21 (salvo hermanos o emergencias); de los meses 6 a 12 solo 1 pasajero menor de 21.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Minor Passenger Restrictions', es: 'Manual CO · Restricción de pasajeros' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 8 ROAD SIGNS QUESTIONS ---
    {
      id: 'co-18',
      state: 'colorado',
      category: 'signs',
      signCode: 'steep-hill',
      prompt: {
        en: 'What does a yellow diamond sign showing a truck tilted downward on a black triangle warn you about?',
        es: '¿Qué advierte una señal amarilla en rombo con un camión inclinado hacia abajo sobre un triángulo negro?',
      },
      options: {
        en: ['Truck weigh station ahead', 'Steep downhill grade ahead; check brakes, shift to a lower gear, and watch for slow trucks', 'Low bridge clearance ahead', 'Trucks prohibited'],
        es: ['Estación de pesaje de camiones adelante', 'Pendiente descendente pronunciada adelante; revisa frenos, baja de marcha y vigila camiones lentos', 'Puente bajo adelante', 'Camiones prohibidos'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Common across Colorado mountain passes, the STEEP GRADE sign warns of a steep descent; shift into a lower gear to protect your brakes.',
        es: 'Muy común en pasos de montaña de Colorado, la señal de PENDIENTE PRONUNCIADA advierte bajar de marcha para proteger los frenos.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Warning Signs', es: 'Manual CO · Señales de advertencia' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-19',
      state: 'colorado',
      category: 'signs',
      signCode: 'winding-road',
      prompt: {
        en: 'What does a yellow diamond sign displaying a black S-shaped curved arrow indicate?',
        es: '¿Qué indica una señal amarilla en rombo con una flecha negra curva en forma de S?',
      },
      options: {
        en: ['Slippery pavement ahead', 'U-turn permitted ahead', 'Winding road ahead (a series of three or more curves); reduce speed and stay in your lane', 'Detour to the left'],
        es: ['Pavimento resbaladizo adelante', 'Giro en U permitido adelante', 'Camino sinuoso adelante (serie de tres o más curvas); reduce velocidad y mantente en tu carril', 'Desvío a la izquierda'],
      },
      correctIndex: 2,
      explanation: {
        en: 'A WINDING ROAD warning sign alerts you to a series of curves ahead; slow down before entering the first curve and avoid passing.',
        es: 'La señal de CAMINO SINUOSO advierte una serie de curvas seguidas; reduce velocidad antes de entrar y evita rebasar.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Warning Signs', es: 'Manual CO · Señales de advertencia' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-20',
      state: 'colorado',
      category: 'signs',
      signCode: 'no-left-turn',
      prompt: {
        en: 'What does a white square sign showing a left-pointing arrow inside a red circle with a slash mean?',
        es: '¿Qué significa una señal cuadrada blanca con una flecha hacia la izquierda dentro de un círculo rojo tachado?',
      },
      options: {
        en: ['Left lane must turn left', 'Left turn yield on green', 'One-way traffic to the left', 'Left turns are prohibited at this intersection'],
        es: ['El carril izquierdo debe girar', 'Cede el paso al girar a la izquierda en verde', 'Tráfico de un sentido a la izquierda', 'Prohibido girar a la izquierda en esta intersección'],
      },
      correctIndex: 3,
      explanation: {
        en: 'This regulatory sign strictly prohibits turning left at the intersection where it is posted.',
        es: 'Esta señal reglamentaria prohíbe girar a la izquierda en la intersección donde está instalada.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Regulatory Signs', es: 'Manual CO · Señales reglamentarias' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-21',
      state: 'colorado',
      category: 'signs',
      signCode: 'no-right-turn',
      prompt: {
        en: 'What does a white square sign showing a right-pointing arrow inside a red circle with a diagonal slash mean?',
        es: '¿Qué significa una señal cuadrada blanca con una flecha hacia la derecha dentro de un círculo rojo con barra diagonal?',
      },
      options: {
        en: ['Right turns are prohibited at this intersection', 'Right turn on red allowed', 'Right lane ends ahead', 'Curve to the right ahead'],
        es: ['Prohibido girar a la derecha en esta intersección', 'Se permite girar a la derecha en rojo', 'El carril derecho termina adelante', 'Curva a la derecha adelante'],
      },
      correctIndex: 0,
      explanation: {
        en: 'A red circle and slash over a right-turn arrow prohibits making a right turn at that location.',
        es: 'El círculo rojo con barra sobre una flecha a la derecha prohíbe girar a la derecha en ese punto.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Regulatory Signs', es: 'Manual CO · Señales reglamentarias' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-22',
      state: 'colorado',
      category: 'signs',
      signCode: 'interstate-shield',
      prompt: {
        en: 'What does a red, white, and blue shield-shaped route sign identify?',
        es: '¿Qué identifica una señal en forma de escudo de colores rojo, blanco y azul?',
      },
      options: {
        en: ['County road', 'An Interstate highway route (such as I-70 or I-25)', 'State park entrance', 'Local toll bridge only'],
        es: ['Camino del condado', 'Una autopista Interestatal (como I-70 o I-25)', 'Entrada a parque estatal', 'Solo puente de peaje local'],
      },
      correctIndex: 1,
      explanation: {
        en: 'The red, white, and blue shield marks an Interstate Highway. Even numbers generally run east-west (like I-70) and odd numbers run north-south (like I-25).',
        es: 'El escudo rojo, blanco y azul identifica una autopista Interestatal. Los números pares suelen ir este-oeste (I-70) y los impares norte-sur (I-25).',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Guide Signs', es: 'Manual CO · Señales de guía' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-23',
      state: 'colorado',
      category: 'signs',
      signCode: 'recreation-park',
      prompt: {
        en: 'What type of destination do brown rectangular guide signs with white lettering indicate in Colorado?',
        es: '¿Qué tipo de destino indican las señales rectangulares marrones con letras blancas en Colorado?',
      },
      options: {
        en: ['Highway construction detours', 'Motorist gas and food services', 'Public recreation areas, state or national parks, and scenic or cultural sites', 'Emergency hospitals'],
        es: ['Desvíos por obra vial', 'Gasolineras y comida', 'Áreas públicas de recreación, parques estatales o nacionales y sitios escénicos o culturales', 'Hospitales de emergencia'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Brown guide signs direct travelers to parks, campgrounds, scenic overlooks, and historic or recreational areas.',
        es: 'Las señales marrones guían hacia parques, áreas recreativas, miradores escénicos y sitios históricos o culturales.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Guide Signs', es: 'Manual CO · Señales de guía' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-24',
      state: 'colorado',
      category: 'signs',
      signCode: 'school-zone',
      prompt: {
        en: 'When you see a five-sided (pentagon) fluorescent yellow-green sign with two walking figures, what must you do?',
        es: 'Cuando ves una señal pentagonal (cinco lados) verde-amarillo fluorescente con dos siluetas caminando, ¿qué debes hacer?',
      },
      options: {
        en: ['Honk to alert students', 'Maintain highway speed unless a bus is parked', 'Pass slower cars on the right', 'Slow down to the posted school zone speed limit and watch carefully for children crossing'],
        es: ['Tocar el claxon para avisar a estudiantes', 'Mantener velocidad salvo que haya autobús', 'Rebasar autos lentos por la derecha', 'Reducir al límite de zona escolar y vigilar cuidadosamente a los niños que cruzan'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Pentagon signs mark school zones and school crossings; slow down immediately, obey crossing guards, and note that fines double in active Colorado school zones.',
        es: 'Las señales pentagonales indican zonas y cruces escolares; reduce velocidad de inmediato y recuerda que las multas se duplican en zonas escolares activas.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · School Signs', es: 'Manual CO · Señales escolares' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'co-25',
      state: 'colorado',
      category: 'signs',
      signCode: 'railroad-advance',
      prompt: {
        en: 'At a railroad crossing marked by warning signs and flashing red lights in Colorado, how far from the nearest rail must you stop?',
        es: 'En un cruce ferroviario con señales y luces rojas intermitentes en Colorado, ¿entre qué distancias del riel más cercano debes detenerte?',
      },
      options: {
        en: ['Between 15 and 50 feet from the nearest rail', 'Within 5 feet of the rail', 'At least 100 feet away', 'Directly under the crossing gate'],
        es: ['Entre 15 y 50 pies del riel más cercano', 'A menos de 5 pies del riel', 'Al menos a 100 pies', 'Justo debajo de la barrera'],
      },
      correctIndex: 0,
      explanation: {
        en: 'When stopping for an approaching train or active railroad signal in Colorado, stop not less than 15 feet and not more than 50 feet from the nearest rail.',
        es: 'Cuando debes detenerte por un tren o señal ferroviaria activa en Colorado, detente a no menos de 15 pies y no más de 50 pies del riel más cercano.',
      },
      manualYear: 2026,
      manualSection: { en: 'CO Handbook · Railroad Crossings', es: 'Manual CO · Cruces ferroviarios' },
      sourceUrl: { en: CO_MANUAL_URL, es: CO_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
