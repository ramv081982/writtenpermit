import type { StateExamSpec } from '../../types/permit';

const AZ_MANUAL_URL = 'https://azdot.gov/mvd/services/driver-services/driver-license-manual';
const AZ_PORTAL_URL = 'https://azdot.gov/mvd/services/driver-services/driver-license-information';
const VERIFIED = '2026-12-25';

export const ARIZONA_SPEC: StateExamSpec = {
  slug: 'arizona',
  stateCode: 'AZ',
  stateName: { en: 'Arizona', es: 'Arizona' },
  agencyName: {
    en: 'Arizona Department of Transportation Motor Vehicle Division',
    es: 'División de Vehículos Motorizados de Arizona (ADOT MVD)',
  },
  agencyAcronym: 'ADOT MVD',
  officialPortalUrl: AZ_PORTAL_URL,
  officialHandbookUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Arizona Driver License Manual (azdot.gov)',
    es: 'Manual de Licencia de Conducir de Arizona (azdot.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 30,
  altExamLabel: {
    en: '30 Qs (24 to pass = 80%)',
    es: '30 preg. (24 para aprobar = 80%)',
  },
  passingScorePercent: 80,
  passingScoreLabel: {
    en: '24/30 (80%)',
    es: '24/30 (80%)',
  },
  minCorrectCount: 24,
  maxMissesAllowed: 6,
  examPresets: [
    {
      id: 'az-official',
      label: { en: 'Official 30 (24/30 · 80%)', es: 'Oficial 30 (24/30 · 80%)' },
      totalQuestions: 30,
      minCorrect: 24,
    },
  ],
  languagesNote: {
    en: 'ADOT MVD publishes the Arizona Driver License Manual in English and Spanish and offers the 30-question written permit test in English, Spanish, and other languages.',
    es: 'ADOT MVD publica el Manual de Licencia de Conducir de Arizona en inglés y español, y ofrece el examen escrito de 30 preguntas en español e inglés.',
  },
  summary: {
    en: 'Complete 30-question Arizona instruction permit knowledge bank verified against the ADOT MVD Manual: 80% pass score (24/30), 15 mph school crosswalks, 0.08% DUI / 0.15% Extreme DUI / 0.00% under-21 Zero Tolerance, 15/20/30/50-ft parking rules, and teen GDL limits.',
    es: 'Banco completo de 30 preguntas para el permiso de instrucción de Arizona verificado con el Manual de ADOT MVD: 80% para aprobar (24/30), 15 mph en cruces escolares, 0.08% DUI / 0.15% DUI Extremo / 0.00% Tolerancia Cero menores de 21, estacionamiento 15/20/30/50 pies y reglas GDL.',
  },
  examFacts: [
    {
      label: { en: 'Official test length', es: 'Duración oficial' },
      value: { en: '30 multiple-choice questions', es: '30 preguntas de opción múltiple' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '80% (24/30, max 6 misses)', es: '80% (24/30, máx. 6 fallos)' },
    },
    {
      label: { en: 'School crosswalk limit', es: 'Límite cruce escolar' },
      value: { en: '15 mph (no passing)', es: '15 mph (prohibido rebasar)' },
    },
    {
      label: { en: 'Instruction permit age', es: 'Edad permiso de instrucción' },
      value: { en: '15 years, 6 months (hold 6 months)', es: '15 años y 6 meses (retener 6 meses)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Arizona speed limits', es: 'Límites de velocidad en Arizona' },
      rule: {
        en: '15 mph approaching a school crosswalk · 25 mph in business or residential districts · 65 mph on rural highways (up to 75 mph on posted rural interstates).',
        es: '15 mph al aproximarse a un cruce escolar · 25 mph en zonas comerciales o residenciales · 65 mph en carreteras rurales (hasta 75 mph en interestatales rurales señalizadas).',
      },
      section: 'Speed Limits',
    },
    {
      topic: { en: 'DUI & Extreme DUI', es: 'DUI y DUI Extremo' },
      rule: {
        en: '0.08% BAC adult DUI · 0.15% BAC Extreme DUI · 0.00% Zero Tolerance ("Not a Drop") for drivers under age 21.',
        es: '0.08% BAC DUI adulto · 0.15% BAC DUI Extremo · 0.00% Tolerancia Cero ("Ni una gota") para menores de 21 años.',
      },
      section: 'Alcohol & DUI Laws',
    },
    {
      topic: { en: 'Parking distances', es: 'Distancias para estacionar' },
      rule: {
        en: '15 ft from a fire hydrant · 20 ft from a crosswalk · 30 ft from a traffic signal or stop sign · 50 ft from a railroad crossing.',
        es: '15 pies de un hidrante · 20 pies de un cruce peatonal · 30 pies de un semáforo o señal de alto · 50 pies de un cruce ferroviario.',
      },
      section: 'Parking Regulations',
    },
    {
      topic: { en: 'School buses & GDL', es: 'Autobuses escolares y GDL' },
      rule: {
        en: 'Stop in both directions on undivided highways for a school bus with flashing red lights (physical divider exception). Instruction permit starts at 15½ (hold 6 months).',
        es: 'Detente en ambos sentidos en vías no divididas ante un autobús escolar con luces rojas (excepción con barrera física). Permiso desde los 15 años y 6 meses (retener 6 meses).',
      },
      section: 'School Buses & Teen Licensing',
    },
  ],
  guideParagraphs: {
    en: [
      'The Arizona MVD written knowledge test consists of 30 multiple-choice questions and requires at least 24 correct answers (80%) to pass. Teens age 15 years and 6 months or older may even take the Permit Test @ Home with parent supervision.',
      'Key Arizona rules frequently tested include the strict 15 mph school crosswalk limit (where passing is prohibited), Arizona Zero Tolerance 0.00% BAC under 21 and 0.15% Extreme DUI thresholds, the 15/20/30/50-foot parking clearances, and the "Stupid Motorist" / flooded-wash safety rule.',
    ],
    es: [
      'El examen escrito de ADOT MVD de Arizona consta de 30 preguntas de opción múltiple y exige al menos 24 aciertos (80%) para aprobar.',
      'Entre las reglas más evaluadas en Arizona destacan el límite estricto de 15 mph en cruces escolares (donde se prohíbe rebasar), el 0.00% BAC para menores de 21 y el 0.15% de DUI Extremo, las distancias de estacionamiento 15/20/30/50 pies y las reglas de seguridad en tormentas de polvo e inundaciones.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions are on the Arizona MVD permit test?',
        es: '¿Cuántas preguntas tiene el examen de permiso de Arizona MVD?',
      },
      a: {
        en: '30 questions. You must answer at least 24 correctly (80%) to pass.',
        es: '30 preguntas. Debes acertar al menos 24 (80%) para aprobar.',
      },
    },
    {
      q: {
        en: 'What is the BAC limit for drivers under age 21 in Arizona?',
        es: '¿Cuál es el límite de BAC para conductores menores de 21 años en Arizona?',
      },
      a: {
        en: '0.00% (Zero Tolerance). Any detectable amount of alcohol in the body while driving under age 21 is illegal in Arizona.',
        es: '0.00% (Tolerancia Cero). Cualquier cantidad detectable de alcohol al conducir siendo menor de 21 años es ilegal en Arizona.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added full 30-question bilingual Arizona bank verified against the ADOT MVD Driver License Manual.',
        es: 'Agregado banco completo de 30 preguntas de Arizona verificado con el Manual de ADOT MVD.',
      },
    },
  ],
  questions: [
    {
      id: 'az-01',
      state: 'arizona',
      category: 'speed-limits',
      prompt: {
        en: 'What is the maximum speed limit when approaching an active Arizona school crosswalk?',
        es: '¿Cuál es el límite máximo de velocidad al aproximarse a un cruce escolar activo en Arizona?',
      },
      options: {
        en: ['15 mph', '20 mph', '25 mph', '30 mph'],
        es: ['15 mph', '20 mph', '25 mph', '30 mph'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Arizona requires slowing to 15 mph approaching a school crosswalk, and passing another vehicle in a school crossing zone is prohibited.',
        es: 'Arizona exige reducir a 15 mph en cruces escolares y prohíbe rebasar dentro de esa zona.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits', es: 'Límites de velocidad' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-02',
      state: 'arizona',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the speed limit in an Arizona business or residential district?',
        es: 'Salvo señal distinta, ¿cuál es el límite de velocidad en un distrito comercial o residencial en Arizona?',
      },
      options: {
        en: ['15 mph', '25 mph', '35 mph', '40 mph'],
        es: ['15 mph', '25 mph', '35 mph', '40 mph'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Business and residential districts in Arizona have a 25 mph statutory speed limit unless posted otherwise.',
        es: 'Las zonas comerciales y residenciales de Arizona tienen un límite legal de 25 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits', es: 'Límites de velocidad' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-03',
      state: 'arizona',
      category: 'speed-limits',
      prompt: {
        en: 'What is the maximum speed limit on open rural highways in Arizona when no other limit is posted?',
        es: '¿Cuál es el límite máximo en carreteras rurales abiertas de Arizona cuando no se publica otro límite?',
      },
      options: {
        en: ['50 mph', '55 mph', '65 mph', '80 mph'],
        es: ['50 mph', '55 mph', '65 mph', '80 mph'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Open rural highways in Arizona default to 65 mph (and up to 75 mph on designated rural interstate highways where posted).',
        es: 'Las carreteras rurales abiertas en Arizona tienen límite de 65 mph (y hasta 75 mph en interestatales rurales señalizadas).',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits', es: 'Límites de velocidad' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-04',
      state: 'arizona',
      category: 'parking',
      prompt: {
        en: 'Under Arizona law, how far must you park from a fire hydrant?',
        es: 'Según la ley de Arizona, ¿a qué distancia mínima de un hidrante debes estacionarte?',
      },
      options: {
        en: ['5 feet', '10 feet', '25 feet', '15 feet'],
        es: ['5 pies', '10 pies', '25 pies', '15 pies'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Arizona prohibits parking within 15 feet of a fire hydrant.',
        es: 'Arizona prohíbe estacionarse a menos de 15 pies de un hidrante.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Rules', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-05',
      state: 'arizona',
      category: 'parking',
      prompt: {
        en: 'In Arizona, parking is prohibited within how many feet of a crosswalk and a stop sign or traffic signal?',
        es: 'En Arizona, ¿a menos de cuántos pies de un cruce peatonal y de una señal de alto o semáforo está prohibido estacionarse?',
      },
      options: {
        en: ['20 feet from a crosswalk and 30 feet from a stop sign or signal', '10 feet from a crosswalk and 15 feet from a stop sign', '15 feet from a crosswalk and 20 feet from a stop sign', '30 feet from a crosswalk and 50 feet from a stop sign'],
        es: ['20 pies de un cruce peatonal y 30 pies de una señal de alto o semáforo', '10 pies de un cruce y 15 pies de un alto', '15 pies de un cruce y 20 pies de un alto', '30 pies de un cruce y 50 pies de un alto'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Do not park within 20 feet of a crosswalk, within 30 feet of a traffic signal or stop sign, or within 50 feet of a railroad crossing.',
        es: 'No te estaciones a menos de 20 pies de un cruce peatonal, 30 pies de un alto/semáforo ni 50 pies de una vía férrea.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Rules', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-06',
      state: 'arizona',
      category: 'parking',
      prompt: {
        en: 'How many feet from the nearest rail of a railroad crossing is parking prohibited in Arizona?',
        es: '¿A menos de cuántos pies del riel más cercano de un cruce ferroviario está prohibido estacionarse en Arizona?',
      },
      options: {
        en: ['20 feet', '50 feet', '30 feet', '100 feet'],
        es: ['20 pies', '50 pies', '30 pies', '100 pies'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Arizona law prohibits parking within 50 feet of the nearest rail of a railroad crossing.',
        es: 'Está prohibido estacionarse a menos de 50 pies del riel más cercano en Arizona.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Rules', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-07',
      state: 'arizona',
      category: 'alcohol-dui',
      prompt: {
        en: 'What are the Arizona Blood Alcohol Concentration (BAC) thresholds for standard adult DUI and Extreme DUI?',
        es: '¿Cuáles son los umbrales de alcohol en sangre (BAC) en Arizona para DUI adulto estándar y DUI Extremo?',
      },
      options: {
        en: ['0.05% DUI / 0.10% Extreme DUI', '0.10% DUI / 0.20% Extreme DUI', '0.08% DUI / 0.15% Extreme DUI', '0.04% DUI / 0.12% Extreme DUI'],
        es: ['0.05% DUI / 0.10% DUI Extremo', '0.10% DUI / 0.20% DUI Extremo', '0.08% DUI / 0.15% DUI Extremo', '0.04% DUI / 0.12% DUI Extremo'],
      },
      correctIndex: 2,
      explanation: {
        en: 'In Arizona, 0.08% BAC is standard adult DUI, and 0.15% BAC or higher is Extreme DUI with mandatory enhanced jail and interlock penalties.',
        es: 'En Arizona, 0.08% BAC es DUI estándar y 0.15% BAC o más es DUI Extremo con penas obligatorias mayores.',
      },
      manualYear: 2026,
      manualSection: { en: 'Alcohol & DUI', es: 'Alcohol y DUI' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-08',
      state: 'arizona',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Arizona Zero Tolerance law, what BAC level is illegal for a driver under age 21?',
        es: 'Bajo la ley de Tolerancia Cero de Arizona, ¿qué nivel de BAC es ilegal para un conductor menor de 21 años?',
      },
      options: {
        en: ['0.08% only', '0.05% or higher', '0.02% or higher', '0.00% (any detectable alcohol in the body)'],
        es: ['Solo 0.08%', '0.05% o más', '0.02% o más', '0.00% (cualquier alcohol detectable en el cuerpo)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Arizona enforces a strict 0.00% Zero Tolerance ("Not a Drop") law for drivers under age 21.',
        es: 'Arizona aplica una ley estricta de 0.00% Tolerancia Cero para menores de 21 años.',
      },
      manualYear: 2026,
      manualSection: { en: 'Under-21 Zero Tolerance', es: 'Tolerancia Cero menores de 21' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-09',
      state: 'arizona',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Arizona Implied Consent law, refusing a chemical test for the first time after a DUI arrest results in what license suspension?',
        es: 'Bajo el Consentimiento Implícito de Arizona, ¿qué suspensión impone negarse por primera vez a la prueba química tras un arresto por DUI?',
      },
      options: {
        en: ['12-month (1-year) license suspension', '30-day license suspension', '90-day license suspension', 'No suspension unless convicted in court'],
        es: ['Suspensión de licencia de 12 meses (1 año)', 'Suspensión de 30 días', 'Suspensión de 90 días', 'Sin suspensión salvo condena judicial'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Refusing a chemical test under Arizona Implied Consent triggers an automatic 12-month suspension for a first refusal (2 years for a second refusal within 84 months).',
        es: 'La primera negativa impone 12 meses de suspensión automática (2 años si es la segunda en 84 meses).',
      },
      manualYear: 2026,
      manualSection: { en: 'Implied Consent Law', es: 'Ley de Consentimiento Implícito' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-10',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'When a school bus stops with flashing red lights and stop arm extended on an undivided Arizona highway, who must stop?',
        es: 'Cuando un autobús escolar se detiene con luces rojas y brazo de alto en una carretera no dividida de Arizona, ¿quiénes deben parar?',
      },
      options: {
        en: ['Only vehicles directly behind the bus', 'Drivers approaching from both directions (unless separated by a physical divider or barrier)', 'Only oncoming traffic', 'Nobody if traveling over 45 mph'],
        es: ['Solo los autos detrás del autobús', 'Conductores en ambos sentidos (salvo que exista una barrera física o divisor central)', 'Solo el tráfico de frente', 'Nadie si va a más de 45 mph'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Both directions must stop for a stopped school bus on an undivided roadway; opposite-direction traffic is exempt only when separated by a physical divider.',
        es: 'Ambos sentidos deben parar en vías no divididas; el sentido opuesto queda exento solo con un divisor físico.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Buses', es: 'Autobuses escolares' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-11',
      state: 'arizona',
      category: 'teen-rules',
      prompt: {
        en: 'What is the minimum age to obtain an Arizona instruction permit, and how long must a teen hold it before getting a graduated license?',
        es: '¿Cuál es la edad mínima para el permiso de instrucción en Arizona y cuánto tiempo debe mantenerlo un adolescente?',
      },
      options: {
        en: ['Age 15; hold for 3 months', 'Age 16; hold for 12 months', 'Age 15 years and 6 months; hold for at least 6 months', 'Age 14 years and 9 months; hold for 9 months'],
        es: ['15 años; retener 3 meses', '16 años; retener 12 meses', '15 años y 6 meses; retener al menos 6 meses', '14 años y 9 meses; retener 9 meses'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Arizona teens may obtain an instruction permit at age 15 years and 6 months and must hold it for at least 6 months (and complete 30 supervised hours including 10 at night, or an approved driver ed course).',
        es: 'El permiso de instrucción inicia a los 15 años y 6 meses y debe conservarse al menos 6 meses antes de la licencia graduada.',
      },
      manualYear: 2026,
      manualSection: { en: 'Graduated Driver License (GDL)', es: 'Licencia Graduada (GDL)' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-12',
      state: 'arizona',
      category: 'teen-rules',
      prompt: {
        en: 'During the first 6 months of an Arizona Graduated Driver License (Class G), what nighttime curfew applies?',
        es: 'Durante los primeros 6 meses de una Licencia Graduada (Clase G) en Arizona, ¿qué horario nocturno está restringido?',
      },
      options: {
        en: ['10:00 PM to 5:00 AM', '11:00 PM to 6:00 AM', '9:00 PM to 5:00 AM', 'Midnight to 5:00 AM (unless accompanied by a parent/guardian or under an approved exception)'],
        es: ['10:00 p. m. a 5:00 a. m.', '11:00 p. m. a 6:00 a. m.', '9:00 p. m. a 5:00 a. m.', 'Medianoche a 5:00 a. m. (salvo con padre/tutor o excepción autorizada)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'For the first 6 months, Class G teen drivers cannot drive between midnight and 5:00 AM and are limited to one non-sibling passenger under 18.',
        es: 'Durante los primeros 6 meses no pueden manejar de medianoche a 5:00 a. m. y solo se permite un pasajero menor de 18 no familiar.',
      },
      manualYear: 2026,
      manualSection: { en: 'Class G Restrictions', es: 'Restricciones Clase G' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-13',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Arizona Hands-Free law, what is prohibited while driving a motor vehicle?',
        es: 'Bajo la ley de Manos Libres de Arizona, ¿qué está prohibido al conducir?',
      },
      options: {
        en: ['Holding or supporting a wireless communications device with any part of your body to talk, text, or watch video', 'Using Bluetooth voice commands', 'Calling 911 in an emergency', 'Viewing a mounted GPS screen without touching it'],
        es: ['Sostener o apoyar un dispositivo móvil con cualquier parte del cuerpo para hablar, enviar textos o ver video', 'Usar comandos de voz Bluetooth', 'Llamar al 911 en una emergencia', 'Mirar un GPS montado sin sostenerlo'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Arizona Hands-Free law prohibits holding or supporting a phone with your hand or body while driving.',
        es: 'La ley de Manos Libres de Arizona prohíbe sostener o apoyar el celular con la mano o cuerpo al conducir.',
      },
      manualYear: 2026,
      manualSection: { en: 'Distracted Driving', es: 'Conducción distraída' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-14',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum safe clearance must Arizona drivers leave when passing a bicyclist?',
        es: '¿Qué distancia lateral mínima deben dejar los conductores de Arizona al rebasar a un ciclista?',
      },
      options: {
        en: ['1 foot', 'At least 3 feet', '2 feet', '18 inches'],
        es: ['1 pie', 'Al menos 3 pies', '2 pies', '18 pulgadas'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Arizona law requires at least 3 feet of clearance when passing a bicycle.',
        es: 'La ley de Arizona exige dejar al menos 3 pies de distancia al adelantar a un ciclista.',
      },
      manualYear: 2026,
      manualSection: { en: 'Sharing the Road with Bicycles', es: 'Compartir la vía con ciclistas' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-15',
      state: 'arizona',
      category: 'lights-weather',
      prompt: {
        en: 'If you encounter a severe Arizona dust storm (haboob) while driving on a highway, what is the safest action?',
        es: 'Si te encuentras con una tormenta de polvo severa (haboob) en una carretera de Arizona, ¿cuál es la acción más segura?',
      },
      options: {
        en: ['Stop in the travel lane with hazard flashers on', 'Turn on high beams and keep driving at 55 mph', 'Pull completely off the paved roadway, turn OFF all vehicle lights (including hazards), set the parking brake, and take your foot off the brake pedal', 'Drive on the left shoulder'],
        es: ['Detenerte en tu carril con intermitentes encendidas', 'Encender luces altas y seguir a 55 mph', 'Salir completamente del pavimento, APAGAR todas las luces (incluidas intermitentes), poner freno de mano y quitar el pie del freno', 'Conducir por el acotamiento izquierdo'],
      },
      correctIndex: 2,
      explanation: {
        en: 'ADOT "Pull Aside, Stay Alive" rule: exit the paved roadway completely and turn OFF all lights so following drivers do not mistakenly follow your taillights into your parked car.',
        es: 'Regla oficial de ADOT: sal del pavimento y apaga todas las luces para que otros autos no sigan tus luces traseras y choquen contigo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Dust Storms (Pull Aside, Stay Alive)', es: 'Tormentas de polvo' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-16',
      state: 'arizona',
      category: 'lights-weather',
      prompt: {
        en: 'At night in Arizona, within what distances must you dim high-beam headlights for oncoming traffic and when following?',
        es: 'De noche en Arizona, ¿a qué distancias debes bajar las luces altas al cruzar de frente y al seguir a otro vehículo?',
      },
      options: {
        en: ['200 ft oncoming / 100 ft following', '300 ft oncoming / 100 ft following', '1,000 ft oncoming / 500 ft following', '500 ft oncoming / 200 ft following'],
        es: ['200 pies frente / 100 siguiendo', '300 pies frente / 100 siguiendo', '1,000 pies frente / 500 siguiendo', '500 pies de frente / 200 pies siguiendo'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Dim high beams within 500 feet of an oncoming vehicle and within 200 feet when following another vehicle.',
        es: 'Baja las luces altas a 500 pies de un auto de frente y a 200 pies detrás de otro vehículo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Night Driving & Headlights', es: 'Conducción nocturna' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-17',
      state: 'arizona',
      category: 'right-of-way',
      prompt: {
        en: 'When two vehicles reach an uncontrolled Arizona intersection at the same time, who must yield?',
        es: 'Cuando dos vehículos llegan al mismo tiempo a una intersección sin señales en Arizona, ¿quién cede el paso?',
      },
      options: {
        en: ['The driver on the left yields to the driver on the right', 'The driver on the right yields to the driver on the left', 'The smaller vehicle always yields', 'Neither driver must yield'],
        es: ['El conductor de la izquierda cede el paso al de la derecha', 'El de la derecha cede al de la izquierda', 'El vehículo más pequeño cede', 'Ninguno debe ceder'],
      },
      correctIndex: 0,
      explanation: {
        en: 'When arriving simultaneously at an uncontrolled intersection, the vehicle on the left yields to the vehicle on the right.',
        es: 'Al llegar simultáneamente, el vehículo de la izquierda cede el paso al de la derecha.',
      },
      manualYear: 2026,
      manualSection: { en: 'Right-of-Way', es: 'Derecho de paso' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-18',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Arizona Move Over law, what must you do when passing ANY stationary vehicle with flashing lights on the roadside?',
        es: 'Bajo la ley Move Over de Arizona, ¿qué debes hacer al pasar junto a CUALQUIER vehículo detenido con luces intermitentes en la orilla?',
      },
      options: {
        en: ['Keep your speed and stay in the right lane', 'Move over one lane away if safe, or slow down and proceed cautiously', 'Stop completely on the highway', 'Flash your headlights twice'],
        es: ['Mantener tu velocidad en el carril derecho', 'Cambiarte un carril si es seguro, o reducir velocidad y avanzar con precaución', 'Detenerte por completo en la autopista', 'Parpadear las luces dos veces'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Arizona Move Over law covers emergency vehicles as well as any stationary vehicle displaying flashing hazard or warning lights.',
        es: 'La ley Move Over de Arizona aplica tanto a vehículos de emergencia como a cualquier auto detenido con luces intermitentes.',
      },
      manualYear: 2026,
      manualSection: { en: 'Move Over Law', es: 'Ley Move Over' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-19',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'At least how many feet before turning must you activate your turn signal in Arizona?',
        es: '¿Con cuántos pies de anticipación mínima debes activar la direccional antes de girar en Arizona?',
      },
      options: {
        en: ['25 feet', '50 feet', '100 feet (at least 4 seconds before turning)', '300 feet'],
        es: ['25 pies', '50 pies', '100 pies (al menos 4 segundos antes de girar)', '300 pies'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Signal at least 100 feet (about 4 seconds) before turning or changing lanes.',
        es: 'Activa la direccional al menos 100 pies (unos 4 segundos) antes de girar.',
      },
      manualYear: 2026,
      manualSection: { en: 'Signaling & Turning', es: 'Señales de giro' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-20',
      state: 'arizona',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum following distance does the Arizona MVD Manual recommend under normal dry driving conditions?',
        es: '¿Qué distancia mínima de seguimiento recomienda el Manual de Arizona en condiciones secas normales?',
      },
      options: {
        en: ['1 second', 'Half a car length', '10 seconds', '3 to 6 seconds depending on speed and conditions'],
        es: ['1 segundo', 'Medio auto', '10 segundos', '3 a 6 segundos según la velocidad y condiciones'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Maintain at least 3 to 6 seconds of space behind the vehicle ahead so you have time to react and brake safely.',
        es: 'Mantén de 3 a 6 segundos de separación detrás del vehículo de adelante para reaccionar con seguridad.',
      },
      manualYear: 2026,
      manualSection: { en: 'Following Distance', es: 'Distancia de seguimiento' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 10 TRAFFIC SIGNS QUESTIONS (valid signCodes) ---
    {
      id: 'az-21',
      state: 'arizona',
      category: 'signs',
      signCode: 'stop',
      prompt: {
        en: 'What does this eight-sided red sign require at an intersection?',
        es: '¿Qué exige esta señal octagonal roja en una intersección?',
      },
      options: {
        en: ['Come to a complete stop before the stop line or crosswalk and yield before proceeding', 'Slow down to 10 mph if clear', 'Yield only to traffic on the right', 'Stop only when pedestrians are visible'],
        es: ['Hacer alto total antes de la línea o cruce peatonal y ceder el paso antes de avanzar', 'Bajar a 10 mph si está libre', 'Ceder solo a la derecha', 'Parar solo si hay peatones'],
      },
      correctIndex: 0,
      explanation: {
        en: 'An octagonal red STOP sign always requires a full stop.',
        es: 'La señal octagonal roja de ALTO siempre exige detención total.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-22',
      state: 'arizona',
      category: 'signs',
      signCode: 'yield',
      prompt: {
        en: 'What does this red-and-white inverted triangle sign mean?',
        es: '¿Qué significa este triángulo invertido rojo y blanco?',
      },
      options: {
        en: ['Merge at full speed', 'Slow down, yield right-of-way to cross traffic and pedestrians, and stop if needed', 'Full stop always required', 'No passing zone'],
        es: ['Incorporarse a toda velocidad', 'Reducir velocidad, ceder el paso a vehículos y peatones, y parar si hace falta', 'Alto total obligatorio siempre', 'Zona de no rebasar'],
      },
      correctIndex: 1,
      explanation: {
        en: 'YIELD requires slowing down and giving right-of-way to traffic and pedestrians.',
        es: 'CEDA EL PASO exige reducir velocidad y dar preferencia de paso.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-23',
      state: 'arizona',
      category: 'signs',
      signCode: 'do-not-enter',
      prompt: {
        en: 'What does this sign prohibit you from doing?',
        es: '¿Qué te prohíbe hacer esta señal?',
      },
      options: {
        en: ['Turning left at night', 'Stopping on the shoulder', 'Entering a street, lane, or freeway ramp where traffic flows toward you', 'Passing slow trucks'],
        es: ['Girar a la izquierda de noche', 'Detenerse en el acotamiento', 'Entrar a una calle, carril o rampa donde el tráfico viene de frente', 'Rebasar camiones lentos'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Do Not Enter marks wrong-way access points on one-way streets and exit ramps.',
        es: 'No Entrar señala accesos prohibidos en calles de un sentido y rampas de salida.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-24',
      state: 'arizona',
      category: 'signs',
      signCode: 'no-u-turn',
      prompt: {
        en: 'What maneuver is forbidden by this regulatory sign?',
        es: '¿Qué maniobra prohíbe esta señal reglamentaria?',
      },
      options: {
        en: ['Turning left', 'Changing lanes', 'Backing up', 'Making a U-turn'],
        es: ['Girar a la izquierda', 'Cambiar de carril', 'Retroceder', 'Dar vuelta en U'],
      },
      correctIndex: 3,
      explanation: {
        en: 'A U-shaped arrow crossed with a red slash prohibits making a U-turn.',
        es: 'La flecha en U con diagonal roja prohíbe dar vuelta en U.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-25',
      state: 'arizona',
      category: 'signs',
      signCode: 'school-zone',
      prompt: {
        en: 'What does this five-sided pentagon sign warn you is ahead?',
        es: '¿Qué advierte adelante esta señal pentagonal de cinco lados?',
      },
      options: {
        en: ['School zone or school crossing ahead', 'Railroad crossing ahead', 'Hospital zone ahead', 'State park entrance'],
        es: ['Zona escolar o cruce escolar adelante', 'Cruce ferroviario adelante', 'Zona de hospital adelante', 'Entrada a parque estatal'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Five-sided pentagon signs warn of school zones and crossings.',
        es: 'La forma pentagonal advierte zonas y cruces escolares.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Signs', es: 'Señales escolares' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-26',
      state: 'arizona',
      category: 'signs',
      signCode: 'railroad-advance',
      prompt: {
        en: 'What does this round yellow sign warn of ahead?',
        es: '¿De qué advierte adelante esta señal redonda amarilla?',
      },
      options: {
        en: ['Roundabout ahead', 'Railroad crossing ahead; slow down, look, and listen for trains', 'Traffic light ahead', 'Two-way traffic begins'],
        es: ['Glorieta adelante', 'Cruce ferroviario adelante: reduce velocidad, mira y escucha si viene un tren', 'Semáforo adelante', 'Inicia doble sentido'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Round yellow RXR signs give advance warning of a railroad crossing.',
        es: 'El círculo amarillo con RXR advierte con anticipación un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'Railroad Signs', es: 'Señales ferroviarias' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-27',
      state: 'arizona',
      category: 'signs',
      signCode: 'merge',
      prompt: {
        en: 'What does this yellow diamond sign warn you about ahead?',
        es: '¿De qué advierte adelante este rombo amarillo?',
      },
      options: {
        en: ['Road narrows on both sides', 'Divided highway ends', 'Traffic is merging into your roadway from the right ahead', 'Steep hill ahead'],
        es: ['La vía se estrecha por ambos lados', 'Termina autopista dividida', 'Tráfico incorporándose a tu vía desde la derecha adelante', 'Pendiente pronunciada adelante'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Be alert for merging traffic from the right and adjust speed or change lanes if safe.',
        es: 'Vigila el tráfico que se incorpora desde la derecha y ajusta tu velocidad o carril.',
      },
      manualYear: 2026,
      manualSection: { en: 'Warning Signs', es: 'Señales de advertencia' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-28',
      state: 'arizona',
      category: 'signs',
      signCode: 'work-zone',
      prompt: {
        en: 'What does an orange diamond sign always signify on Arizona roads?',
        es: '¿Qué significa siempre una señal naranja en forma de rombo en las carreteras de Arizona?',
      },
      options: {
        en: ['Scenic desert overlook', 'Rest area ahead', 'Emergency hospital route', 'Temporary construction, maintenance, or road work zone ahead'],
        es: ['Mirador del desierto', 'Área de descanso adelante', 'Ruta de hospital', 'Zona temporal de construcción, mantenimiento u obras viales adelante'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Orange signs warn of temporary road work zones where fines double when workers are present.',
        es: 'El color naranja señala zonas de obras temporales donde las multas se duplican con trabajadores presentes.',
      },
      manualYear: 2026,
      manualSection: { en: 'Work Zone Signs', es: 'Señales de obra' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-29',
      state: 'arizona',
      category: 'signs',
      signCode: 'hospital-service',
      prompt: {
        en: 'What does a blue rectangular sign displaying a white letter "H" indicate?',
        es: '¿Qué indica una señal azul rectangular con la letra "H" blanca?',
      },
      options: {
        en: ['Hospital services ahead', 'Highway patrol station', 'Hotel lodging ahead', 'Helipad crossing'],
        es: ['Servicios de hospital adelante', 'Estación de policía de caminos', 'Hotel adelante', 'Cruce de helipuerto'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Blue guide signs mark motorist services; a white "H" specifically indicates a hospital nearby.',
        es: 'Las señales azules indican servicios al automovilista; la "H" blanca señala un hospital cercano.',
      },
      manualYear: 2026,
      manualSection: { en: 'Service & Guide Signs', es: 'Señales de servicio y guía' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'az-30',
      state: 'arizona',
      category: 'signs',
      signCode: 'interstate-shield',
      prompt: {
        en: 'What does a red, white, and blue shield sign identify?',
        es: '¿Qué identifica una señal en forma de escudo rojo, blanco y azul?',
      },
      options: {
        en: ['County road route', 'Interstate highway route number', 'State park boundary', 'Toll-only express lane'],
        es: ['Ruta de condado', 'Número de ruta de autopista interestatal', 'Límite de parque estatal', 'Carril solo de peaje'],
      },
      correctIndex: 1,
      explanation: {
        en: 'The red, white, and blue shield identifies an Interstate highway route.',
        es: 'El escudo rojo, blanco y azul identifica una autopista interestatal.',
      },
      manualYear: 2026,
      manualSection: { en: 'Route Marker Signs', es: 'Señales de ruta' },
      sourceUrl: { en: AZ_MANUAL_URL, es: AZ_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
