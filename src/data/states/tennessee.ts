import type { StateExamSpec } from '../../types/permit';

const TN_MANUAL_URL = 'https://www.tn.gov/safety/driver-services/classd/dlmanuals.html';
const TN_PORTAL_URL = 'https://www.tn.gov/safety/driver-services/classd/dlnew.html';
const VERIFIED = '2026-12-25';

export const TENNESSEE_SPEC: StateExamSpec = {
  slug: 'tennessee',
  stateCode: 'TN',
  stateName: { en: 'Tennessee', es: 'Tennessee' },
  agencyName: {
    en: 'Tennessee Department of Safety and Homeland Security',
    es: 'Departamento de Seguridad de Tennessee (DOSHS)',
  },
  agencyAcronym: 'TN DOSHS',
  officialPortalUrl: TN_PORTAL_URL,
  officialHandbookUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
  officialHandbookLabel: {
    en: 'Tennessee Comprehensive Driver License Manual (tn.gov)',
    es: 'Manual Completo de Licencia de Conducir de Tennessee (tn.gov)',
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
      id: 'tn-official',
      label: { en: 'Official 30 (24/30 · 80%)', es: 'Oficial 30 (24/30 · 80%)' },
      totalQuestions: 30,
      minCorrect: 24,
    },
  ],
  languagesNote: {
    en: 'Tennessee DOSHS publishes the Comprehensive Driver License Manual in English and Spanish and administers the 30-question Class D knowledge exam in English, Spanish, and other languages.',
    es: 'Tennessee DOSHS publica el Manual Completo de Licencia de Conducir en inglés y español y aplica el examen teórico Clase D de 30 preguntas en español e inglés.',
  },
  summary: {
    en: 'Complete 30-question Tennessee Class D learner permit knowledge bank verified against tn.gov: 80% pass score (24/30), 0.08% adult / 0.02% under-21 BAC, 8-point stopped school bus penalty, $250 minimum work zone fine, 15/20/50-ft parking clearances, and GDL teen rules starting at age 15.',
    es: 'Banco completo de 30 preguntas para el permiso de aprendizaje Clase D de Tennessee verificado con tn.gov: 80% para aprobar (24/30), 0.08% adulto / 0.02% menores de 21, sanción de 8 puntos por rebasar autobús escolar, multa mínima de $250 en zonas de obra, estacionamiento 15/20/50 pies y reglas GDL desde los 15 años.',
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
      label: { en: 'Learner permit age', es: 'Edad mínima permiso' },
      value: { en: '15 years (hold 180 days)', es: '15 años (retener 180 días)' },
    },
    {
      label: { en: 'Work zone speeding fine', es: 'Multa zona de obras' },
      value: { en: '$250 minimum fine', es: 'Multa mínima de $250' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Parking distances', es: 'Distancias para estacionar' },
      rule: {
        en: '15 ft from a fire hydrant · 20 ft from a crosswalk or fire station entrance · 50 ft from a railroad crossing.',
        es: '15 pies de un hidrante · 20 pies de un cruce peatonal o estación de bomberos · 50 pies de un cruce ferroviario.',
      },
      section: 'Parking Regulations',
    },
    {
      topic: { en: 'School bus 8-point penalty', es: 'Autobús escolar (8 puntos)' },
      rule: {
        en: 'Stop in both directions for a stopped school bus with flashing red lights unless separated by a physical median or barrier. Passing a stopped school bus adds 8 points.',
        es: 'Detente en ambos sentidos ante un autobús escolar con luces rojas salvo barrera física o camellón. Rebasar un autobús escolar detenido suma 8 puntos.',
      },
      section: 'School Buses & Points',
    },
    {
      topic: { en: 'Alcohol & work zones', es: 'Alcohol y zonas de obras' },
      rule: {
        en: 'Adult DUI is 0.08% BAC; under-21 limit is 0.02% BAC. Speeding in an active work zone carries a minimum $250 fine.',
        es: 'DUI adulto es 0.08% BAC; menores de 21 es 0.02% BAC. Exceder velocidad en zona de obras conlleva multa mínima de $250.',
      },
      section: 'Alcohol & Work Zones',
    },
    {
      topic: { en: 'Teen GDL learner permit', es: 'Permiso juvenil GDL' },
      rule: {
        en: 'Learner permit starts at age 15; hold for 180 days and complete 50 hours of supervised driving (including 10 hours at night) before the Intermediate Restricted license.',
        es: 'El permiso inicia a los 15 años; debe conservarse 180 días y completar 50 horas supervisadas (incluyendo 10 nocturnas) antes de la licencia Intermedia Restringida.',
      },
      section: 'Graduated Driver License (GDL)',
    },
  ],
  guideParagraphs: {
    en: [
      'Tennessee requires passing a 30-question Class D knowledge exam with at least 24 correct answers (80%). Questions cover Tennessee traffic laws, safe driving techniques, alcohol/DUI penalties, and road signs from the Tennessee Comprehensive Driver License Manual.',
      'High-frequency exam facts for Tennessee include the 8-point penalty for passing a stopped school bus, the $250 minimum fine for speeding in a work zone, parking clearances (15 ft hydrant, 20 ft crosswalk/fire station, 50 ft railroad), the Hands-Free Tennessee cell phone law, and the 180-day / 50-hour GDL learner permit requirements.',
    ],
    es: [
      'Tennessee exige aprobar un examen teórico Clase D de 30 preguntas con al menos 24 aciertos (80%). Las preguntas cubren leyes de tránsito, manejo seguro, sanciones por alcohol y señales del Manual Oficial de Tennessee.',
      'Entre los datos más preguntados en Tennessee destacan la sanción de 8 puntos por rebasar un autobús escolar detenido, la multa mínima de $250 en zonas de obra, las distancias de estacionamiento (15 pies hidrante, 20 pies cruce peatonal o estación de bomberos, 50 pies ferrocarril), la ley Hands-Free Tennessee y los requisitos de 180 días y 50 horas del permiso juvenil.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions can you miss on the Tennessee learner permit test?',
        es: '¿Cuántas preguntas puedes fallar en el examen de permiso de Tennessee?',
      },
      a: {
        en: 'You may miss up to 6 questions out of 30 (24 correct = 80% is required to pass).',
        es: 'Puedes fallar hasta 6 preguntas de 30 (se requieren 24 aciertos = 80% para aprobar).',
      },
    },
    {
      q: {
        en: 'How many points are added to your Tennessee driving record for passing a stopped school bus?',
        es: '¿Cuántos puntos se suman a tu historial de Tennessee por rebasar un autobús escolar detenido?',
      },
      a: {
        en: '8 points, plus a Class A misdemeanor fine and mandatory court penalties.',
        es: '8 puntos, además de una multa por delito menor Clase A y sanciones judiciales obligatorias.',
      },
    },
  ],
  changelog: [
    {
      date: VERIFIED,
      note: {
        en: 'Added full 30-question bilingual Tennessee bank verified against the Tennessee Comprehensive Driver License Manual.',
        es: 'Agregado banco completo de 30 preguntas de Tennessee verificado con el Manual Oficial de TN DOSHS.',
      },
    },
  ],
  questions: [
    {
      id: 'tn-01',
      state: 'tennessee',
      category: 'parking',
      prompt: {
        en: 'Under Tennessee law, how far must you park from a fire hydrant?',
        es: 'Según la ley de Tennessee, ¿a qué distancia mínima de un hidrante debes estacionarte?',
      },
      options: {
        en: ['15 feet', '5 feet', '10 feet', '25 feet'],
        es: ['15 pies', '5 pies', '10 pies', '25 pies'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Tennessee prohibits parking within 15 feet of a fire hydrant.',
        es: 'Tennessee prohíbe estacionarse a menos de 15 pies de un hidrante.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Regulations', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-02',
      state: 'tennessee',
      category: 'parking',
      prompt: {
        en: 'In Tennessee, parking is prohibited within how many feet of a crosswalk at an intersection or a fire station driveway entrance?',
        es: 'En Tennessee, ¿a menos de cuántos pies de un cruce peatonal o la entrada de una estación de bomberos está prohibido estacionarse?',
      },
      options: {
        en: ['10 feet', '20 feet', '15 feet', '40 feet'],
        es: ['10 pies', '20 pies', '15 pies', '40 pies'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Do not park within 20 feet of a crosswalk or the driveway entrance to a fire station (and 75 feet on the opposite side of the street from a fire station).',
        es: 'No te estaciones a menos de 20 pies de un cruce peatonal o entrada de estación de bomberos.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Regulations', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-03',
      state: 'tennessee',
      category: 'parking',
      prompt: {
        en: 'How far from the nearest rail of a railroad crossing is parking prohibited in Tennessee?',
        es: '¿A menos de cuántos pies del riel más cercano de un cruce ferroviario está prohibido estacionarse en Tennessee?',
      },
      options: {
        en: ['15 feet', '30 feet', '50 feet', '100 feet'],
        es: ['15 pies', '30 pies', '50 pies', '100 pies'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Tennessee prohibits parking within 50 feet of the nearest rail of a railroad crossing.',
        es: 'Está prohibido estacionarse a menos de 50 pies del riel más cercano en Tennessee.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Regulations', es: 'Reglas de estacionamiento' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-04',
      state: 'tennessee',
      category: 'alcohol-dui',
      prompt: {
        en: 'What is the legal Blood Alcohol Concentration (BAC) limit for adult drivers age 21 and older in Tennessee?',
        es: '¿Cuál es el límite legal de alcohol en sangre (BAC) para conductores adultos de 21 años o más en Tennessee?',
      },
      options: {
        en: ['0.02%', '0.05%', '0.10%', '0.08%'],
        es: ['0.02%', '0.05%', '0.10%', '0.08%'],
      },
      correctIndex: 3,
      explanation: {
        en: 'In Tennessee, driving with a BAC of 0.08% or higher is legally Driving Under the Influence (DUI) for adults 21 and older.',
        es: 'En Tennessee, un BAC de 0.08% o más constituye DUI para adultos de 21 años o más.',
      },
      manualYear: 2026,
      manualSection: { en: 'Alcohol & DUI', es: 'Alcohol y DUI' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-05',
      state: 'tennessee',
      category: 'alcohol-dui',
      prompt: {
        en: 'For Tennessee drivers under age 21, what BAC level constitutes Underage Driving While Impaired (DWI)?',
        es: 'Para conductores menores de 21 años en Tennessee, ¿qué nivel de BAC constituye conducción bajo los efectos en menores?',
      },
      options: {
        en: ['0.02% or higher', '0.05% or higher', '0.08% only', '0.04% or higher'],
        es: ['0.02% o más', '0.05% o más', 'Solo 0.08%', '0.04% o más'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Drivers under 21 in Tennessee are legally impaired at 0.02% BAC or higher and face a 1-year license suspension.',
        es: 'Los menores de 21 en Tennessee cometen infracción desde 0.02% BAC con suspensión de licencia de 1 año.',
      },
      manualYear: 2026,
      manualSection: { en: 'Under-21 Alcohol Laws', es: 'Leyes de alcohol menores de 21' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-06',
      state: 'tennessee',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Tennessee Implied Consent law, refusing a chemical test for the first time after a DUI arrest results in what license revocation?',
        es: 'Bajo el Consentimiento Implícito de Tennessee, ¿qué revocación impone negarse por primera vez a la prueba química tras un arresto por DUI?',
      },
      options: {
        en: ['30 days', '1 year (12 months)', '90 days', 'No penalty unless convicted'],
        es: ['30 días', '1 año (12 meses)', '90 días', 'Sin sanción salvo condena'],
      },
      correctIndex: 1,
      explanation: {
        en: 'A first Implied Consent refusal in Tennessee carries a 1-year driver license revocation.',
        es: 'La primera negativa en Tennessee conlleva 1 año de revocación de licencia.',
      },
      manualYear: 2026,
      manualSection: { en: 'Implied Consent', es: 'Consentimiento implícito' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-07',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'When a school bus stops with flashing red lights on an undivided Tennessee highway, who must stop, and how many points are added for illegally passing it?',
        es: 'Cuando un autobús escolar para con luces rojas en una vía no dividida de Tennessee, ¿quiénes deben parar y cuántos puntos se suman por rebasarlo ilegalmente?',
      },
      options: {
        en: ['Only same-direction traffic; 2 points', 'Both directions; 4 points', 'Both directions (unless separated by a physical median or barrier); 8 points', 'Only on two-lane city streets; 6 points'],
        es: ['Solo el mismo sentido; 2 puntos', 'Ambos sentidos; 4 puntos', 'Ambos sentidos (salvo barrera física o camellón); 8 puntos', 'Solo en calles urbanas; 6 puntos'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Both directions must stop unless separated by a physical barrier or median; passing a stopped school bus adds 8 points to your Tennessee driving record.',
        es: 'Ambos sentidos deben parar salvo barrera física o camellón; rebasar un autobús escolar detenido suma 8 puntos en Tennessee.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Buses & Point System', es: 'Autobuses escolares y puntos' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-08',
      state: 'tennessee',
      category: 'speed-limits',
      prompt: {
        en: 'What is the minimum fine in Tennessee for speeding in an active highway work zone when workers are present?',
        es: '¿Cuál es la multa mínima en Tennessee por exceso de velocidad en una zona de obras activa con trabajadores presentes?',
      },
      options: {
        en: ['$50 minimum fine', '$100 minimum fine', '$150 minimum fine', '$250 minimum fine (up to $500 plus court costs)'],
        es: ['Multa mínima de $50', 'Multa mínima de $100', 'Multa mínima de $150', 'Multa mínima de $250 (hasta $500 más costos judiciales)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Tennessee imposes a minimum $250 fine (up to $500) for speeding in a work zone when workers are present.',
        es: 'Tennessee impone una multa mínima de $250 (hasta $500) por exceder la velocidad en zonas de obra con trabajadores.',
      },
      manualYear: 2026,
      manualSection: { en: 'Work Zones', es: 'Zonas de trabajo' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-09',
      state: 'tennessee',
      category: 'teen-rules',
      prompt: {
        en: 'At what minimum age can a teen obtain a Tennessee Learner Permit, and how long must they hold it before advancing?',
        es: '¿A qué edad mínima puede un adolescente obtener el Permiso de Aprendizaje en Tennessee y cuánto tiempo debe mantenerlo?',
      },
      options: {
        en: ['Age 15; hold for at least 180 days', 'Age 14; hold for 1 year', 'Age 15 years 6 months; hold for 90 days', 'Age 16; hold for 60 days'],
        es: ['15 años; retener al menos 180 días', '14 años; retener 1 año', '15 años y 6 meses; retener 90 días', '16 años; retener 60 días'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Tennessee teens can get a Learner Permit at age 15 and must hold it for at least 180 days before applying for an Intermediate Restricted license.',
        es: 'El permiso de Tennessee inicia a los 15 años y debe conservarse al menos 180 días.',
      },
      manualYear: 2026,
      manualSection: { en: 'Graduated Driver License (GDL)', es: 'Licencia Graduada (GDL)' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-10',
      state: 'tennessee',
      category: 'teen-rules',
      prompt: {
        en: 'How many hours of supervised practice driving must a Tennessee Learner Permit holder complete before receiving an Intermediate Restricted license?',
        es: '¿Cuántas horas de práctica supervisada debe completar un titular de permiso de aprendizaje en Tennessee antes de la licencia Intermedia Restringida?',
      },
      options: {
        en: ['20 hours total (2 at night)', '50 hours total (including 10 hours at night)', '30 hours total (5 at night)', '40 hours total (all daytime)'],
        es: ['20 horas totales (2 nocturnas)', '50 horas totales (incluyendo 10 horas nocturnas)', '30 horas totales (5 nocturnas)', '40 horas totales (todas diurnas)'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Teens must log 50 hours of supervised driving, including 10 hours at night, certified by a parent or guardian.',
        es: 'Deben completar 50 horas supervisadas, incluyendo 10 horas nocturnas, certificadas por padre o tutor.',
      },
      manualYear: 2026,
      manualSection: { en: 'GDL Practice Hours', es: 'Horas de práctica GDL' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-11',
      state: 'tennessee',
      category: 'teen-rules',
      prompt: {
        en: 'What nighttime curfew applies to a Tennessee Intermediate Restricted teen driver?',
        es: '¿Qué restricción nocturna aplica a un conductor juvenil con licencia Intermedia Restringida en Tennessee?',
      },
      options: {
        en: ['10:00 PM to 5:00 AM', 'Midnight to 5:00 AM', '11:00 PM to 6:00 AM', '9:00 PM to 6:00 AM'],
        es: ['10:00 p. m. a 5:00 a. m.', 'Medianoche a 5:00 a. m.', '11:00 p. m. a 6:00 a. m.', '9:00 p. m. a 6:00 a. m.'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Intermediate Restricted drivers may not drive between 11:00 PM and 6:00 AM unless accompanied by a parent/guardian or under a documented exception.',
        es: 'No pueden conducir entre 11:00 p. m. y 6:00 a. m. salvo con padre/tutor o excepción documentada.',
      },
      manualYear: 2026,
      manualSection: { en: 'Intermediate Restricted License', es: 'Licencia Intermedia Restringida' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-12',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'Under the Hands-Free Tennessee law, what is illegal while operating a vehicle?',
        es: 'Bajo la ley Hands-Free Tennessee, ¿qué es ilegal al conducir un vehículo?',
      },
      options: {
        en: ['Using voice-to-text hands-free', 'Using a single button to answer a Bluetooth call', 'Listening to navigation audio', 'Holding or supporting a cell phone with any part of your body, texting, or watching/recording video'],
        es: ['Usar dictado de voz manos libres', 'Usar un solo botón para contestar Bluetooth', 'Escuchar audio del GPS', 'Sostener o apoyar un celular con cualquier parte del cuerpo, enviar textos o ver/grabar video'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Hands-Free Tennessee makes it illegal to hold or support a mobile device with your body, send texts, or watch video while driving.',
        es: 'La ley Hands-Free Tennessee prohíbe sostener o apoyar el teléfono con el cuerpo, escribir mensajes o ver video al conducir.',
      },
      manualYear: 2026,
      manualSection: { en: 'Hands-Free Tennessee Law', es: 'Ley Hands-Free Tennessee' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-13',
      state: 'tennessee',
      category: 'lights-weather',
      prompt: {
        en: 'In Tennessee, when windshield wipers are in continuous use due to rain, mist, or snow, what must you turn on?',
        es: 'En Tennessee, cuando los limpiaparabrisas están en uso continuo por lluvia, neblina o nieve, ¿qué debes encender?',
      },
      options: {
        en: ['Headlights', 'Hazard flashers only', 'High beams only', 'Parking lights only'],
        es: ['Las luces delanteras', 'Solo intermitentes de emergencia', 'Solo luces altas', 'Solo luces de estacionamiento'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Tennessee law requires headlights whenever rain, mist, snow, or other precipitation requires continuous windshield wiper use.',
        es: 'Tennessee exige encender las luces delanteras siempre que la lluvia, neblina o nieve requieran uso continuo de limpiaparabrisas.',
      },
      manualYear: 2026,
      manualSection: { en: 'Headlight Laws', es: 'Leyes de uso de luces' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-14',
      state: 'tennessee',
      category: 'lights-weather',
      prompt: {
        en: 'At night in Tennessee, within what distances must you dim high-beam headlights for oncoming traffic and when following?',
        es: 'De noche en Tennessee, ¿a qué distancias debes bajar las luces altas al cruzar de frente y al seguir a otro vehículo?',
      },
      options: {
        en: ['200 ft oncoming / 100 ft following', '500 ft oncoming / 200 ft following', '300 ft oncoming / 100 ft following', '1,000 ft oncoming / 500 ft following'],
        es: ['200 pies frente / 100 siguiendo', '500 pies de frente / 200 pies siguiendo', '300 pies frente / 100 siguiendo', '1,000 pies frente / 500 siguiendo'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Switch to low beams within 500 feet of an approaching vehicle and within 200 feet behind another vehicle.',
        es: 'Cambia a luces bajas a 500 pies de un auto de frente y a 200 pies detrás de otro vehículo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Night Driving', es: 'Conducción nocturna' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-15',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum safe distance must Tennessee drivers leave when passing a bicyclist?',
        es: '¿Qué distancia lateral mínima deben dejar los conductores de Tennessee al rebasar a un ciclista?',
      },
      options: {
        en: ['1 foot', '2 feet', 'At least 3 feet', '18 inches'],
        es: ['1 pie', '2 pies', 'Al menos 3 pies', '18 pulgadas'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Tennessee law requires leaving at least 3 feet of clearance when overtaking a bicycle.',
        es: 'La ley de Tennessee exige al menos 3 pies de distancia al adelantar a un ciclista.',
      },
      manualYear: 2026,
      manualSection: { en: 'Sharing the Road', es: 'Compartir la vía' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-16',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Tennessee Move Over law, what must you do when passing a stationary emergency, recovery, utility, or stranded vehicle with flashing lights?',
        es: 'Bajo la ley Move Over de Tennessee, ¿qué debes hacer al pasar junto a un vehículo de emergencia, grúa, servicio o varado con luces intermitentes?',
      },
      options: {
        en: ['Maintain speed in the closest lane', 'Stop completely on the travel lane', 'Honk loudly while passing', 'Move into a non-adjacent lane if safe, or slow down to a safe speed and pass with caution'],
        es: ['Mantener velocidad en el carril más cercano', 'Detenerte por completo en el carril', 'Tocar el claxon fuerte al pasar', 'Cambiarte a un carril no contiguo si es seguro, o reducir velocidad y pasar con precaución'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Tennessee Move Over law applies to emergency vehicles, utility/tow trucks, and any stationary vehicle displaying flashing hazard lights.',
        es: 'La ley Move Over de Tennessee cubre patrullas, grúas, servicio público y cualquier vehículo detenido con intermitentes.',
      },
      manualYear: 2026,
      manualSection: { en: 'Move Over Law', es: 'Ley Move Over' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-17',
      state: 'tennessee',
      category: 'right-of-way',
      prompt: {
        en: 'When two vehicles arrive at an uncontrolled Tennessee intersection at the same time, who yields?',
        es: 'Cuando dos vehículos llegan al mismo tiempo a una intersección sin señales en Tennessee, ¿quién cede el paso?',
      },
      options: {
        en: ['The driver on the left yields to the driver on the right', 'The driver on the right yields to the driver on the left', 'The heavier vehicle goes first', 'Neither driver yields'],
        es: ['El conductor de la izquierda cede el paso al de la derecha', 'El de la derecha cede al de la izquierda', 'El vehículo más pesado pasa primero', 'Ninguno cede'],
      },
      correctIndex: 0,
      explanation: {
        en: 'At an uncontrolled intersection, the vehicle on the left yields to the vehicle on the right.',
        es: 'En intersecciones sin señales, el vehículo de la izquierda cede el paso al de la derecha.',
      },
      manualYear: 2026,
      manualSection: { en: 'Right-of-Way', es: 'Derecho de paso' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-18',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'How many points accumulated within a 12-month period trigger a proposed license suspension for an adult driver in Tennessee?',
        es: '¿Cuántos puntos acumulados en un periodo de 12 meses activan una propuesta de suspensión para un conductor adulto en Tennessee?',
      },
      options: {
        en: ['6 points in 12 months', '12 points in 12 months', '20 points in 24 months', '24 points in 36 months'],
        es: ['6 puntos en 12 meses', '12 puntos en 12 meses', '20 puntos en 24 meses', '24 puntos en 36 meses'],
      },
      correctIndex: 1,
      explanation: {
        en: 'In Tennessee, reaching 12 points within any 12-month period (6 points for drivers under 18) triggers a notice of proposed suspension.',
        es: 'Acumular 12 puntos en 12 meses (6 puntos en menores de 18) activa el aviso de suspensión en Tennessee.',
      },
      manualYear: 2026,
      manualSection: { en: 'Point System', es: 'Sistema de puntos' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-19',
      state: 'tennessee',
      category: 'safety-sharing',
      prompt: {
        en: 'At least how many feet before turning must you activate your turn signal in Tennessee?',
        es: '¿Con cuántos pies de anticipación mínima debes activar la direccional antes de girar en Tennessee?',
      },
      options: {
        en: ['15 feet', '25 feet', '50 feet (100 feet or more is recommended at highway speeds)', '300 feet'],
        es: ['15 pies', '25 pies', '50 pies (se recomiendan 100 pies o más en velocidades altas)', '300 pies'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Tennessee law requires signaling continuously for at least 50 feet before turning (longer at highway speeds).',
        es: 'La ley de Tennessee exige señalizar continuamente al menos 50 pies antes de girar.',
      },
      manualYear: 2026,
      manualSection: { en: 'Signaling & Turning', es: 'Señales de giro' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-20',
      state: 'tennessee',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the maximum speed limit on Tennessee rural interstate highways?',
        es: 'Salvo señal distinta, ¿cuál es el límite máximo de velocidad en autopistas interestatales rurales de Tennessee?',
      },
      options: {
        en: ['55 mph', '60 mph', '65 mph', '70 mph'],
        es: ['55 mph', '60 mph', '65 mph', '70 mph'],
      },
      correctIndex: 3,
      explanation: {
        en: 'Tennessee rural interstate highways generally have a 70 mph maximum speed limit unless posted lower.',
        es: 'Las autopistas interestatales rurales de Tennessee tienen generalmente un límite máximo de 70 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits', es: 'Límites de velocidad' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    // --- 10 TRAFFIC SIGNS QUESTIONS (valid signCodes) ---
    {
      id: 'tn-21',
      state: 'tennessee',
      category: 'signs',
      signCode: 'stop',
      prompt: {
        en: 'What does this red eight-sided sign require you to do?',
        es: '¿Qué te exige hacer esta señal roja de ocho lados?',
      },
      options: {
        en: ['Come to a complete stop before the stop line or crosswalk and yield before proceeding', 'Slow down and roll through if clear', 'Stop only if cross traffic approaches', 'Yield only to pedestrians'],
        es: ['Hacer alto total antes de la línea o cruce peatonal y ceder el paso antes de avanzar', 'Reducir velocidad y seguir si está libre', 'Parar solo si viene tráfico cruzado', 'Ceder solo a peatones'],
      },
      correctIndex: 0,
      explanation: {
        en: 'An octagonal red STOP sign always requires a complete stop.',
        es: 'La señal octagonal roja de ALTO exige siempre detención completa.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-22',
      state: 'tennessee',
      category: 'signs',
      signCode: 'yield',
      prompt: {
        en: 'What does this inverted red-and-white triangle sign require?',
        es: '¿Qué exige este triángulo invertido rojo y blanco?',
      },
      options: {
        en: ['Accelerate to beat cross traffic', 'Slow down, yield right-of-way to cross traffic and pedestrians, and stop if needed', 'Come to a full stop even when empty', 'Turn left only'],
        es: ['Acelerar para ganar el paso', 'Reducir velocidad, ceder el paso a vehículos y peatones, y parar si hace falta', 'Parar siempre aunque esté vacío', 'Girar solo a la izquierda'],
      },
      correctIndex: 1,
      explanation: {
        en: 'YIELD requires slowing down and letting cross traffic and pedestrians pass safely.',
        es: 'CEDA EL PASO exige bajar la velocidad y dar preferencia de paso.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-23',
      state: 'tennessee',
      category: 'signs',
      signCode: 'no-left-turn',
      prompt: {
        en: 'What movement is prohibited by this regulatory sign?',
        es: '¿Qué movimiento prohíbe esta señal reglamentaria?',
      },
      options: {
        en: ['Turning right', 'Passing on the left', 'Turning left at this intersection', 'Parking on the left'],
        es: ['Girar a la derecha', 'Rebasar por la izquierda', 'Girar a la izquierda en esta intersección', 'Estacionar a la izquierda'],
      },
      correctIndex: 2,
      explanation: {
        en: 'A left-turn arrow inside a red circle with a slash prohibits turning left.',
        es: 'La flecha izquierda tachada en rojo prohíbe girar a la izquierda.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-24',
      state: 'tennessee',
      category: 'signs',
      signCode: 'one-way',
      prompt: {
        en: 'What does this black-and-white arrow sign indicate?',
        es: '¿Qué indica esta señal blanca y negra con flecha?',
      },
      options: {
        en: ['Right lane ends', 'Two-way street begins', 'Detour for trucks', 'All traffic moves only in the direction of the arrow'],
        es: ['Termina el carril derecho', 'Inicia calle de doble sentido', 'Desvío de camiones', 'Todo el tráfico circula únicamente en la dirección de la flecha'],
      },
      correctIndex: 3,
      explanation: {
        en: 'ONE WAY signs indicate traffic flows exclusively in the arrow direction.',
        es: 'Indica que el flujo vehicular va únicamente hacia donde apunta la flecha.',
      },
      manualYear: 2026,
      manualSection: { en: 'Regulatory Signs', es: 'Señales reglamentarias' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-25',
      state: 'tennessee',
      category: 'signs',
      signCode: 'school-zone',
      prompt: {
        en: 'What does a five-sided pentagon sign indicate on Tennessee roads?',
        es: '¿Qué indica una señal pentagonal de cinco lados en las calles de Tennessee?',
      },
      options: {
        en: ['School zone or school crossing ahead', 'Railroad crossing ahead', 'State park boundary', 'Hospital zone'],
        es: ['Zona escolar o cruce escolar adelante', 'Cruce ferroviario adelante', 'Límite de parque estatal', 'Zona de hospital'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Five-sided pentagon signs warn drivers of school zones and school crossings.',
        es: 'La figura pentagonal advierte zonas y cruces escolares.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Signs', es: 'Señales escolares' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-26',
      state: 'tennessee',
      category: 'signs',
      signCode: 'railroad-advance',
      prompt: {
        en: 'What does this round yellow sign warn you is ahead?',
        es: '¿Qué advierte adelante esta señal circular amarilla?',
      },
      options: {
        en: ['Roundabout ahead', 'Railroad crossing ahead; slow down, look, and listen for trains', 'Four-way intersection', 'Traffic signal ahead'],
        es: ['Glorieta adelante', 'Cruce ferroviario adelante: reduce velocidad, mira y escucha si viene un tren', 'Intersección de 4 vías', 'Semáforo adelante'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Round yellow RXR signs provide advance warning of a railroad crossing.',
        es: 'El círculo amarillo con RXR avisa con anticipación un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'Railroad Signs', es: 'Señales ferroviarias' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-27',
      state: 'tennessee',
      category: 'signs',
      signCode: 'slippery-wet',
      prompt: {
        en: 'What does this yellow diamond sign showing a car with wavy skid marks warn of?',
        es: '¿De qué advierte este rombo amarillo con un auto y huellas onduladas?',
      },
      options: {
        en: ['Winding road ahead', 'Rough pavement ahead', 'Road surface becomes slippery when wet; reduce speed and avoid abrupt braking', 'No passing zone'],
        es: ['Camino con curvas adelante', 'Pavimento irregular adelante', 'La superficie se vuelve resbalosa al mojarse: reduce velocidad y evita frenazos bruscos', 'Zona de no rebasar'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Slow down when wet and brake gently to avoid skidding or hydroplaning.',
        es: 'Reduce velocidad cuando llueva para evitar derrapes o hidroplaneo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Warning Signs', es: 'Señales de advertencia' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-28',
      state: 'tennessee',
      category: 'signs',
      signCode: 'no-passing-zone',
      prompt: {
        en: 'Placed on the left side of a two-way road, what does this yellow pennant sign indicate?',
        es: 'Colocada del lado izquierdo en una carretera de doble sentido, ¿qué indica esta señal en forma de banderín amarillo?',
      },
      options: {
        en: ['Passing lane begins', 'Left exit ahead', 'One-way street ahead', 'Beginning of a no-passing zone'],
        es: ['Inicia carril de rebase', 'Salida izquierda adelante', 'Calle de un sentido adelante', 'Inicio de una zona de no rebasar'],
      },
      correctIndex: 3,
      explanation: {
        en: 'The yellow pennant sign marks the start of a no-passing zone.',
        es: 'El banderín amarillo señala el inicio de una zona donde está prohibido rebasar.',
      },
      manualYear: 2026,
      manualSection: { en: 'Warning Signs', es: 'Señales de advertencia' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-29',
      state: 'tennessee',
      category: 'signs',
      signCode: 'work-zone',
      prompt: {
        en: 'What does an orange diamond sign indicate on Tennessee highways?',
        es: '¿Qué indica una señal naranja en forma de rombo en las carreteras de Tennessee?',
      },
      options: {
        en: ['Temporary road work or construction zone ahead', 'State park ahead', 'Hospital route ahead', 'Permanent speed change'],
        es: ['Zona temporal de obras o construcción adelante', 'Parque estatal adelante', 'Ruta de hospital adelante', 'Cambio permanente de velocidad'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Orange signs mark temporary construction and work zones where fines start at $250.',
        es: 'El color naranja identifica zonas temporales de obra donde las multas inician en $250.',
      },
      manualYear: 2026,
      manualSection: { en: 'Work Zone Signs', es: 'Señales de obra' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tn-30',
      state: 'tennessee',
      category: 'signs',
      signCode: 'recreation-park',
      prompt: {
        en: 'What type of destination is indicated by a brown rectangular guide sign?',
        es: '¿Qué tipo de destino indica una señal guía rectangular de color café?',
      },
      options: {
        en: ['Emergency hospital services', 'Public recreation area, state park, or historic/cultural site', 'Toll highway exit', 'Commercial shopping district'],
        es: ['Servicios médicos de emergencia', 'Área recreativa pública, parque estatal o sitio histórico/cultural', 'Salida de autopista de peaje', 'Zona comercial'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Brown guide signs direct motorists to state parks, public recreation areas, and points of historic or cultural interest.',
        es: 'Las señales café guían hacia parques estatales, áreas recreativas y sitios históricos o culturales.',
      },
      manualYear: 2026,
      manualSection: { en: 'Guide Signs', es: 'Señales de guía' },
      sourceUrl: { en: TN_MANUAL_URL, es: TN_MANUAL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
