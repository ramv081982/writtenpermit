import type { StateExamSpec } from '../../types/permit';

const FL_URL = 'https://www.flhsmv.gov/resources/handbooks-manuals/';
const FL_FAQ_URL =
  'https://www.flhsmv.gov/driver-licenses-id-cards/frequently-asked-questions/class-e-knowledge-exam-driving-skills-test/';
const VERIFIED = '2026-12-23';

export const FLORIDA_SPEC: StateExamSpec = {
  slug: 'florida',
  stateCode: 'FL',
  stateName: { en: 'Florida', es: 'Florida' },
  agencyName: {
    en: 'Florida Highway Safety and Motor Vehicles',
    es: 'Seguridad Vial y Vehículos Motorizados de Florida',
  },
  agencyAcronym: 'FLHSMV',
  officialPortalUrl: FL_FAQ_URL,
  officialHandbookUrl: { en: FL_URL, es: FL_URL },
  officialHandbookLabel: {
    en: 'Official Florida Driver License Handbook (flhsmv.gov)',
    es: 'Manual Oficial de Licencias de Florida en español (flhsmv.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 50,
  passingScorePercent: 80,
  passingScoreLabel: {
    en: '80% (40 of 50 correct)',
    es: '80% (40 de 50 correctas)',
  },
  minCorrectCount: 40,
  maxMissesAllowed: 10,
  languagesNote: {
    en: 'FLHSMV publishes the Official Florida Driver License Handbook in English and Spanish. Check flhsmv.gov for current exam language policies at state offices.',
    es: 'FLHSMV publica el manual oficial en español e inglés. Verifica directamente en flhsmv.gov los idiomas disponibles para el examen en cada oficina.',
  },
  summary: {
    en: 'Practice Florida Class E Knowledge Exam rules: 50-question 80% benchmark, headlights with wipers, 4-second spacing, 5-ft school bus median rule, and learner restrictions.',
    es: 'Practica las reglas del examen Clase E de Florida: 50 preguntas (80%), luces con limpiaparabrisas, regla de 4 segundos, autobús escolar (mediana de 5 pies) y restricciones de aprendiz.',
  },
  examFacts: [
    {
      label: { en: 'Official exam length', es: 'Preguntas oficiales' },
      value: { en: '50 multiple-choice Qs', es: '50 preguntas de opción múltiple' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '80% (40/50, max 10 misses)', es: '80% (40/50, máx. 10 fallos)' },
    },
    {
      label: { en: 'Following distance', es: 'Distancia segura' },
      value: { en: 'Minimum 4 seconds', es: 'Mínimo 4 segundos' },
    },
    {
      label: { en: 'Official handbook', es: 'Manual oficial' },
      value: { en: 'English & Spanish (flhsmv.gov)', es: 'Español e inglés (flhsmv.gov)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Headlights in rain', es: 'Luces bajo lluvia' },
      rule: {
        en: 'Headlights must be on whenever windshield wipers are operating due to rain, fog, or smoke. Driving with parking lights alone is illegal.',
        es: 'Debes encender las luces principales siempre que uses los limpiaparabrisas por lluvia, niebla o humo. Usar solo luces de estacionamiento es ilegal.',
      },
      section: 'Headlights · FLHSMV',
    },
    {
      topic: { en: 'School bus median rule', es: 'Autobús escolar y mediana' },
      rule: {
        en: 'Oncoming traffic does not need to stop ONLY when separated by a raised median, physical barrier, or unpaved space at least 5 ft wide (painted lines do NOT count).',
        es: 'El tráfico contrario no se detiene SOLO si hay mediana elevada, barrera física o espacio sin pavimentar de al menos 5 pies (las líneas pintadas NO cuentan).',
      },
      section: 'School Buses · FLHSMV',
    },
    {
      topic: { en: 'Learner license hours', es: 'Horario permiso de aprendiz' },
      rule: {
        en: 'Daylight hours only for the first 3 months; afterward until 10:00 PM. Always accompanied by a licensed driver 21+ in the front passenger seat.',
        es: 'Solo de día los primeros 3 meses; después hasta las 10:00 p. m. Siempre acompañado por conductor con licencia de 21+ años adelante.',
      },
      section: 'Learner License · FLHSMV',
    },
    {
      topic: { en: 'Parking distance rules', es: 'Distancias para estacionar' },
      rule: {
        en: '15 ft fire hydrant · 20 ft crosswalk/fire station · 30 ft stop sign/traffic signal · 50 ft railroad crossing.',
        es: '15 pies de hidrante · 20 pies de cruce peatonal/bomberos · 30 pies de señal de alto/semáforo · 50 pies de cruce ferroviario.',
      },
      section: 'Parking · FLHSMV',
    },
  ],
  guideParagraphs: {
    en: [
      'The Florida Class E Knowledge Exam consists of 50 multiple-choice questions covering Florida traffic laws, road signs, and safe driving practices. You need at least 40 correct answers (80%) to pass.',
      'Florida tests several rules that trip up drivers moving from other states: keeping a minimum 4-second following distance (longer than the 2–3 seconds taught elsewhere), turning on headlights whenever wipers run during rain, knowing the 5-foot unpaved median exception for stopped school buses, and Florida’s 0.02% BAC limit for drivers under 21.',
      'Note on exam language: FLHSMV states that the official Class E exam administered at state centers is conducted in English, while the official study handbook is available in Spanish on flhsmv.gov. Practicing bilingually here helps you understand the rule in Spanish while recognizing the exact English exam wording.',
    ],
    es: [
      'El examen de conocimientos Clase E de Florida tiene 50 preguntas de opción múltiple sobre leyes de tránsito, señales y manejo seguro. Necesitas al menos 40 respuestas correctas (80%) para aprobar.',
      'Florida evalúa reglas muy concretas que suelen causar fallos: distancia mínima de seguimiento de 4 segundos, encender luces siempre que uses limpiaparabrisas bajo lluvia, la excepción de 5 pies sin pavimentar para autobuses escolares y el límite de 0.02% BAC para menores de 21.',
      'Aviso importante sobre el idioma: según FLHSMV, el examen oficial en oficinas estatales se presenta en inglés, aunque el manual oficial está disponible en español. Practicar en ambos idiomas aquí te permite dominar las reglas en español y reconocer los términos exactos en inglés.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions must you get right to pass the Florida Class E exam?',
        es: '¿Cuántas preguntas necesitas acertar en el examen Clase E de Florida?',
      },
      a: {
        en: 'At least 40 out of 50 questions (80%). Up to 10 misses are allowed.',
        es: 'Al menos 40 de 50 preguntas (80%). Puedes fallar hasta 10.',
      },
    },
    {
      q: {
        en: 'When do I NOT have to stop for a school bus in Florida?',
        es: '¿Cuándo NO estás obligado a detenerte por un autobús escolar en Florida?',
      },
      a: {
        en: 'Only when traveling in the opposite direction on a highway divided by a raised barrier or an unpaved space at least 5 feet wide. Painted center turn lanes do NOT exempt you.',
        es: 'Solo si viajas en sentido contrario en una carretera dividida por barrera física o un espacio sin pavimentar de al menos 5 pies. Un carril central pintado NO te exime.',
      },
    },
  ],
  changelog: [
    {
      date: '2026-12-23',
      note: {
        en: 'Initial 20-question bilingual bank verified against official FLHSMV handbook rules.',
        es: 'Banco inicial bilingüe de 20 preguntas verificado contra el manual oficial de FLHSMV.',
      },
    },
  ],
  questions: [
    {
      id: 'fl-01',
      state: 'florida',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the maximum speed limit in a Florida municipal, business, or residential area?',
        es: 'Salvo señalización distinta, ¿cuál es la velocidad máxima en zonas municipales, comerciales o residenciales de Florida?',
      },
      options: { en: ['25 mph', '30 mph', '35 mph', '40 mph'], es: ['25 mph', '30 mph', '35 mph', '40 mph'] },
      correctIndex: 1,
      explanation: {
        en: 'Florida’s statutory speed limit in municipal, business, and residential areas is 30 mph unless otherwise posted.',
        es: 'En Florida el límite legal general en áreas municipales, comerciales y residenciales es 30 mph salvo otra señalización.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits', es: 'Límites de velocidad' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-02',
      state: 'florida',
      category: 'speed-limits',
      prompt: {
        en: 'What is the typical posted speed limit in an active Florida school zone?',
        es: '¿Cuál es el límite típico dentro de una zona escolar activa en Florida?',
      },
      options: { en: ['15 to 20 mph', '25 mph', '30 mph', '35 mph'], es: ['15 a 20 mph', '25 mph', '30 mph', '35 mph'] },
      correctIndex: 0,
      explanation: {
        en: 'Active Florida school zones are typically posted between 15 and 20 mph during school hours or when warning lights flash.',
        es: 'Las zonas escolares activas en Florida suelen estar limitadas entre 15 y 20 mph en horario escolar o con luces intermitentes.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Zones', es: 'Zonas escolares' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-03',
      state: 'florida',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum following distance does the Official Florida Driver License Handbook recommend under normal driving conditions?',
        es: '¿Qué distancia mínima de seguimiento recomienda el Manual Oficial de Florida en condiciones normales?',
      },
      options: { en: ['2 seconds', '3 seconds', '6 seconds', '4 seconds'], es: ['2 segundos', '3 segundos', '6 segundos', '4 segundos'] },
      correctIndex: 3,
      explanation: {
        en: 'Florida recommends a minimum 4-second following distance under normal conditions, and more during rain, fog, or heavy traffic.',
        es: 'Florida recomienda al menos 4 segundos en condiciones normales, y aumentar la distancia en lluvia, niebla o tráfico denso.',
      },
      manualYear: 2026,
      manualSection: { en: 'Following Distance', es: 'Distancia de seguimiento' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-04',
      state: 'florida',
      category: 'lights-weather',
      prompt: {
        en: 'Under Florida law, when must you turn on your headlights during daytime hours?',
        es: 'Según la ley de Florida, ¿cuándo debes encender las luces principales durante el día?',
      },
      options: {
        en: ['Never during daylight', 'Only when driving on toll roads', 'Whenever windshield wipers are in use due to rain, fog, or smoke', 'Only when driving over 55 mph'],
        es: ['Nunca de día', 'Solo en autopistas de peaje', 'Siempre que uses limpiaparabrisas por lluvia, niebla o humo', 'Solo arriba de 55 mph'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Florida law mandates headlights whenever driving in rain, fog, or smoke (whenever wipers are operating). Parking lights alone are illegal while driving.',
        es: 'La ley exige luces encendidas en lluvia, niebla o humo (cuando usas limpiaparabrisas). Circular solo con luces de estacionamiento es ilegal.',
      },
      manualYear: 2026,
      manualSection: { en: 'Headlights & Weather', es: 'Luces y clima' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-05',
      state: 'florida',
      category: 'lights-weather',
      prompt: {
        en: 'When driving in Florida at night, within how many feet must you dim high beams for an oncoming vehicle and a vehicle you are following?',
        es: 'Al conducir de noche en Florida, ¿a cuántos pies debes bajar las luces altas ante un auto de frente y ante uno que sigues?',
      },
      options: {
        en: ['500 ft oncoming / 300 ft following', '300 ft oncoming / 150 ft following', '1,000 ft oncoming / 500 ft following', '200 ft oncoming / 100 ft following'],
        es: ['500 pies de frente / 300 pies siguiendo', '300 pies de frente / 150 pies siguiendo', '1,000 pies de frente / 500 pies siguiendo', '200 pies de frente / 100 pies siguiendo'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Dim high-beam headlights within 500 feet of an approaching vehicle and within 300 feet behind a vehicle ahead.',
        es: 'Baja las luces altas a menos de 500 pies de un vehículo de frente y a menos de 300 pies detrás de otro auto.',
      },
      manualYear: 2026,
      manualSection: { en: 'High Beams', es: 'Luces altas' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-06',
      state: 'florida',
      category: 'right-of-way',
      prompt: {
        en: 'You are traveling opposite a stopped school bus displaying flashing red lights in Florida. When are you NOT required to stop?',
        es: 'Viajas en sentido contrario a un autobús escolar detenido con luces rojas en Florida. ¿Cuándo NO estás obligado a parar?',
      },
      options: {
        en: ['When separated by a painted yellow center lane', 'When separated by a raised median, physical barrier, or unpaved space at least 5 feet wide', 'Whenever the speed limit is 45 mph or higher', 'When traveling in the far right lane'],
        es: ['Si te separa un carril central pintado amarillo', 'Si te separa una mediana elevada, barrera física o espacio sin pavimentar de al menos 5 pies', 'Cuando el límite sea 45 mph o más', 'Si circulas por el carril derecho'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Only a raised median, physical barrier, or unpaved space at least 5 feet wide exempts oncoming traffic. Painted lines and paved center turn lanes do NOT exempt you.',
        es: 'Solo una barrera física, mediana elevada o franja sin pavimentar de al menos 5 pies exime al tráfico contrario; las líneas pintadas NO bastan.',
      },
      manualYear: 2026,
      manualSection: { en: 'School Buses · Medians', es: 'Autobús escolar · Medianas' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-07',
      state: 'florida',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Florida’s Move Over law, if you cannot safely change lanes away from a stopped emergency or disabled vehicle with hazard lights, how fast may you drive?',
        es: 'Bajo la ley Move Over de Florida, si no puedes cambiar de carril junto a un vehículo de emergencia o averiado con intermitentes, ¿a qué velocidad debes bajar?',
      },
      options: {
        en: ['10 mph below the posted limit', '20 mph below the posted limit (5 mph if posted 20 mph or less)', 'Maintain normal highway speed', 'Come to a dead stop in your lane'],
        es: ['10 mph debajo del límite', '20 mph debajo del límite (5 mph si el límite es 20 mph o menos)', 'Mantener la velocidad normal', 'Frenar a cero en tu carril'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Vacate the adjacent lane; if unable to move over safely, slow to 20 mph below the posted speed limit (or 5 mph if the posted limit is 20 mph or less).',
        es: 'Cambia de carril; si no es seguro, reduce 20 mph debajo del límite (o baja a 5 mph si el límite es 20 mph o menos).',
      },
      manualYear: 2026,
      manualSection: { en: 'Move Over Law', es: 'Ley Move Over' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-08',
      state: 'florida',
      category: 'teen-rules',
      prompt: {
        en: 'During the FIRST 3 months with a Florida learner license, when is the learner permitted to drive?',
        es: 'Durante los PRIMEROS 3 meses con permiso de aprendiz en Florida, ¿cuándo puede conducir?',
      },
      options: {
        en: ['Only during daylight hours (accompanied by a licensed driver 21+)', 'Any hour until midnight', 'Alone to school and work', 'Weekends only'],
        es: ['Solo durante el día (con conductor con licencia de 21+ años)', 'A cualquier hora hasta medianoche', 'Solo para ir a la escuela y trabajo', 'Únicamente fines de semana'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Florida learner license holders may drive only during daylight hours for the first 3 months (until 10:00 PM afterward), always with a licensed driver age 21+ in the front passenger seat.',
        es: 'Los primeros 3 meses solo pueden manejar de día (después hasta las 10:00 p. m.), siempre junto a un conductor con licencia de 21+ años adelante.',
      },
      manualYear: 2026,
      manualSection: { en: 'Learner License Restrictions', es: 'Restricciones de permiso de aprendiz' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-09',
      state: 'florida',
      category: 'teen-rules',
      prompt: {
        en: 'After holding a Florida learner license for 3 months, until what time at night may you drive (with a licensed 21+ passenger)?',
        es: 'Después de 3 meses con el permiso de aprendiz en Florida, ¿hasta qué hora puedes manejar (con acompañante de 21+ con licencia)?',
      },
      options: { en: ['8:00 PM', '9:00 PM', 'Midnight', '10:00 PM'], es: ['8:00 p. m.', '9:00 p. m.', 'Medianoche', '10:00 p. m.'] },
      correctIndex: 3,
      explanation: {
        en: 'After the first 3 months of daylight-only driving, Florida learner license holders may drive until 10:00 PM when supervised by a licensed adult age 21+.',
        es: 'Tras los primeros 3 meses, los titulares de permiso de aprendiz en Florida pueden manejar hasta las 10:00 p. m. con supervisor de 21+ años.',
      },
      manualYear: 2026,
      manualSection: { en: 'Learner License Restrictions', es: 'Restricciones de permiso de aprendiz' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-10',
      state: 'florida',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Florida law, what is the zero-tolerance BAC limit for drivers under age 21?',
        es: 'Según la ley de Florida, ¿cuál es el límite de alcohol (BAC) bajo tolerancia cero para menores de 21 años?',
      },
      options: { en: ['0.02% or higher', '0.04% or higher', '0.05% or higher', '0.08% or higher'], es: ['0.02% o más', '0.04% o más', '0.05% o más', '0.08% o más'] },
      correctIndex: 0,
      explanation: {
        en: 'Florida’s zero-tolerance threshold for drivers under 21 is 0.02% BAC. For adult drivers 21+, the DUI threshold is 0.08%.',
        es: 'El límite de tolerancia cero en Florida para menores de 21 es 0.02% BAC. Para adultos de 21+ es 0.08%.',
      },
      manualYear: 2026,
      manualSection: { en: 'DUI & Under-21 Zero Tolerance', es: 'DUI y tolerancia cero (<21)' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-11',
      state: 'florida',
      category: 'alcohol-dui',
      prompt: {
        en: 'At what blood alcohol concentration (BAC) is an adult driver (21+) in Florida legally considered under the influence (DUI)?',
        es: '¿Con qué concentración de alcohol en sangre (BAC) se considera legalmente DUI en adultos (21+) en Florida?',
      },
      options: { en: ['0.02%', '0.05%', '0.08%', '0.12%'], es: ['0.02%', '0.05%', '0.08%', '0.12%'] },
      correctIndex: 2,
      explanation: {
        en: 'Adult drivers (21+) are presumed under the influence at a BAC of 0.08% or higher under Florida law.',
        es: 'Los adultos (21+) se consideran bajo la influencia con un BAC de 0.08% o superior en Florida.',
      },
      manualYear: 2026,
      manualSection: { en: 'DUI Laws', es: 'Leyes de DUI' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-12',
      state: 'florida',
      category: 'safety-sharing',
      prompt: {
        en: 'When passing a bicyclist on a Florida roadway, what minimum distance must your vehicle maintain?',
        es: 'Al rebasar a un ciclista en Florida, ¿qué distancia mínima debes mantener?',
      },
      options: { en: ['1 foot', '2 feet', '6 feet', '3 feet'], es: ['1 pie', '2 pies', '6 pies', '3 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'Florida law requires motorists to leave at least 3 feet of clearance when passing a bicyclist.',
        es: 'La ley de Florida exige dejar al menos 3 pies de distancia libre al rebasar a un ciclista.',
      },
      manualYear: 2026,
      manualSection: { en: 'Sharing the Road · Bicycles', es: 'Compartir la vía · Bicicletas' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-13',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'How close to a fire hydrant is it illegal to park in Florida?',
        es: '¿A menos de cuántos pies de un hidrante es ilegal estacionarse en Florida?',
      },
      options: { en: ['5 feet', '10 feet', '15 feet', '30 feet'], es: ['5 pies', '10 pies', '15 pies', '30 pies'] },
      correctIndex: 2,
      explanation: {
        en: 'Never park within 15 feet of a fire hydrant in Florida.',
        es: 'Nunca te estaciones a menos de 15 pies de un hidrante en Florida.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Restrictions', es: 'Restricciones de estacionamiento' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-14',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'In Florida, you must not park within how many feet of a crosswalk at an intersection?',
        es: 'En Florida, ¿a menos de cuántos pies de un cruce peatonal en una intersección está prohibido estacionarse?',
      },
      options: { en: ['10 feet', '20 feet', '35 feet', '50 feet'], es: ['10 pies', '20 pies', '35 pies', '50 pies'] },
      correctIndex: 1,
      explanation: {
        en: 'Florida forbids parking within 20 feet of a crosswalk at an intersection (and within 20 feet of a fire/ambulance station entrance).',
        es: 'Florida prohíbe estacionarse a menos de 20 pies de un cruce peatonal o de la entrada de una estación de bomberos/ambulancias.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Restrictions', es: 'Restricciones de estacionamiento' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-15',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'What is the minimum parking distance from a stop sign or traffic signal in Florida?',
        es: '¿Cuál es la distancia mínima para estacionar antes de una señal de alto o semáforo en Florida?',
      },
      options: { en: ['15 feet', '20 feet', '30 feet', '50 feet'], es: ['15 pies', '20 pies', '30 pies', '50 pies'] },
      correctIndex: 2,
      explanation: {
        en: 'You may not park within 30 feet of a stop sign, flashing beacon, or traffic signal on the roadside.',
        es: 'No puedes estacionarte a menos de 30 pies de una señal de alto, luz intermitente o semáforo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Restrictions', es: 'Restricciones de estacionamiento' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-16',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'When parking facing DOWNHILL next to a curb in Florida, which way should your front wheels point?',
        es: 'Al estacionarte cuesta ABAJO junto a una banqueta en Florida, ¿hacia dónde deben apuntar tus llantas delanteras?',
      },
      options: { en: ['Toward the curb (right)', 'Away from the curb (left)', 'Straight ahead', 'Either direction'], es: ['Hacia la banqueta (derecha)', 'Lejos de la banqueta (izquierda)', 'Rectas hacia el frente', 'Cualquier dirección'] },
      correctIndex: 0,
      explanation: {
        en: 'Turn front wheels toward the curb (right) when parking downhill so the curb blocks the car if brakes fail.',
        es: 'Gira las llantas delanteras hacia la banqueta (derecha) en bajada para que el cordón detenga el auto si fallan los frenos.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking on Hills', es: 'Estacionamiento en pendientes' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-17',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'When parking facing UPHILL with a curb in Florida, which way should your front wheels be turned?',
        es: 'Al estacionarte cuesta ARRIBA con banqueta en Florida, ¿hacia dónde giras las llantas delanteras?',
      },
      options: { en: ['Toward the curb (right)', 'Straight ahead', 'Toward the rear', 'Away from the curb (left)'], es: ['Hacia la banqueta (derecha)', 'Rectas', 'Hacia atrás', 'Lejos de la banqueta (izquierda)'] },
      correctIndex: 3,
      explanation: {
        en: 'Point the front wheels away from the curb (left) so the back of the front tire catches against the curb if the vehicle rolls back.',
        es: 'Apunta las llantas hacia afuera (izquierda) para que la parte trasera de la rueda se apoye contra la banqueta si retrocede.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking on Hills', es: 'Estacionamiento en pendientes' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-18',
      state: 'florida',
      category: 'signs',
      prompt: {
        en: 'What does a pennant-shaped yellow sign posted on the left side of a two-way road indicate?',
        es: '¿Qué indica un banderín triangular amarillo colocado del lado izquierdo de una carretera de doble sentido?',
      },
      options: { en: ['Yield to left turns', 'Beginning of a no-passing zone', 'School zone ahead', 'Railroad tracks ahead'], es: ['Ceder el paso a giros izquierdos', 'Inicio de una zona de no rebasar', 'Zona escolar adelante', 'Vías de tren adelante'] },
      correctIndex: 1,
      explanation: {
        en: 'The yellow pennant is used exclusively to warn drivers on the left side of the road that a no-passing zone begins.',
        es: 'El banderín amarillo señala exclusivamente el inicio de una zona donde está prohibido rebasar.',
      },
      manualYear: 2026,
      manualSection: { en: 'Traffic Signs & Shapes', es: 'Señales y formas' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-19',
      state: 'florida',
      category: 'parking',
      prompt: {
        en: 'How close to a railroad crossing is it illegal to park in Florida?',
        es: '¿A menos de cuántos pies de un cruce ferroviario es ilegal estacionarse en Florida?',
      },
      options: { en: ['15 feet', '25 feet', '30 feet', '50 feet'], es: ['15 pies', '25 pies', '30 pies', '50 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'Do not park within 50 feet of a railroad crossing in Florida.',
        es: 'En Florida está prohibido estacionarse a menos de 50 pies de un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Restrictions', es: 'Restricciones de estacionamiento' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'fl-20',
      state: 'florida',
      category: 'lights-weather',
      prompt: {
        en: 'Is it legal in Florida to drive with only your parking lights turned on instead of headlights during dusk or rain?',
        es: '¿Es legal en Florida conducir solo con las luces de estacionamiento en lugar de las principales durante lluvia o al anochecer?',
      },
      options: {
        en: ['Yes, if driving under 30 mph', 'Yes, inside city limits', 'No — parking lights may not replace headlights when driving', 'Yes, if streetlights are on'],
        es: ['Sí, a menos de 30 mph', 'Sí, dentro de la ciudad', 'No — las luces de estacionamiento no sustituyen a las principales', 'Sí, si hay alumbrado público'],
      },
      correctIndex: 2,
      explanation: {
        en: 'It is illegal in Florida to drive using only parking lights in place of headlights during twilight, darkness, or inclement weather.',
        es: 'Es ilegal en Florida conducir solo con luces de estacionamiento cuando se requieren luces principales (noche, lluvia o poca visibilidad).',
      },
      manualYear: 2026,
      manualSection: { en: 'Headlights', es: 'Luces principales' },
      sourceUrl: { en: FL_URL, es: FL_URL },
      lastVerified: VERIFIED,
    },
  ],
};
