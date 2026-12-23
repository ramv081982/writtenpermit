import type { StateExamSpec } from '../../types/permit';

const CA_EN_URL = 'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/';
const CA_ES_URL = 'https://www.dmv.ca.gov/portal/file/california-driver-handbook-spanish-pdf/';
const VERIFIED = '2026-12-23';

export const CALIFORNIA_SPEC: StateExamSpec = {
  slug: 'california',
  stateCode: 'CA',
  stateName: { en: 'California', es: 'California' },
  agencyName: {
    en: 'California Department of Motor Vehicles',
    es: 'Departamento de Vehículos Motorizados de California',
  },
  agencyAcronym: 'CA DMV',
  officialPortalUrl: 'https://www.dmv.ca.gov/portal/handbooks/',
  officialHandbookUrl: { en: CA_EN_URL, es: CA_ES_URL },
  officialHandbookLabel: {
    en: 'California Driver’s Handbook (dmv.ca.gov)',
    es: 'Manual del Automovilista de California PDF (dmv.ca.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 46,
  altExamLabel: {
    en: '46 Qs (under 18, 38 to pass) · 36 Qs (18+, 30 to pass)',
    es: '46 preg. (<18 años, 38 para aprobar) · 36 preg. (18+, 30 para aprobar)',
  },
  passingScorePercent: 83,
  passingScoreLabel: {
    en: '38/46 (under 18) · 30/36 (18+)',
    es: '38/46 (<18 años) · 30/36 (18+)',
  },
  minCorrectCount: 38,
  maxMissesAllowed: 8,
  languagesNote: {
    en: 'CA DMV administers the written knowledge test in English, Spanish, and dozens of additional languages.',
    es: 'El DMV de California aplica el examen escrito en español, inglés y decenas de idiomas adicionales.',
  },
  summary: {
    en: 'Practice California Class C permit rules, including AB 413 Daylighting (20 ft crosswalk rule), hill parking, 3-second spacing, and provisional teen restrictions.',
    es: 'Practica las reglas Clase C de California: ley AB 413 de visibilidad en cruces (20 pies), estacionamiento en pendientes, regla de 3 segundos y restricciones juveniles.',
  },
  examFacts: [
    {
      label: { en: 'Under 18 exam', es: 'Examen menores de 18' },
      value: { en: '46 Qs (38 to pass, max 8 misses)', es: '46 preg. (38 correctas, máx. 8 fallos)' },
    },
    {
      label: { en: 'Adult (18+) exam', es: 'Examen adultos (18+)' },
      value: { en: '36 Qs (30 to pass, max 6 misses)', es: '36 preg. (30 correctas, máx. 6 fallos)' },
    },
    {
      label: { en: 'Attempts per application', es: 'Intentos por solicitud' },
      value: { en: '3 attempts (minors wait 7 days)', es: '3 intentos (menores esperan 7 días)' },
    },
    {
      label: { en: 'Official manual', es: 'Manual oficial' },
      value: { en: 'Free English & Spanish (.gov)', es: 'Gratis en español e inglés (.gov)' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Daylighting Law (AB 413)', es: 'Ley AB 413 (Cruces peatonales)' },
      rule: {
        en: 'No parking or stopping within 20 ft of the approach side of a marked or unmarked crosswalk (15 ft with curb extension), even without red paint.',
        es: 'Prohibido estacionar o detenerse a menos de 20 pies antes de un cruce peatonal marcado o no marcado (15 pies si hay extensión de banqueta), aunque no esté pintado de rojo.',
      },
      section: 'Parking · AB 413',
    },
    {
      topic: { en: 'Default speed limits', es: 'Límites de velocidad generales' },
      rule: {
        en: '15 mph in alleys; 25 mph in residential/business districts; 55 mph on two-lane undivided highways; 65 mph on most highways unless posted.',
        es: '15 mph en callejones; 25 mph en zonas residenciales/comerciales; 55 mph en carreteras de 2 carriles sin divisor; 65 mph en la mayoría de autopistas salvo señalización.',
      },
      section: 'Speed Limits',
    },
    {
      topic: { en: 'BAC legal limits', es: 'Límites de alcohol (BAC)' },
      rule: {
        en: '0.08% for drivers 21+; 0.01% zero tolerance for drivers under 21; 0.04% for commercial drivers.',
        es: '0.08% para mayores de 21; 0.01% tolerancia cero para menores de 21; 0.04% para conductores comerciales.',
      },
      section: 'Alcohol & Drugs',
    },
    {
      topic: { en: 'Provisional teen curfew', es: 'Horario provisional (menores)' },
      rule: {
        en: 'First 12 months: no driving between 11:00 PM and 5:00 AM without a qualified supervising adult or valid exemption.',
        es: 'Primeros 12 meses: prohibido conducir entre 11:00 p. m. y 5:00 a. m. sin adulto supervisor calificado o excepción válida.',
      },
      section: 'Provisional License',
    },
  ],
  guideParagraphs: {
    en: [
      'California splits its Class C written knowledge test by age: applicants under 18 answer 46 multiple-choice questions (passing with 38 correct, up to 8 misses), while adults 18 and older answer 36 questions (passing with 30 correct, up to 6 misses). Each paid application covers up to three attempts, and minors who fail must wait seven calendar days before retesting.',
      'Unlike many free practice sites that recycle generic rules, every question below checks a specific California Driver’s Handbook rule — including AB 413 Daylighting (20 ft crosswalk parking ban even without painted curbs), 15 mph alleys, 55 mph two-lane undivided highways, California’s 0.01% under-21 BAC rule, and three-foot bicycle clearance.',
      'Note that California publishes both English and Spanish versions of its official handbook directly on dmv.ca.gov. Always double-check fee amounts and testing appointments directly on the official portal before visiting a field office.',
    ],
    es: [
      'El examen escrito Clase C de California cambia según tu edad: menores de 18 años responden 46 preguntas (aprueban con 38 correctas, máximo 8 fallos) y adultos de 18 o más responden 36 preguntas (aprueban con 30 correctas, máximo 6 fallos). Cada solicitud cubre hasta tres intentos y los menores deben esperar 7 días calendario antes de repetirlo si reprueban.',
      'A diferencia de los sitios que copian preguntas genéricas sin revisar, cada reactivo de este simulador verifica una regla real del Manual del Automovilista de California: la ley AB 413 (prohibición de estacionarse a 20 pies de un cruce peatonal aunque no haya pintura roja), 15 mph en callejones, 55 mph en carreteras de dos carriles sin división, tolerancia cero de 0.01% BAC para menores de 21 y 3 pies para rebasar ciclistas.',
      'El DMV de California publica el manual oficial en español e inglés en dmv.ca.gov. Confirma siempre tarifas y citas en el portal oficial antes de acudir a tu oficina.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions can you miss on the California DMV permit test?',
        es: '¿Cuántas preguntas puedes fallar en el examen del DMV de California?',
      },
      a: {
        en: 'Drivers under 18 take 46 questions and may miss up to 8 (38 correct to pass). Adults 18+ take 36 questions and may miss up to 6 (30 correct to pass).',
        es: 'Menores de 18 responden 46 preguntas y pueden fallar hasta 8 (38 correctas). Adultos de 18+ responden 36 preguntas y pueden fallar hasta 6 (30 correctas).',
      },
    },
    {
      q: {
        en: 'Can I take the California written driving test in Spanish?',
        es: '¿Puedo hacer el examen escrito de California en español?',
      },
      a: {
        en: 'Yes. The CA DMV offers the written knowledge test and the official California Driver’s Handbook in Spanish at no extra charge.',
        es: 'Sí. El DMV de California ofrece tanto el examen escrito como el Manual del Automovilista oficial en español sin costo adicional.',
      },
    },
    {
      q: {
        en: 'What changed with California’s AB 413 Daylighting parking law?',
        es: '¿Qué exige la ley AB 413 de estacionamiento en cruces peatonales?',
      },
      a: {
        en: 'You may not park or stop within 20 feet of the approach side of any marked or unmarked crosswalk (15 feet with a curb extension), whether or not the curb is painted red.',
        es: 'No puedes estacionarte ni detenerte a menos de 20 pies antes de un cruce peatonal marcado o no marcado (15 pies si tiene extensión de banqueta), aunque la acera no esté pintada de rojo.',
      },
    },
  ],
  changelog: [
    {
      date: '2026-12-23',
      note: {
        en: 'Initial 20-question bilingual bank verified against dmv.ca.gov rules, including AB 413 Daylighting.',
        es: 'Banco inicial bilingüe de 20 preguntas verificado contra dmv.ca.gov, incluyendo la ley AB 413.',
      },
    },
  ],
  questions: [
    {
      id: 'ca-01',
      state: 'california',
      category: 'parking',
      prompt: {
        en: 'Under California’s AB 413 Daylighting law, how far from the approach side of a marked or unmarked crosswalk must you avoid parking, even if the curb is NOT painted red?',
        es: 'Según la ley AB 413 de California, ¿a qué distancia antes de un cruce peatonal marcado o no marcado está prohibido estacionarse, aunque la banqueta NO esté pintada de rojo?',
      },
      options: {
        en: ['10 feet', '15 feet everywhere', '30 feet', '20 feet (15 feet with a curb extension)'],
        es: ['10 pies', '15 pies en todos los casos', '30 pies', '20 pies (15 pies si hay extensión de banqueta)'],
      },
      correctIndex: 3,
      explanation: {
        en: 'AB 413 prohibits parking or stopping within 20 feet of the vehicle-approach side of any marked or unmarked crosswalk (15 feet where a curb extension exists) to keep pedestrians visible.',
        es: 'La ley AB 413 prohíbe estacionar o detenerse a menos de 20 pies en el lado de aproximación de un cruce peatonal (15 pies si hay extensión de banqueta) para mantener visibles a los peatones.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking & Daylighting (AB 413)', es: 'Estacionamiento y cruces (AB 413)' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-02',
      state: 'california',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the maximum speed limit inside a California alley?',
        es: 'Salvo señalización distinta, ¿cuál es el límite máximo de velocidad en un callejón de California?',
      },
      options: { en: ['15 mph', '20 mph', '25 mph', '10 mph'], es: ['15 mph', '20 mph', '25 mph', '10 mph'] },
      correctIndex: 0,
      explanation: {
        en: 'In California, the maximum speed limit in any alley is 15 mph because sightlines are narrow and pedestrians or backing vehicles can appear suddenly.',
        es: 'En California la velocidad máxima en callejones es de 15 mph porque la visibilidad es limitada y pueden salir peatones o autos en reversa.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits · Prima Facie', es: 'Límites de velocidad' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-03',
      state: 'california',
      category: 'speed-limits',
      prompt: {
        en: 'What is the default maximum speed limit in a California business or residential district when no speed sign is posted?',
        es: '¿Cuál es el límite máximo de velocidad en una zona residencial o comercial de California cuando no hay letrero?',
      },
      options: { en: ['25 mph', '20 mph', '30 mph', '35 mph'], es: ['25 mph', '20 mph', '30 mph', '35 mph'] },
      correctIndex: 0,
      explanation: {
        en: 'California sets a default speed limit of 25 mph in business and residential districts unless a different limit is officially posted.',
        es: 'California fija un límite general de 25 mph en zonas residenciales y comerciales salvo que una señal indique otra velocidad.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits · Residential/Business', es: 'Límites de velocidad' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-04',
      state: 'california',
      category: 'speed-limits',
      prompt: {
        en: 'What is the maximum speed limit on a two-lane undivided California highway unless otherwise posted?',
        es: '¿Cuál es el límite máximo de velocidad en una carretera de dos carriles sin divisor en California, salvo señal distinta?',
      },
      options: { en: ['45 mph', '50 mph', '65 mph', '55 mph'], es: ['45 mph', '50 mph', '65 mph', '55 mph'] },
      correctIndex: 3,
      explanation: {
        en: 'California caps two-lane undivided highways (and vehicles towing trailers) at 55 mph unless posted lower or higher. Most multi-lane highways default to 65 mph.',
        es: 'En carreteras de dos carriles sin división (y vehículos con remolque) el límite máximo es 55 mph salvo señal distinta. En la mayoría de autopistas es 65 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'Speed Limits · Highways', es: 'Límites de velocidad · Carreteras' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-05',
      state: 'california',
      category: 'parking',
      prompt: {
        en: 'How close may you legally park to a fire hydrant in California?',
        es: '¿A qué distancia mínima debes estacionarte de un hidrante (boca de incendios) en California?',
      },
      options: { en: ['5 feet', '10 feet', '25 feet', '15 feet'], es: ['5 pies', '10 pies', '25 pies', '15 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'You may not park, stop, or leave a vehicle standing within 15 feet of a fire hydrant or a fire station driveway.',
        es: 'No puedes estacionarte ni detenerte a menos de 15 pies de un hidrante o del acceso de una estación de bomberos.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking Restrictions', es: 'Restricciones de estacionamiento' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-06',
      state: 'california',
      category: 'parking',
      prompt: {
        en: 'When parking facing UPHILL next to a curb in California, which way should you turn your front wheels?',
        es: 'Al estacionarte cuesta ARRIBA junto a una banqueta (acera) en California, ¿hacia dónde debes girar las llantas delanteras?',
      },
      options: {
        en: ['Away from the curb (left)', 'Toward the curb (right)', 'Straight ahead', 'Alternating by transmission type'],
        es: ['Lejos de la banqueta (izquierda)', 'Hacia la banqueta (derecha)', 'Rectas hacia el frente', 'Depende del tipo de transmisión'],
      },
      correctIndex: 0,
      explanation: {
        en: 'Turn the front wheels away from the curb (left) and let the vehicle roll back gently until the tire rests against the curb so it cannot roll into traffic.',
        es: 'Gira las llantas delanteras hacia afuera (izquierda) y deja rodar suavemente el auto hacia atrás hasta tocar la banqueta para bloquear el movimiento.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking on a Hill', es: 'Estacionamiento en pendientes' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-07',
      state: 'california',
      category: 'parking',
      prompt: {
        en: 'When parking on a California hill with NO curb (either uphill or downhill), which way should your front wheels face?',
        es: 'Al estacionarte en una pendiente SIN banqueta en California (ya sea subida o bajada), ¿hacia dónde debes girar las llantas delanteras?',
      },
      options: {
        en: ['Left toward traffic', 'Straight ahead', 'Right toward the edge/shoulder of the road', 'Toward the nearest intersection'],
        es: ['Izquierda hacia los carriles', 'Rectas hacia el frente', 'Derecha hacia la orilla o acotamiento', 'Hacia la esquina más cercana'],
      },
      correctIndex: 2,
      explanation: {
        en: 'With no curb to catch the wheel, turn your front wheels to the right so the vehicle rolls off the roadway rather than into moving traffic if the brakes fail.',
        es: 'Sin banqueta que detenga la rueda, gíralas hacia la derecha para que el auto salga hacia la orilla y no hacia el tráfico si fallan los frenos.',
      },
      manualYear: 2026,
      manualSection: { en: 'Parking on a Hill', es: 'Estacionamiento en pendientes' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-08',
      state: 'california',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under California’s Zero Tolerance law, what BAC level makes it illegal for a driver under age 21 to operate a vehicle?',
        es: 'Bajo la ley de tolerancia cero de California, ¿desde qué nivel de alcohol en sangre (BAC) es ilegal manejar si eres menor de 21 años?',
      },
      options: { en: ['0.08% or higher', '0.04% or higher', '0.02% or higher', '0.01% or higher'], es: ['0.08% o más', '0.04% o más', '0.02% o más', '0.01% o más'] },
      correctIndex: 3,
      explanation: {
        en: 'For drivers under 21 in California, driving with a BAC of 0.01% or higher on a PAS or chemical test violates zero tolerance and can trigger a one-year suspension.',
        es: 'Para menores de 21 años en California, un BAC de 0.01% o más viola la ley de tolerancia cero y puede resultar en un año de suspensión.',
      },
      manualYear: 2026,
      manualSection: { en: 'Alcohol & Drugs · Under 21', es: 'Alcohol y drogas · Menores de 21' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-09',
      state: 'california',
      category: 'alcohol-dui',
      prompt: {
        en: 'What is the legal BAC limit at or above which an adult (21+) driving a standard passenger vehicle in California is guilty of DUI?',
        es: '¿Cuál es el límite legal de alcohol en sangre (BAC) para un adulto (21+) que maneja un auto particular en California?',
      },
      options: { en: ['0.08%', '0.05%', '0.10%', '0.12%'], es: ['0.08%', '0.05%', '0.10%', '0.12%'] },
      correctIndex: 0,
      explanation: {
        en: 'California prohibits drivers aged 21 and older from operating a passenger vehicle with a BAC of 0.08% or higher (and you can still be cited below 0.08% if impaired).',
        es: 'En California es ilegal manejar un auto particular con un BAC de 0.08% o más si tienes 21 años o más (y aún menos si tu capacidad está afectada).',
      },
      manualYear: 2026,
      manualSection: { en: 'Alcohol & Drugs · DUI', es: 'Alcohol y drogas · DUI' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-10',
      state: 'california',
      category: 'teen-rules',
      prompt: {
        en: 'During the first 12 months with a California provisional driver’s license (under 18), during which hours are you restricted from driving alone?',
        es: 'Durante los primeros 12 meses con licencia provisional de California (menor de 18), ¿en qué horario NO puedes manejar solo?',
      },
      options: {
        en: ['9:00 PM to 6:00 AM', '10:00 PM to 5:00 AM', '11:00 PM to 5:00 AM', 'Midnight to 4:00 AM'],
        es: ['9:00 p. m. a 6:00 a. m.', '10:00 p. m. a 5:00 a. m.', '11:00 p. m. a 5:00 a. m.', 'Medianoche a 4:00 a. m.'],
      },
      correctIndex: 2,
      explanation: {
        en: 'For the first 12 months, provisional drivers may not drive between 11:00 PM and 5:00 AM without a licensed parent/guardian, adult 25+, or qualifying exemption.',
        es: 'Durante los primeros 12 meses no puedes manejar entre 11:00 p. m. y 5:00 a. m. sin padre/tutor con licencia, adulto de 25+ o excepción autorizada.',
      },
      manualYear: 2026,
      manualSection: { en: 'Provisional License Restrictions', es: 'Restricciones de licencia provisional' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-11',
      state: 'california',
      category: 'lights-weather',
      prompt: {
        en: 'In California, you must dim your high-beam headlights to low beams within how many feet of an oncoming vehicle?',
        es: 'En California, ¿a cuántos pies de un vehículo que viene de frente debes bajar las luces altas a bajas?',
      },
      options: { en: ['200 feet', '300 feet', '500 feet', '1,000 feet'], es: ['200 pies', '300 pies', '500 pies', '1,000 pies'] },
      correctIndex: 2,
      explanation: {
        en: 'California requires dimming high beams within 500 feet of an approaching vehicle and within 300 feet of a vehicle you are following.',
        es: 'Debes cambiar a luces bajas dentro de los 500 pies de un vehículo que viene de frente y a 300 pies del vehículo que sigues.',
      },
      manualYear: 2026,
      manualSection: { en: 'Safe Driving · Headlights', es: 'Conducción segura · Luces' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-12',
      state: 'california',
      category: 'lights-weather',
      prompt: {
        en: 'When following behind another vehicle at night in California, at what distance must you switch from high beams to low beams?',
        es: 'Al circular detrás de otro vehículo de noche en California, ¿a qué distancia debes cambiar de luces altas a bajas?',
      },
      options: { en: ['150 feet', '500 feet', '750 feet', '300 feet'], es: ['150 pies', '500 pies', '750 pies', '300 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'High beams must be dimmed within 300 feet behind another vehicle so you do not blind the driver ahead in their mirrors.',
        es: 'Debes bajar las luces dentro de los 300 pies detrás de otro auto para no deslumbrar al conductor por sus espejos.',
      },
      manualYear: 2026,
      manualSection: { en: 'Safe Driving · Headlights', es: 'Conducción segura · Luces' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-13',
      state: 'california',
      category: 'safety-sharing',
      prompt: {
        en: 'When passing a bicyclist traveling in the same direction in California, what minimum distance of clearance must you leave?',
        es: 'Al rebasar a un ciclista que va en tu mismo sentido en California, ¿qué separación mínima debes dejar?',
      },
      options: { en: ['2 feet', '3 feet', '6 feet', 'One full car length'], es: ['2 pies', '3 pies', '6 pies', 'El largo de un auto'] },
      correctIndex: 1,
      explanation: {
        en: 'California law requires at least 3 feet of clearance when passing a bicyclist — or changing lanes / slowing down if you cannot pass safely with 3 feet of space.',
        es: 'La ley exige al menos 3 pies de distancia libre al rebasar a un ciclista; si no hay espacio, reduce velocidad o cambia de carril.',
      },
      manualYear: 2026,
      manualSection: { en: 'Sharing the Road · Bicyclists', es: 'Compartir la vía · Ciclistas' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-14',
      state: 'california',
      category: 'safety-sharing',
      prompt: {
        en: 'Under normal dry driving conditions, what following-distance rule does the California Driver’s Handbook recommend?',
        es: 'En condiciones secas normales, ¿qué regla de distancia de seguimiento recomienda el Manual del Automovilista de California?',
      },
      options: {
        en: ['One-second rule', 'Three-second rule', 'One car length per 20 mph only', 'Ten-second rule'],
        es: ['Regla de 1 segundo', 'Regla de 3 segundos', 'Un auto por cada 20 mph únicamente', 'Regla de 10 segundos'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Use the three-second rule: count "one thousand one, one thousand two, one thousand three" after the car ahead passes a fixed marker. Increase the gap in bad weather.',
        es: 'Aplica la regla de los 3 segundos contando desde que el auto de adelante pasa un punto fijo. Aumenta la distancia si hay mal clima.',
      },
      manualYear: 2026,
      manualSection: { en: 'Safe Driving · Following Distance', es: 'Conducción segura · Distancia' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-15',
      state: 'california',
      category: 'right-of-way',
      prompt: {
        en: 'Two vehicles arrive at an uncontrolled California four-way stop at the exact same moment. Who has the right-of-way?',
        es: 'Dos autos llegan exactamente al mismo tiempo a un alto de cuatro vías en California. ¿Quién tiene el derecho de paso?',
      },
      options: {
        en: ['The vehicle on the left', 'The larger vehicle', 'The vehicle on the right', 'Whichever flashes headlights first'],
        es: ['El vehículo de la izquierda', 'El vehículo más grande', 'El vehículo de la derecha', 'Quien encienda primero las luces'],
      },
      correctIndex: 2,
      explanation: {
        en: 'When two vehicles reach an intersection simultaneously, yield to the driver on your right. Remember no one should insist on the right-of-way if a crash could result.',
        es: 'Si dos autos llegan al mismo tiempo, cede el paso al vehículo de tu derecha. Nunca fuerces la preferencia si hay riesgo de choque.',
      },
      manualYear: 2026,
      manualSection: { en: 'Right-of-Way Rules', es: 'Derecho de paso' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-16',
      state: 'california',
      category: 'safety-sharing',
      prompt: {
        en: 'An emergency vehicle with flashing red lights and siren approaches behind you on a California street. What must you do?',
        es: 'Un vehículo de emergencia con luces rojas intermitentes y sirena se acerca detrás de ti en California. ¿Qué debes hacer?',
      },
      options: {
        en: ['Stop right in the middle of an intersection', 'Drive to the right edge of the road and stop until it passes', 'Speed up to stay ahead of it', 'Move into the left lane and maintain speed'],
        es: ['Detenerte justo en medio del cruce', 'Orillarte a la derecha y detenerte hasta que pase', 'Acelerar para no estorbar', 'Pasarte al carril izquierdo a la misma velocidad'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Pull smoothly to the right edge of the roadway and stop completely — never stop inside an intersection — and remain stopped until the emergency vehicle has passed.',
        es: 'Oríllate hacia el borde derecho y detente por completo sin bloquear intersecciones hasta que pase el vehículo de emergencia.',
      },
      manualYear: 2026,
      manualSection: { en: 'Emergency Vehicles', es: 'Vehículos de emergencia' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-17',
      state: 'california',
      category: 'right-of-way',
      prompt: {
        en: 'When approaching a pedestrian crossing inside a crosswalk without a traffic signal in California, what must you do?',
        es: 'Al acercarte a un peatón dentro de un cruce peatonal sin semáforo en California, ¿qué debes hacer?',
      },
      options: {
        en: ['Sound your horn and drive around them', 'Slow down or stop to yield the right-of-way to the pedestrian', 'Proceed if they are in the second half of the lane', 'Speed up before they reach your lane'],
        es: ['Tocar el claxon y rodearlo', 'Reducir velocidad o detenerte para cederle el paso', 'Avanzar si ya cruzó la mitad de tu carril', 'Acelerar antes de que llegue a tu carril'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Pedestrians have the right-of-way at marked and unmarked crosswalks. Do not pass another vehicle stopped at a crosswalk because it may be shielding a crossing pedestrian.',
        es: 'Los peatones tienen preferencia en cruces marcados o no marcados. Nunca rebases a un auto detenido en un cruce peatonal.',
      },
      manualYear: 2026,
      manualSection: { en: 'Pedestrians & Crosswalks', es: 'Peatones y cruces' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-18',
      state: 'california',
      category: 'safety-sharing',
      prompt: {
        en: 'When driving in California, when are you allowed to hold and read or text on a handheld mobile phone?',
        es: 'Mientras conduces en California, ¿cuándo está permitido sostener el celular en la mano para leer o enviar mensajes?',
      },
      options: {
        en: ['Never while driving — only hands-free or voice-operated use is allowed for adults', 'When stopped at a red light', 'When driving under 25 mph', 'Any time on rural highways'],
        es: ['Nunca mientras conduces — adultos solo pueden usar manos libres o voz', 'Al detenerte en luz roja', 'Al ir a menos de 25 mph', 'Siempre en carreteras rurales'],
      },
      correctIndex: 0,
      explanation: {
        en: 'California bans holding a phone while operating a vehicle (including stopped at traffic signals). Drivers under 18 may not use even hands-free devices except for emergencies.',
        es: 'California prohíbe sostener el celular mientras manejas (incluso en semáforo rojo). Menores de 18 tampoco pueden usar manos libres salvo en emergencias.',
      },
      manualYear: 2026,
      manualSection: { en: 'Distracted Driving', es: 'Conducción distraída' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-19',
      state: 'california',
      category: 'signs',
      prompt: {
        en: 'What must you do at a flashing RED traffic signal at a California intersection?',
        es: '¿Qué debes hacer ante una luz ROJA intermitente en una intersección de California?',
      },
      options: {
        en: ['Slow down and proceed without stopping', 'Stop completely, yield to cross traffic and pedestrians, then proceed when safe', 'Wait until the light turns solid green', 'Turn right only'],
        es: ['Bajar velocidad y cruzar sin parar', 'Hacer alto total, ceder el paso y avanzar cuando sea seguro', 'Esperar hasta que cambie a verde fijo', 'Solo girar a la derecha'],
      },
      correctIndex: 1,
      explanation: {
        en: 'A flashing red signal means the same as a STOP sign: make a complete stop, yield right-of-way, and continue only when safe.',
        es: 'La luz roja intermitente equivale a una señal de ALTO: detente por completo, cede el paso y continúa solo cuando sea seguro.',
      },
      manualYear: 2026,
      manualSection: { en: 'Traffic Signals', es: 'Semáforos y señales' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'ca-20',
      state: 'california',
      category: 'lights-weather',
      prompt: {
        en: 'On a wet California road, your tires lose contact with the pavement and start hydroplaning. What should you do first?',
        es: 'En una carretera mojada de California tus llantas pierden contacto con el pavimento (acuaplaneo). ¿Qué debes hacer primero?',
      },
      options: {
        en: ['Slam on the brakes firmly', 'Steer sharply toward the shoulder', 'Ease off the gas pedal slowly and hold the steering wheel straight', 'Shift into reverse'],
        es: ['Pisar el freno a fondo de inmediato', 'Girar bruscamente al acotamiento', 'Soltar suavemente el acelerador y mantener el volante firme', 'Cambiar a reversa'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Gradually ease off the accelerator, avoid sudden braking or sharp steering, and let the tires slow down until they regain traction on the pavement.',
        es: 'Suelta gradualmente el acelerador sin frenar ni girar brusco hasta que las llantas recuperen agarre con el pavimento.',
      },
      manualYear: 2026,
      manualSection: { en: 'Weather & Road Hazards', es: 'Clima y peligros en la vía' },
      sourceUrl: { en: CA_EN_URL, es: CA_ES_URL },
      lastVerified: VERIFIED,
    },
  ],
};
