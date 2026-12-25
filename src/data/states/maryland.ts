import type { StateExamSpec } from '../../types/permit';

const MD_MANUAL_URL = 'https://mva.maryland.gov/Pages/Maryland-Drivers-Manual.aspx';
const MD_PORTAL_URL = 'https://mva.maryland.gov/drivers/pages/rookie-driver-general-learners.aspx';
const VERIFIED = '2026-12-25';

export const MARYLAND_SPEC: StateExamSpec = {
  slug: 'maryland',
  stateCode: 'MD',
  stateName: { en: 'Maryland', es: 'Maryland' },
  agencyName: {
    en: 'Maryland Motor Vehicle Administration',
    es: 'Administración de Vehículos Motorizados de Maryland (MDOT MVA)',
  },
  agencyAcronym: 'MDOT MVA',
  officialPortalUrl: MD_PORTAL_URL,
  officialHandbookUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Maryland Driver\'s Manual (mva.maryland.gov)',
    es: 'Manual del Conductor de Maryland (mva.maryland.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 25,
  passingScorePercent: 88,
  passingScoreLabel: {
    en: '22/25 (88%)',
    es: '22/25 (88%)',
  },
  minCorrectCount: 22,
  maxMissesAllowed: 3,
  examPresets: [
    {
      id: 'md-official',
      label: { en: 'Official 25 (22/25 · 88%)', es: 'Oficial 25 (22/25 · 88%)' },
      totalQuestions: 25,
      minCorrect: 22,
      signsCount: 8,
    },
  ],
  languagesNote: {
    en: 'MDOT MVA publishes the Maryland Driver\'s Manual in English and Spanish and administers the 25-question knowledge exam (20-minute time limit) in English, Spanish, and other approved languages.',
    es: 'MDOT MVA publica el Manual del Conductor de Maryland en inglés y español y aplica el examen de conocimientos de 25 preguntas (límite de 20 minutos) en inglés, español y otros idiomas.',
  },
  summary: {
    en: 'Strict 25-question Maryland Rookie Driver learner\'s permit bank aligned with mva.maryland.gov: 88% passing score (22/25 in 20 minutes, max 3 misses), 0.07% DWI / 0.08% DUI thresholds, school bus flashing amber/red rules, and 60-hour Rookie Driver practice requirements.',
    es: 'Banco exigente de 25 preguntas para el permiso Rookie Driver de Maryland según mva.maryland.gov: 88% para aprobar (22/25 en 20 minutos, máx. 3 fallos), límites 0.07% DWI / 0.08% DUI, reglas de autobús escolar y 60 horas de práctica.',
  },
  examFacts: [
    {
      label: { en: 'Official format', es: 'Formato oficial' },
      value: { en: '25 questions (20-minute limit)', es: '25 preguntas (límite de 20 min)' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '88% (22/25, max 3 misses)', es: '88% (22/25, máx. 3 fallos)' },
    },
    {
      label: { en: 'Fire hydrant rule', es: 'Distancia a hidrantes' },
      value: { en: '15 feet minimum', es: 'Mínimo 15 pies' },
    },
    {
      label: { en: 'Rookie Driver permit', es: 'Permiso Rookie Driver' },
      value: { en: '15 yrs 9 mos (hold 9 mos, 60 hrs)', es: '15 años 9 meses (9 meses, 60 h)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Strict 88% passing mark', es: 'Puntaje estricto del 88%' },
      rule: {
        en: 'You must answer at least 22 of 25 questions correctly (88%) within 20 minutes; missing 4 questions fails the exam.',
        es: 'Debes responder al menos 22 de 25 preguntas correctamente (88%) en 20 minutos; 4 errores reprueban el examen.',
      },
      section: 'MD Manual · Knowledge Test',
    },
    {
      topic: { en: 'Speed limits & parking', es: 'Velocidades y estacionamiento' },
      rule: {
        en: '15 mph alleys · 30 mph business/residential · 50 mph undivided highways · 55 mph divided expressways · 65 to 70 mph interstates. Parking: 15 ft hydrant, 20 ft crosswalk, 30 ft stop sign/signal, 50 ft railroad.',
        es: '15 mph callejones · 30 mph residencial/comercial · 50 mph carreteras sin dividir · 55 mph autopistas divididas · 65 a 70 mph interestatales. Estacionar: 15 pies hidrante, 20 cruce peatonal, 30 alto, 50 tren.',
      },
      section: 'MD Manual · Speed & Parking',
    },
    {
      topic: { en: 'DUI, DWI & Under-21 BAC', es: 'DUI, DWI y menores de 21' },
      rule: {
        en: '0.08% BAC is DUI; 0.07% BAC is DWI (Driving While Impaired); under-21 limit is 0.02% BAC.',
        es: '0.08% BAC es DUI; 0.07% BAC es DWI (conducir incapacitado); menores de 21: 0.02% BAC.',
      },
      section: 'MD Manual · Alcohol & Drugs',
    },
    {
      topic: { en: 'Rookie Driver GDL', es: 'Programa Rookie Driver' },
      rule: {
        en: 'Learner\'s permit starts at 15 years, 9 months. Hold for at least 9 months with a clean record and log 60 hours of supervised driving (including 10 hours at night).',
        es: 'Permiso desde 15 años y 9 meses. Mantener al menos 9 meses sin infracciones y completar 60 horas supervisadas (10 nocturnas).',
      },
      section: 'MD Manual · Rookie Driver',
    },
  ],
  guideParagraphs: {
    en: [
      'Maryland\'s MDOT MVA knowledge exam has one of the strictest passing standards in the United States: you must score 88% (22 correct out of 25 questions) within a 20-minute time limit, allowing at most 3 misses.',
      'Be ready for Maryland-specific rules: 0.07% BAC triggers DWI while 0.08% triggers DUI (0.02% under 21), school buses flash yellow lights 100 to 300 feet before stopping and require both directions to stop on red unless separated by a physical median, and Rookie Driver permit holders start at 15 years, 9 months and must log 60 hours of supervised driving.',
    ],
    es: [
      'El examen de conocimientos del MDOT MVA de Maryland tiene uno de los puntajes más estrictos de EE. UU.: debes obtener 88% (22 aciertos de 25 preguntas) en un límite de 20 minutos, permitiendo como máximo 3 fallos.',
      'Domina las reglas propias de Maryland: 0.07% BAC es DWI y 0.08% es DUI (0.02% menores de 21), los autobuses escolares encienden luces amarillas 100 a 300 pies antes de parar y exigen alto en ambos sentidos con luces rojas salvo mediana física, y el permiso Rookie Driver inicia a los 15 años y 9 meses con 60 horas de práctica.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions can you miss on the Maryland MVA learner\'s permit test?',
        es: '¿Cuántas preguntas puedes fallar en el examen de permiso del MVA de Maryland?',
      },
      a: {
        en: 'Only 3 questions out of 25. You must get at least 22 correct (88%) within 20 minutes to pass.',
        es: 'Solo 3 preguntas de 25. Debes acertar al menos 22 (88%) en 20 minutos para aprobar.',
      },
    },
    {
      q: {
        en: 'What is the difference between DWI and DUI in Maryland?',
        es: '¿Cuál es la diferencia entre DWI y DUI en Maryland?',
      },
      a: {
        en: 'In Maryland, a BAC of 0.07% is Driving While Impaired (DWI), while 0.08% or higher is Driving Under the Influence (DUI). Drivers under 21 violate alcohol restrictions at 0.02% BAC.',
        es: 'En Maryland, 0.07% BAC corresponde a DWI (conducir incapacitado) y 0.08% o más a DUI (bajo la influencia). Menores de 21 infringen la ley desde 0.02% BAC.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added 25-question bilingual Maryland Rookie Driver bank verified against the Maryland Driver\'s Manual (mva.maryland.gov).',
        es: 'Agregado banco bilingüe de 25 preguntas de Maryland verificado con el Manual del Conductor de MDOT MVA.',
      },
    },
  ],
  questions: [
    {
      id: 'md-01',
      state: 'maryland',
      category: 'parking',
      prompt: {
        en: 'Under Maryland law, what are the minimum distances you must park away from a fire hydrant, a crosswalk, a stop sign/signal, and a railroad crossing?',
        es: 'Según la ley de Maryland, ¿cuáles son las distancias mínimas para estacionarte respecto a un hidrante, cruce peatonal, señal de alto/semáforo y cruce ferroviario?',
      },
      options: {
        en: ['15 ft hydrant, 20 ft crosswalk, 30 ft stop sign/signal, 50 ft railroad', '10 ft hydrant, 15 ft crosswalk, 20 ft stop sign, 30 ft railroad', '20 ft hydrant, 25 ft crosswalk, 40 ft stop sign, 60 ft railroad', '5 ft hydrant, 10 ft crosswalk, 15 ft stop sign, 25 ft railroad'],
        es: ['15 pies hidrante, 20 cruce peatonal, 30 señal de alto/semáforo, 50 cruce ferroviario', '10 pies hidrante, 15 cruce peatonal, 20 alto, 30 tren', '20 pies hidrante, 25 cruce peatonal, 40 alto, 60 tren', '5 pies hidrante, 10 cruce peatonal, 15 alto, 25 tren'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Maryland prohibits parking within 15 ft of a fire hydrant, 20 ft of a crosswalk at an intersection, 30 ft of a stop sign or traffic signal, and 50 ft of a railroad crossing.',
        es: 'Maryland prohíbe estacionarse a menos de 15 pies de un hidrante, 20 pies de un cruce peatonal, 30 pies de un alto o semáforo y 50 pies de un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Parking Rules', es: 'Manual MD · Estacionamiento' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-02',
      state: 'maryland',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the maximum speed limit in alleys and in business or residential districts in Maryland?',
        es: 'Salvo señal contraria, ¿cuál es el límite máximo de velocidad en callejones y en distritos comerciales o residenciales en Maryland?',
      },
      options: {
        en: ['10 mph alleys; 25 mph residential', '15 mph alleys; 30 mph business or residential', '20 mph alleys; 35 mph residential', '25 mph alleys; 40 mph business'],
        es: ['10 mph callejones; 25 mph residencial', '15 mph callejones; 30 mph comercial o residencial', '20 mph callejones; 35 mph residencial', '25 mph callejones; 40 mph comercial'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Maryland sets default limits of 15 mph in alleys and 30 mph in business or residential districts.',
        es: 'Maryland establece límites predeterminados de 15 mph en callejones y 30 mph en zonas comerciales o residenciales.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Speed Limits', es: 'Manual MD · Límites de velocidad' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-03',
      state: 'maryland',
      category: 'speed-limits',
      prompt: {
        en: 'In Maryland, what are the standard speed limits on undivided highways, divided expressways, and posted rural interstates?',
        es: 'En Maryland, ¿cuáles son los límites estándar en carreteras sin dividir, autopistas divididas e interestatales rurales señalizadas?',
      },
      options: {
        en: ['40 mph undivided, 50 mph divided, 60 mph interstate', '45 mph undivided, 55 mph divided, 60 mph interstate', '50 mph undivided, 55 mph divided expressways, 65 to 70 mph interstates', '55 mph undivided, 65 mph divided, 80 mph interstate'],
        es: ['40 mph sin dividir, 50 mph dividida, 60 mph interestatal', '45 mph sin dividir, 55 mph dividida, 60 mph interestatal', '50 mph sin dividir, 55 mph autopistas divididas, 65 a 70 mph interestatales', '55 mph sin dividir, 65 mph dividida, 80 mph interestatal'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Maryland highways default to 50 mph on undivided roads, 55 mph on divided expressways, and up to 65 or 70 mph on posted interstates.',
        es: 'En Maryland los límites son 50 mph en carreteras sin dividir, 55 mph en autopistas divididas y 65 a 70 mph en interestatales señalizadas.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Speed Limits', es: 'Manual MD · Límites de velocidad' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-04',
      state: 'maryland',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Maryland law, what BAC levels correspond to DWI (Driving While Impaired), DUI (Driving Under the Influence), and Under-21 alcohol violations?',
        es: 'Según la ley de Maryland, ¿qué niveles de BAC corresponden a DWI, DUI y violaciones de alcohol para menores de 21 años?',
      },
      options: {
        en: ['0.05% DWI, 0.08% DUI, 0.04% under 21', '0.06% DWI, 0.10% DUI, 0.02% under 21', '0.08% DWI, 0.12% DUI, 0.05% under 21', '0.07% DWI, 0.08% DUI, 0.02% under 21'],
        es: ['0.05% DWI, 0.08% DUI, 0.04% menores de 21', '0.06% DWI, 0.10% DUI, 0.02% menores de 21', '0.08% DWI, 0.12% DUI, 0.05% menores de 21', '0.07% DWI, 0.08% DUI, 0.02% menores de 21'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Maryland charges DWI at 0.07% BAC, DUI at 0.08% BAC or higher, and enforces a 0.02% BAC restriction for drivers under age 21.',
        es: 'Maryland aplica DWI a partir de 0.07% BAC, DUI desde 0.08% BAC y un límite de 0.02% BAC para conductores menores de 21 años.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Alcohol & Drugs', es: 'Manual MD · Alcohol y drogas' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-05',
      state: 'maryland',
      category: 'safety-sharing',
      prompt: {
        en: 'In Maryland, how far before stopping does a school bus activate its alternating flashing yellow lights, and when must drivers stop?',
        es: 'En Maryland, ¿a qué distancia antes de detenerse enciende un autobús escolar sus luces amarillas intermitentes y cuándo deben detenerse los conductores?',
      },
      options: {
        en: ['Yellow lights flash 100 to 300 feet before stopping; when red lights flash, both directions must stop at least 20 feet away unless separated by a physical median/barrier', 'Yellow lights flash 50 feet before stopping; only same direction stops', 'Yellow lights flash 500 feet before stopping; oncoming traffic never stops', 'School buses only use red lights in Maryland'],
        es: ['Luces amarillas 100 a 300 pies antes; con luces rojas ambos sentidos paran al menos a 20 pies salvo mediana o barrera física', 'Luces amarillas 50 pies antes; solo para el mismo sentido', 'Luces amarillas 500 pies antes; el sentido opuesto nunca para', 'En Maryland los autobuses solo usan luces rojas'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Maryland school buses flash yellow lights 100 to 300 feet before a stop to warn traffic. When flashing red lights activate, both directions must stop at least 20 feet away unless separated by a physical median or barrier.',
        es: 'Los autobuses escolares en Maryland encienden luces amarillas de 100 a 300 pies antes de parar. Con luces rojas ambos sentidos deben detenerse al menos a 20 pies salvo mediana física.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · School Buses', es: 'Manual MD · Autobuses escolares' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-06',
      state: 'maryland',
      category: 'teen-rules',
      prompt: {
        en: 'What is the minimum age to obtain a Maryland Rookie Driver learner\'s permit, and how long must a teen under 18 hold it before applying for a provisional license?',
        es: '¿Cuál es la edad mínima para el permiso de aprendiz Rookie Driver en Maryland y cuánto tiempo debe mantenerlo un menor de 18 años antes de la licencia provisional?',
      },
      options: {
        en: ['15 years old; hold for 6 months', '15 years and 9 months; hold for at least 9 months conviction-free', '16 years old; hold for 12 months', '15 years and 6 months; hold for 3 months'],
        es: ['15 años; mantener 6 meses', '15 años y 9 meses; mantener al menos 9 meses sin infracciones', '16 años; mantener 12 meses', '15 años y 6 meses; mantener 3 meses'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Maryland\'s Rookie Driver program allows teens to apply for a learner\'s permit at 15 years and 9 months and requires holding it for at least 9 months with a clean record.',
        es: 'El programa Rookie Driver de Maryland permite solicitar el permiso a los 15 años y 9 meses y exige mantenerlo al menos 9 meses sin infracciones.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Rookie Driver Program', es: 'Manual MD · Programa Rookie Driver' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-07',
      state: 'maryland',
      category: 'teen-rules',
      prompt: {
        en: 'How many supervised practice hours must a Maryland Rookie Driver under age 25 log with a qualified supervising driver (21+ with 3+ years experience)?',
        es: '¿Cuántas horas de práctica supervisada debe registrar un aprendiz Rookie Driver menor de 25 años en Maryland con un supervisor calificado (21+ con 3+ años de licencia)?',
      },
      options: {
        en: ['30 hours (5 at night)', '40 hours (10 at night)', '60 hours (including at least 10 hours at night)', '50 hours (no night requirement)'],
        es: ['30 horas (5 nocturnas)', '40 horas (10 nocturnas)', '60 horas (incluyendo al menos 10 horas nocturnas)', '50 horas (sin requisito nocturno)'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Applicants under 25 in Maryland must complete and log 60 hours of supervised practice driving, including at least 10 hours at night.',
        es: 'Los solicitantes menores de 25 años en Maryland deben completar y registrar 60 horas de práctica supervisada, incluyendo al menos 10 horas nocturnas.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Rookie Driver Practice Log', es: 'Manual MD · Registro de práctica' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-08',
      state: 'maryland',
      category: 'teen-rules',
      prompt: {
        en: 'During the first 5 months (151 days) of a Maryland provisional license, what passenger rule applies to drivers under 18?',
        es: 'Durante los primeros 5 meses (151 días) de una licencia provisional en Maryland, ¿qué restricción de pasajeros aplica a menores de 18 años?',
      },
      options: {
        en: ['Up to 2 non-family passengers under 18 are allowed', 'Only one passenger under 18 is allowed', 'Passengers under 18 are allowed during daytime only', 'No passengers under 18 (except immediate family) unless accompanied by a licensed adult 21+ with 3+ years experience'],
        es: ['Se permiten hasta 2 pasajeros menores de 18 no familiares', 'Solo se permite un pasajero menor de 18', 'Se permiten menores de 18 solo de día', 'Ningún pasajero menor de 18 (salvo familia inmediata) sin adulto de 21+ con 3+ años de licencia'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Provisional license holders under 18 cannot carry non-family passengers under 18 for the first 151 days unless supervised by a licensed adult 21+ with at least 3 years of driving experience.',
        es: 'Los conductores provisionales menores de 18 no pueden llevar pasajeros menores de 18 (salvo familia inmediata) durante los primeros 151 días sin un supervisor adulto calificado.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Provisional License Restrictions', es: 'Manual MD · Restricciones provisionales' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-09',
      state: 'maryland',
      category: 'lights-weather',
      prompt: {
        en: 'Under Maryland law, when must your headlights be turned on during the day?',
        es: 'Según la ley de Maryland, ¿cuándo debes encender las luces delanteras durante el día?',
      },
      options: {
        en: ['Whenever windshield wipers are in continuous use due to rain, snow, or mist, or when visibility is less than 1,000 feet', 'Only inside highway tunnels', 'Only when visibility is under 100 feet', 'Daytime headlight use is optional in Maryland'],
        es: ['Siempre que uses los limpiaparabrisas de forma continua por lluvia, nieve o neblina, o con visibilidad menor a 1,000 pies', 'Solo dentro de túneles', 'Solo con visibilidad menor a 100 pies', 'El uso diurno de luces es opcional en Maryland'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Maryland requires headlights from sunset to sunrise, whenever windshield wipers are operating continuously due to weather, and whenever visibility is under 1,000 feet.',
        es: 'Maryland exige luces desde el atardecer hasta el amanecer, cuando los limpiaparabrisas funcionan de forma continua por clima y cuando la visibilidad es menor a 1,000 pies.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Headlight Law', es: 'Manual MD · Uso de luces delanteras' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-10',
      state: 'maryland',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Maryland\'s expanded Move Over Law, what must drivers do when approaching ANY stopped vehicle displaying hazard warning lights, road flares, or caution signals?',
        es: 'Bajo la Ley Move Over ampliada de Maryland, ¿qué debes hacer al acercarte a CUALQUIER vehículo detenido con luces de emergencia, bengalas o señales de precaución?',
      },
      options: {
        en: ['Maintain speed and honk', 'Move over into an available non-adjacent lane if safe, or slow to a reasonable and prudent speed', 'Stop completely in the travel lane', 'Flash your high beams repeatedly'],
        es: ['Mantener velocidad y tocar claxon', 'Cambiarte a un carril disponible alejado si es seguro, o reducir a una velocidad prudente', 'Detenerte por completo en tu carril', 'Parpadear las luces altas repetidamente'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Maryland\'s Move Over Law protects not only emergency, tow, and utility vehicles, but any stopped vehicle displaying hazard warning lights or caution signals.',
        es: 'La Ley Move Over de Maryland protege tanto a vehículos de emergencia y servicio como a cualquier vehículo detenido con luces intermitentes o señales de advertencia.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Move Over Law', es: 'Manual MD · Ley Move Over' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-11',
      state: 'maryland',
      category: 'safety-sharing',
      prompt: {
        en: 'When passing a bicycle on a Maryland roadway, what minimum clearance distance must a motor vehicle driver leave?',
        es: 'Al rebasar una bicicleta en una carretera de Maryland, ¿qué distancia mínima lateral debe dejar el conductor?',
      },
      options: {
        en: ['1 foot', '2 feet', 'At least 3 feet', 'At least 8 feet'],
        es: ['1 pie', '2 pies', 'Al menos 3 pies', 'Al menos 8 pies'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Maryland law requires drivers to maintain at least 3 feet of clearance when passing a bicyclist or motor scooter.',
        es: 'La ley de Maryland exige dejar al menos 3 pies de distancia lateral al rebasar a un ciclista o motoneta.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Sharing the Road with Bicycles', es: 'Manual MD · Ciclistas' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-12',
      state: 'maryland',
      category: 'safety-sharing',
      prompt: {
        en: 'What does Maryland law say about using a handheld cell phone or texting while driving?',
        es: '¿Qué establece la ley de Maryland sobre usar un celular en la mano o enviar mensajes de texto al conducir?',
      },
      options: {
        en: ['Allowed while stopped at traffic lights', 'Allowed for drivers over 21 on local streets', 'Texting is allowed under 25 mph', 'Handheld phone calls and texting are prohibited for all drivers; drivers under 18 cannot use any mobile device, even hands-free'],
        es: ['Permitido al detenerse en semáforos', 'Permitido para mayores de 21 en calles locales', 'Textear se permite a menos de 25 mph', 'Llamadas con el teléfono en la mano y mensajes están prohibidos para todos; menores de 18 no pueden usar celular ni en manos libres'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Maryland bans handheld cell phone use and texting for all drivers, and prohibits drivers under 18 from using wireless devices even in hands-free mode (except 911 emergencies).',
        es: 'Maryland prohíbe el celular en mano y los mensajes para todos, y prohíbe a menores de 18 usar dispositivos inalámbricos incluso en manos libres (salvo emergencias 911).',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Distracted Driving', es: 'Manual MD · Conducción distraída' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-13',
      state: 'maryland',
      category: 'right-of-way',
      prompt: {
        en: 'In Maryland, what must you do when a pedestrian is in a marked or unmarked crosswalk on your half of the roadway?',
        es: 'En Maryland, ¿qué debes hacer cuando un peatón está en un cruce peatonal marcado o no marcado en tu mitad de la vía?',
      },
      options: {
        en: ['Come to a complete stop and remain stopped until the pedestrian has cleared your lane', 'Slow down and steer around the pedestrian', 'Honk to warn the pedestrian to hurry', 'Yield only if a crossing guard is present'],
        es: ['Detenerte por completo y permanecer detenido hasta que el peatón despeje tu carril', 'Reducir velocidad y rodear al peatón', 'Tocar claxon para que se apure', 'Ceder el paso solo si hay guardia escolar'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Maryland law requires drivers to come to a full stop (not merely slow down) for pedestrians in a crosswalk on their half of the roadway.',
        es: 'La ley de Maryland exige detenerse por completo (no solo bajar la velocidad) ante peatones en un cruce peatonal en tu mitad de la vía.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Pedestrians', es: 'Manual MD · Peatones' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-14',
      state: 'maryland',
      category: 'right-of-way',
      prompt: {
        en: 'What does a flashing red traffic signal mean at a Maryland intersection?',
        es: '¿Qué significa un semáforo con luz roja intermitente en una intersección de Maryland?',
      },
      options: {
        en: ['Slow down and proceed with caution without stopping', 'Come to a complete stop, yield to cross traffic and pedestrians, and proceed only when safe', 'The intersection is closed', 'You have the right-of-way over all cross traffic'],
        es: ['Reducir velocidad y seguir sin detenerte', 'Hacer alto total, ceder el paso a tráfico cruzado y peatones, y avanzar solo cuando sea seguro', 'La intersección está cerrada', 'Tienes prioridad sobre todo el tráfico cruzado'],
      },
      correctIndex: 1,
      explanation: {
        en: 'A flashing red signal has the exact same meaning as a STOP sign: stop completely and yield before entering.',
        es: 'Una luz roja intermitente equivale exactamente a una señal de ALTO: detente por completo y cede el paso antes de avanzar.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Traffic Signals', es: 'Manual MD · Semáforos' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-15',
      state: 'maryland',
      category: 'right-of-way',
      prompt: {
        en: 'In Maryland, when turning right at a steady red traffic signal, what must you do first?',
        es: 'En Maryland, al girar a la derecha con luz roja fija, ¿qué debes hacer primero?',
      },
      options: {
        en: ['Roll through at 10 mph if no cars are visible', 'Wait for the green arrow in every case', 'Come to a complete stop, check for a "No Turn on Red" sign, and yield to all pedestrians and cross traffic', 'Sound your horn before turning'],
        es: ['Cruzar a 10 mph si no ves autos', 'Esperar siempre la flecha verde', 'Hacer alto total, verificar que no haya señal de "No Turn on Red" y ceder el paso a peatones y tráfico', 'Tocar el claxon antes de girar'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Right turn on red is permitted in Maryland after a complete stop and yielding to pedestrians and vehicles, unless prohibited by a sign.',
        es: 'Girar a la derecha en rojo está permitido en Maryland tras alto total y cediendo el paso a peatones y vehículos, salvo señal que lo prohíba.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Traffic Signals', es: 'Manual MD · Semáforos' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-16',
      state: 'maryland',
      category: 'parking',
      prompt: {
        en: 'When parking uphill on a Maryland street WITH a curb, which way should you turn your front wheels?',
        es: 'Al estacionarte cuesta arriba en una calle de Maryland CON acera (banqueta), ¿hacia dónde debes girar las ruedas delanteras?',
      },
      options: {
        en: ['Toward the curb (right)', 'Straight ahead', 'Either direction is fine if the parking brake is set', 'Away from the curb (left), so the back of the front tire rests against the curb if the car rolls'],
        es: ['Hacia la acera (derecha)', 'Rectas hacia adelante', 'Cualquier dirección sirve si pones freno de mano', 'Lejos de la acera (izquierda), para que la llanta se trabe contra la acera si el auto rueda'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Remember "Up, Up, and Away": uphill with a curb, turn wheels away from the curb (left). Downhill (with or without curb) or uphill without a curb, turn wheels right.',
        es: 'Cuesta arriba con acera, gira las ruedas hacia afuera (izquierda) para que la acera frene el vehículo si retrocede.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Hill Parking', es: 'Manual MD · Estacionamiento en pendiente' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-17',
      state: 'maryland',
      category: 'safety-sharing',
      prompt: {
        en: 'How many seconds of minimum following distance does the Maryland Driver\'s Manual recommend under ideal dry conditions?',
        es: '¿Cuántos segundos de distancia mínima de seguimiento recomienda el Manual del Conductor de Maryland en condiciones secas ideales?',
      },
      options: {
        en: ['At least 3 to 4 seconds', '1 second', '2 car lengths regardless of speed', '10 seconds on city streets'],
        es: ['Al menos 3 a 4 segundos', '1 segundo', '2 autos de distancia sin importar la velocidad', '10 segundos en calles de ciudad'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Maryland recommends at least a 3- to 4-second following distance on dry roads, increasing to 5+ seconds in bad weather or behind large trucks.',
        es: 'Maryland recomienda al menos 3 a 4 segundos en pavimento seco y aumentar en mal clima o detrás de camiones grandes.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Space Management', es: 'Manual MD · Manejo del espacio' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 8 ROAD SIGNS QUESTIONS ---
    {
      id: 'md-18',
      state: 'maryland',
      category: 'signs',
      signCode: 'signal-ahead',
      prompt: {
        en: 'What does a yellow diamond sign depicting a vertical red-yellow-green traffic light warn you about?',
        es: '¿Qué advierte una señal amarilla en forma de rombo con un semáforo vertical rojo-amarillo-verde?',
      },
      options: {
        en: ['Railroad crossing signal ahead', 'Traffic control signal ahead; be prepared to slow down or stop', 'School zone ends', 'Emergency vehicles entering'],
        es: ['Señal de tren adelante', 'Semáforo de control de tráfico adelante; prepárate para frenar o detenerte', 'Fin de zona escolar', 'Entrada de vehículos de emergencia'],
      },
      correctIndex: 1,
      explanation: {
        en: 'The SIGNAL AHEAD sign warns that a traffic light is coming up around a bend, over a hill, or after a high-speed stretch.',
        es: 'La señal de SEMÁFORO ADELANTE advierte que hay un semáforo próximo tras una curva, colina o tramo rápido.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Warning Signs', es: 'Manual MD · Señales de advertencia' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-19',
      state: 'maryland',
      category: 'signs',
      signCode: 'two-way-traffic',
      prompt: {
        en: 'What does a yellow diamond sign showing one arrow pointing up and one arrow pointing down side-by-side mean?',
        es: '¿Qué significa una señal amarilla en rombo con una flecha hacia arriba y otra hacia abajo una junto a la otra?',
      },
      options: {
        en: ['Passing lane ahead', 'One-way street ahead', 'Two-way traffic ahead; stay in the right lane and watch for oncoming vehicles', 'Divided highway begins'],
        es: ['Carril de rebase adelante', 'Calle de un sentido adelante', 'Tráfico de doble sentido adelante; mantente en tu carril derecho y vigila vehículos de frente', 'Inicia carretera dividida'],
      },
      correctIndex: 2,
      explanation: {
        en: 'The TWO-WAY TRAFFIC sign warns that you are leaving a one-way roadway or divided highway and entering a road with oncoming traffic.',
        es: 'La señal de TRÁFICO EN DOBLE SENTIDO advierte que entras a una vía sin mediana con tráfico en sentido contrario.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Warning Signs', es: 'Manual MD · Señales de advertencia' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-20',
      state: 'maryland',
      category: 'signs',
      signCode: 'lane-ends',
      prompt: {
        en: 'What does a yellow diamond sign where the right lane line angles inward toward the left lane line indicate?',
        es: '¿Qué indica una señal amarilla en rombo donde la línea del carril derecho se inclina hacia la izquierda?',
      },
      options: {
        en: ['Right turn lane added', 'Divided highway ahead', 'Road curves right', 'The right lane ends ahead; merge smoothly to the left when safe'],
        es: ['Se agrega carril derecho', 'Carretera dividida adelante', 'La carretera curva a la derecha', 'El carril derecho termina adelante; incorpórate suavemente a la izquierda cuando sea seguro'],
      },
      correctIndex: 3,
      explanation: {
        en: 'A LANE ENDS sign warns that the right lane is closing ahead; signal early, check mirrors and blind spots, and merge left.',
        es: 'La señal de FIN DE CARRIL advierte que el carril derecho se cierra; pon direccional con tiempo, revisa puntos ciegos e incorpórate a la izquierda.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Warning Signs', es: 'Manual MD · Señales de advertencia' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-21',
      state: 'maryland',
      category: 'signs',
      signCode: 'no-u-turn',
      prompt: {
        en: 'What does a white square regulatory sign showing a black U-shaped arrow crossed by a red circle and diagonal slash mean?',
        es: '¿Qué significa una señal reglamentaria blanca cuadrada con una flecha en U tachada con un círculo rojo y barra diagonal?',
      },
      options: {
        en: ['No U-turns allowed at this intersection or roadway segment', 'No left turns allowed', 'Winding road ahead', 'Turn around required'],
        es: ['Prohibido dar vuelta en U en esta intersección o tramo', 'Prohibido girar a la izquierda', 'Camino sinuoso adelante', 'Obligatorio dar la vuelta'],
      },
      correctIndex: 0,
      explanation: {
        en: 'A red circle with a diagonal slash always means "prohibited"; here it prohibits making a U-turn.',
        es: 'Un círculo rojo con barra diagonal siempre significa prohibición; en este caso prohíbe girar en U.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Regulatory Signs', es: 'Manual MD · Señales reglamentarias' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-22',
      state: 'maryland',
      category: 'signs',
      signCode: 'one-way',
      prompt: {
        en: 'What does a black rectangular sign with a large white arrow reading "ONE WAY" tell you?',
        es: '¿Qué te indica una señal rectangular negra con una flecha blanca grande que dice "ONE WAY"?',
      },
      options: {
        en: ['Turn right only on green', 'Traffic on that street moves only in the direction the arrow points', 'Two-way traffic begins', 'Detour route ahead'],
        es: ['Gira a la derecha solo en verde', 'El tráfico en esa calle circula únicamente en la dirección que señala la flecha', 'Inicia doble sentido', 'Ruta de desvío adelante'],
      },
      correctIndex: 1,
      explanation: {
        en: 'A ONE WAY sign indicates that all vehicles on that street must travel exclusively in the direction of the arrow.',
        es: 'La señal ONE WAY indica que todo el tráfico en esa calle circula únicamente en el sentido de la flecha.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Regulatory Signs', es: 'Manual MD · Señales reglamentarias' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-23',
      state: 'maryland',
      category: 'signs',
      signCode: 'deer-crossing',
      prompt: {
        en: 'What does a yellow diamond sign displaying a leaping deer silhouette advise drivers to do?',
        es: '¿Qué aconseja a los conductores una señal amarilla en rombo con la silueta de un ciervo saltando?',
      },
      options: {
        en: ['Sound your horn continuously', 'Speed up to pass the woods quickly', 'Be alert for deer crossing the road, especially at dawn and dusk, and reduce speed', 'Stop immediately and wait 5 minutes'],
        es: ['Tocar el claxon continuamente', 'Acelerar para salir rápido del bosque', 'Mantenerte alerta por cruce de ciervos, especialmente al amanecer y atardecer, y reducir velocidad', 'Detenerte 5 minutos'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Deer Crossing signs mark high-activity wildlife corridors; scan the shoulders carefully, especially at dawn and dusk, and remember deer often travel in groups.',
        es: 'La señal de cruce de ciervos marca zonas de fauna; vigila los costados sobre todo al amanecer y anochecer, pues suelen cruzar en grupo.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Warning Signs', es: 'Manual MD · Señales de advertencia' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-24',
      state: 'maryland',
      category: 'signs',
      signCode: 'bicycle-crossing',
      prompt: {
        en: 'What does a yellow diamond sign with a black bicycle symbol warn you about?',
        es: '¿Qué advierte una señal amarilla en rombo con el símbolo negro de una bicicleta?',
      },
      options: {
        en: ['Bicycles are banned on this highway', 'Motorcycle parking area', 'Bicycle repair shop ahead', 'Bicyclists may cross or share the roadway ahead; slow down and leave at least 3 feet when passing'],
        es: ['Bicicletas prohibidas en esta autopista', 'Estacionamiento de motocicletas', 'Taller de bicicletas adelante', 'Ciclistas pueden cruzar o compartir la vía; reduce velocidad y deja al menos 3 pies al rebasar'],
      },
      correctIndex: 3,
      explanation: {
        en: 'The Bicycle Crossing sign alerts drivers to frequent cyclist crossings or bike paths intersecting the road.',
        es: 'La señal de cruce de ciclistas advierte la presencia frecuente de bicicletas o ciclovías cruzando la carretera.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Warning Signs', es: 'Manual MD · Señales de advertencia' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'md-25',
      state: 'maryland',
      category: 'signs',
      signCode: 'hospital-service',
      prompt: {
        en: 'What does a blue square sign with a large white letter "H" indicate?',
        es: '¿Qué indica una señal cuadrada azul con una letra "H" blanca grande?',
      },
      options: {
        en: ['Hospital services nearby', 'Highway patrol station', 'Helicopter landing pad', 'Hotel lodging only'],
        es: ['Servicios hospitalarios cercanos', 'Estación de patrulla de carreteras', 'Helipuerto', 'Solo hoteles'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Blue signs indicate motorist services; a white "H" on a blue background guides drivers to the nearest hospital.',
        es: 'Las señales azules indican servicios al conductor; la letra "H" blanca sobre azul señala la ubicación de un hospital cercano.',
      },
      manualYear: 2026,
      manualSection: { en: 'MD Manual · Service & Guide Signs', es: 'Manual MD · Señales de servicio' },
      sourceUrl: { en: MD_MANUAL_URL, es: MD_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
