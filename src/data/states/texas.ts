import type { StateExamSpec } from '../../types/permit';

const TX_EN_URL = 'https://www.dps.texas.gov/internetforms/Forms/DL-7.pdf';
const TX_ES_URL = 'https://www.dps.texas.gov/internetforms/Forms/DL-7S.pdf';
const VERIFIED = '2026-12-23';

export const TEXAS_SPEC: StateExamSpec = {
  slug: 'texas',
  stateCode: 'TX',
  stateName: { en: 'Texas', es: 'Texas' },
  agencyName: {
    en: 'Texas Department of Public Safety',
    es: 'Departamento de Seguridad Pública de Texas',
  },
  agencyAcronym: 'TxDPS',
  officialPortalUrl: 'https://www.dps.texas.gov/section/driver-license',
  officialHandbookUrl: { en: TX_EN_URL, es: TX_ES_URL },
  officialHandbookLabel: {
    en: 'Texas Driver Handbook DL-7 PDF (dps.texas.gov)',
    es: 'Manual del Conductor de Texas DL-7S PDF (dps.texas.gov)',
  },
  manualYear: 2026,
  lastVerified: VERIFIED,
  officialQuestionCount: 30,
  altExamLabel: {
    en: '30 Qs (15 Traffic Laws + 15 Highway Signs)',
    es: '30 preg. (15 Leyes de Tránsito + 15 Señales)',
  },
  passingScorePercent: 70,
  passingScoreLabel: {
    en: '70% (21 of 30 correct)',
    es: '70% (21 de 30 correctas)',
  },
  minCorrectCount: 21,
  maxMissesAllowed: 9,
  languagesNote: {
    en: 'Texas publishes official DL-7 (English) and DL-7S (Spanish) handbooks and offers the knowledge test in Spanish.',
    es: 'Texas publica los manuales oficiales DL-7 (inglés) y DL-7S (español) y aplica el examen escrito en español.',
  },
  summary: {
    en: 'Practice Texas DPS Class C permit rules verified against DL-7/DL-7S: parking distances, Move Over/Slow Down, school buses, railroad crossings, and provisional curfew.',
    es: 'Practica las reglas Clase C de Texas DPS basadas en los manuales DL-7 y DL-7S: distancias de estacionamiento, ley Move Over, autobús escolar, tren y horario juvenil.',
  },
  examFacts: [
    {
      label: { en: 'Official exam length', es: 'Duración / preguntas' },
      value: { en: '30 Qs (15 Laws + 15 Signs)', es: '30 preg. (15 Leyes + 15 Señales)' },
    },
    {
      label: { en: 'Passing score', es: 'Puntaje mínimo' },
      value: { en: '70% (21/30, max 9 misses)', es: '70% (21/30, máx. 9 fallos)' },
    },
    {
      label: { en: 'Official handbooks', es: 'Manuales oficiales' },
      value: { en: 'DL-7 (EN) & DL-7S (ES)', es: 'DL-7S (ES) y DL-7 (EN)' },
    },
    {
      label: { en: 'Teen curfew (Phase 2)', es: 'Horario provisional (Fase 2)' },
      value: { en: 'Midnight – 5:00 AM', es: 'Medianoche – 5:00 a. m.' },
    },
  ],
  keyRules: [
    {
      topic: { en: 'Parking distance rules', es: 'Distancias para estacionar' },
      rule: {
        en: '15 ft fire hydrant · 20 ft crosswalk · 30 ft stop sign/signal · 50 ft railroad crossing.',
        es: '15 pies de hidrante · 20 pies de cruce peatonal · 30 pies de señal de alto/semáforo · 50 pies de cruce de tren.',
      },
      section: 'Parking · DL-7',
    },
    {
      topic: { en: 'Move Over / Slow Down', es: 'Ley Moverse / Reducir velocidad' },
      rule: {
        en: 'Vacate the closest lane to stopped emergency, TxDOT, or tow vehicles with flashing lights, or slow 20 mph below the posted limit (5 mph if posted 25 mph or less).',
        es: 'Cambia al carril más alejado de vehículos de emergencia, TxDOT o grúas con luces encendidas, o reduce 20 mph debajo del límite (5 mph si el límite es 25 mph o menos).',
      },
      section: 'Move Over Act · DL-7',
    },
    {
      topic: { en: 'Alcohol (DWI)', es: 'Alcohol (DWI)' },
      rule: {
        en: '0.08% BAC legal limit for adults 21+. Zero tolerance (any detectable amount) for drivers under 21.',
        es: '0.08% BAC para mayores de 21 años. Tolerancia cero (cualquier cantidad detectable) para menores de 21.',
      },
      section: 'Alcohol & Drugs · DL-7',
    },
    {
      topic: { en: 'Following distance', es: 'Distancia de seguimiento' },
      rule: {
        en: 'Texas DL-7 teaches a minimum 2-second gap under normal dry conditions, increasing to at least 4 seconds in bad weather.',
        es: 'El manual DL-7S enseña un mínimo de 2 segundos en clima seco normal, subiendo a al menos 4 segundos en mal clima.',
      },
      section: 'Safe Driving · DL-7',
    },
  ],
  guideParagraphs: {
    en: [
      'The Texas DPS written knowledge test consists of 30 multiple-choice questions split evenly between Traffic Laws (15 questions) and Highway Signs (15 questions). You must score at least 70% (21 correct) to pass.',
      'Texas candidates frequently trip over exact parking and stopping distances: 15 feet from a fire hydrant, 20 feet from an intersection crosswalk, 30 feet from a stop sign or traffic signal, and 50 feet from the nearest rail of a railroad crossing — plus the Move Over rule requiring 20 mph below the limit (or 5 mph if posted 25 mph or less).',
      'Always pair this simulator with our visual Road Signs Quiz (half of the Texas written exam covers highway signs) and confirm current appointments directly with TxDPS at dps.texas.gov.',
    ],
    es: [
      'El examen escrito de Texas DPS tiene 30 preguntas divididas en partes iguales: 15 sobre Leyes de Tránsito y 15 sobre Señales de Carretera. Necesitas al menos 70% (21 respuestas correctas) para aprobar.',
      'Los errores más comunes en Texas ocurren en las distancias exactas de estacionamiento: 15 pies de un hidrante, 20 pies de un cruce peatonal, 30 pies de una señal de alto o semáforo y 50 pies de las vías del tren; además de la ley Move Over (bajar 20 mph debajo del límite o a 5 mph si el límite es 25 mph o menos).',
      'Combina este simulador con nuestro Quiz Visual de Señales (la mitad del examen de Texas es de señales) y confirma citas y requisitos directamente en dps.texas.gov.',
    ],
  },
  faqs: [
    {
      q: {
        en: 'How many questions are on the Texas DPS written permit test?',
        es: '¿Cuántas preguntas tiene el examen escrito de permiso en Texas?',
      },
      a: {
        en: '30 multiple-choice questions: 15 Traffic Laws and 15 Highway Signs. You need 70% (21 correct) to pass.',
        es: '30 preguntas de opción múltiple: 15 de Leyes de Tránsito y 15 de Señales. Necesitas 70% (21 correctas) para aprobar.',
      },
    },
    {
      q: {
        en: 'Where can I download the official Texas Driver Handbook in Spanish?',
        es: '¿Dónde descargo el Manual del Conductor oficial de Texas en español?',
      },
      a: {
        en: 'TxDPS provides the official Spanish handbook free as Form DL-7S directly on dps.texas.gov.',
        es: 'TxDPS ofrece el manual oficial en español gratis como el formulario DL-7S en dps.texas.gov.',
      },
    },
  ],
  changelog: [
    {
      date: '2026-12-23',
      note: {
        en: 'Initial 20-question bilingual bank verified against Texas DPS DL-7 and DL-7S rules.',
        es: 'Banco inicial bilingüe de 20 preguntas verificado contra los manuales DL-7 y DL-7S de Texas DPS.',
      },
    },
  ],
  questions: [
    {
      id: 'tx-01',
      state: 'texas',
      category: 'parking',
      prompt: {
        en: 'Under Texas law, you may NOT park a vehicle within how many feet of a fire hydrant?',
        es: 'Según la ley de Texas, ¿a cuántos pies de un hidrante (boca de incendios) está prohibido estacionarse?',
      },
      options: { en: ['15 feet', '10 feet', '25 feet', '30 feet'], es: ['15 pies', '10 pies', '25 pies', '30 pies'] },
      correctIndex: 0,
      explanation: {
        en: 'Texas prohibits parking or standing a vehicle within 15 feet of a fire hydrant.',
        es: 'En Texas está prohibido estacionar o detener un vehículo a menos de 15 pies de un hidrante.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Parking', es: 'Texas DL-7S · Estacionamiento' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-02',
      state: 'texas',
      category: 'parking',
      prompt: {
        en: 'In Texas, what is the minimum distance you must park away from a crosswalk at an intersection?',
        es: 'En Texas, ¿cuál es la distancia mínima a la que debes estacionarte de un cruce peatonal en una esquina?',
      },
      options: { en: ['20 feet', '15 feet', '10 feet', '50 feet'], es: ['20 pies', '15 pies', '10 pies', '50 pies'] },
      correctIndex: 0,
      explanation: {
        en: 'Do not park within 20 feet of a crosswalk at an intersection in Texas so approaching drivers and pedestrians can see each other.',
        es: 'No puedes estacionarte a menos de 20 pies de un cruce peatonal en una intersección en Texas.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Parking', es: 'Texas DL-7S · Estacionamiento' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-03',
      state: 'texas',
      category: 'parking',
      prompt: {
        en: 'How far back from a stop sign, yield sign, or traffic control signal must you park in Texas?',
        es: '¿A qué distancia mínima debes estacionarte antes de una señal de ALTO, CEDA EL PASO o semáforo en Texas?',
      },
      options: { en: ['15 feet', '20 feet', '50 feet', '30 feet'], es: ['15 pies', '20 pies', '50 pies', '30 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'Texas prohibits parking within 30 feet of the approach to any flashing signal, stop sign, yield sign, or traffic control signal.',
        es: 'Texas prohíbe estacionarse a menos de 30 pies al aproximarse a cualquier semáforo o señal de alto/ceda el paso.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Parking', es: 'Texas DL-7S · Estacionamiento' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-04',
      state: 'texas',
      category: 'parking',
      prompt: {
        en: 'In Texas, you may not park a vehicle within how many feet of the nearest rail of a railroad crossing?',
        es: 'En Texas, ¿a menos de cuántos pies del riel más cercano de un cruce ferroviario está prohibido estacionarse?',
      },
      options: { en: ['15 feet', '25 feet', '35 feet', '50 feet'], es: ['15 pies', '25 pies', '35 pies', '50 pies'] },
      correctIndex: 3,
      explanation: {
        en: 'Texas prohibits parking within 50 feet of the nearest rail of a railroad crossing.',
        es: 'En Texas está prohibido estacionar a menos de 50 pies del riel más cercano de un cruce ferroviario.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Railroad & Parking', es: 'Texas DL-7S · Tren y estacionamiento' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-05',
      state: 'texas',
      category: 'right-of-way',
      prompt: {
        en: 'When required to stop at a Texas railroad crossing, how far from the nearest rail must you stop?',
        es: 'Cuando debes detenerte en un cruce de tren en Texas, ¿entre qué distancias del riel más cercano debes parar?',
      },
      options: { en: ['15 to 50 feet', '5 to 15 feet', '50 to 75 feet', '2 feet from the gate'], es: ['15 a 50 pies', '5 a 15 pies', '50 a 75 pies', 'A 2 pies de la barra'] },
      correctIndex: 0,
      explanation: {
        en: 'Stop between 15 and 50 feet from the nearest rail when warning devices signal an approaching train or a stop is required.',
        es: 'Detente entre 15 y 50 pies del riel más cercano cuando las señales indiquen la llegada de un tren.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Railroad Crossings', es: 'Texas DL-7S · Cruces ferroviarios' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-06',
      state: 'texas',
      category: 'speed-limits',
      prompt: {
        en: 'Unless posted otherwise, what is the maximum speed limit in a Texas alley?',
        es: 'Salvo señalización distinta, ¿cuál es la velocidad máxima en un callejón de Texas?',
      },
      options: { en: ['15 mph', '10 mph', '20 mph', '25 mph'], es: ['15 mph', '10 mph', '20 mph', '25 mph'] },
      correctIndex: 0,
      explanation: {
        en: 'Texas limits alley speeds to 15 mph unless posted differently.',
        es: 'Texas fija un límite de 15 mph en callejones salvo que exista otra señal.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Speed Limits', es: 'Texas DL-7S · Límites de velocidad' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-07',
      state: 'texas',
      category: 'speed-limits',
      prompt: {
        en: 'What is the typical statutory speed limit in a Texas urban district when no other speed sign is posted?',
        es: '¿Cuál es el límite típico en un distrito urbano de Texas si no hay señal de velocidad?',
      },
      options: { en: ['20 mph', '30 mph', '40 mph', '45 mph'], es: ['20 mph', '30 mph', '40 mph', '45 mph'] },
      correctIndex: 1,
      explanation: {
        en: 'Under Texas law, urban districts default to 30 mph unless a local ordinance posts a lower or higher limit.',
        es: 'En Texas los distritos urbanos tienen como límite general 30 mph salvo que el municipio publique otra velocidad.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Speed Limits', es: 'Texas DL-7S · Límites de velocidad' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-08',
      state: 'texas',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Texas’s Move Over / Slow Down law, if you cannot vacate the lane closest to a stopped emergency vehicle on a road posted 55 mph, what speed must you slow to?',
        es: 'Según la ley Move Over de Texas, si no puedes cambiar de carril junto a una unidad de emergencia en una vía de 55 mph, ¿a qué velocidad debes bajar?',
      },
      options: { en: ['45 mph', '50 mph', '25 mph', '35 mph (20 mph below posted limit)'], es: ['45 mph', '50 mph', '25 mph', '35 mph (20 mph debajo del límite)'] },
      correctIndex: 3,
      explanation: {
        en: 'Vacate the lane closest to the stopped vehicle; if you cannot move over safely, slow to 20 mph below the posted limit (or 5 mph if the posted limit is 25 mph or less).',
        es: 'Deja libre el carril cercano; si no puedes cambiar, reduce 20 mph debajo del límite (o baja a 5 mph si el límite es 25 mph o menos).',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Move Over / Slow Down', es: 'Texas DL-7S · Ley Move Over' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-09',
      state: 'texas',
      category: 'safety-sharing',
      prompt: {
        en: 'Under Texas’s Move Over law, if the posted speed limit is 25 mph or less and you cannot safely change lanes, how slow must you go?',
        es: 'Bajo la ley Move Over de Texas, si el límite publicado es 25 mph o menos y no puedes cambiar de carril, ¿a qué velocidad debes reducir?',
      },
      options: { en: ['20 mph', '15 mph', '10 mph', '5 mph'], es: ['20 mph', '15 mph', '10 mph', '5 mph'] },
      correctIndex: 3,
      explanation: {
        en: 'When the posted speed limit is 25 mph or less and vacating the lane is unsafe, Texas requires slowing down to 5 mph.',
        es: 'Cuando el límite es 25 mph o menos y no puedes cambiar de carril, Texas exige reducir a 5 mph.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Move Over / Slow Down', es: 'Texas DL-7S · Ley Move Over' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-10',
      state: 'texas',
      category: 'alcohol-dui',
      prompt: {
        en: 'In Texas, at what BAC is a driver aged 21 or older legally presumed intoxicated (DWI)?',
        es: 'En Texas, ¿a partir de qué nivel BAC se considera intoxicado (DWI) a un conductor de 21 años o más?',
      },
      options: { en: ['0.04%', '0.06%', '0.08%', '0.10%'], es: ['0.04%', '0.06%', '0.08%', '0.10%'] },
      correctIndex: 2,
      explanation: {
        en: 'Operating a motor vehicle in Texas with a BAC of 0.08% or higher is DWI for adults 21+.',
        es: 'Conducir en Texas con un BAC de 0.08% o superior constituye DWI para mayores de 21 años.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Alcohol & DWI', es: 'Texas DL-7S · Alcohol y DWI' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-11',
      state: 'texas',
      category: 'alcohol-dui',
      prompt: {
        en: 'Under Texas Zero Tolerance law for drivers under 21, how much alcohol is legally permitted while driving?',
        es: 'Según la ley de tolerancia cero en Texas para menores de 21 años, ¿cuánto alcohol se permite al conducir?',
      },
      options: { en: ['Up to 0.04%', 'Up to 0.02%', 'One standard drink', 'Zero — any detectable amount is illegal'], es: ['Hasta 0.04%', 'Hasta 0.02%', 'Una bebida estándar', 'Cero — cualquier cantidad detectable es ilegal'] },
      correctIndex: 3,
      explanation: {
        en: 'Texas enforces Zero Tolerance for minors under 21: operating a vehicle with any detectable amount of alcohol is illegal.',
        es: 'Texas aplica tolerancia cero para menores de 21: cualquier cantidad detectable de alcohol al volante es ilegal.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Minors & Alcohol', es: 'Texas DL-7S · Menores y alcohol' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-12',
      state: 'texas',
      category: 'teen-rules',
      prompt: {
        en: 'During which hours may a teen with a Texas Phase Two Provisional License NOT drive (unless for work, school, or medical emergency)?',
        es: '¿En qué horario NO puede conducir un joven con Licencia Provisional Fase Dos en Texas (salvo trabajo, escuela o emergencia médica)?',
      },
      options: {
        en: ['10:00 PM to 5:00 AM', '11:00 PM to 5:00 AM', 'Midnight to 5:00 AM', '1:00 AM to 6:00 AM'],
        es: ['10:00 p. m. a 5:00 a. m.', '11:00 p. m. a 5:00 a. m.', 'Medianoche a 5:00 a. m.', '1:00 a. m. a 6:00 a. m.'],
      },
      correctIndex: 2,
      explanation: {
        en: 'Texas Phase Two provisional license holders cannot drive between midnight and 5:00 AM except for qualifying work, school-related, or medical emergencies.',
        es: 'Quienes tienen licencia provisional Fase Dos en Texas no pueden manejar entre la medianoche y las 5:00 a. m., salvo excepciones justificadas.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Graduated License', es: 'Texas DL-7S · Licencia gradual' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-13',
      state: 'texas',
      category: 'lights-weather',
      prompt: {
        en: 'When approaching another vehicle from the front at night in Texas, within how many feet must you dim your high beams?',
        es: 'Cuando te acercas de frente a otro vehículo de noche en Texas, ¿a cuántos pies debes bajar las luces altas?',
      },
      options: { en: ['200 feet', '300 feet', '500 feet', '800 feet'], es: ['200 pies', '300 pies', '500 pies', '800 pies'] },
      correctIndex: 2,
      explanation: {
        en: 'Texas requires dimming high beams within 500 feet of an oncoming vehicle and within 300 feet behind a vehicle you are following.',
        es: 'Texas exige cambiar a luces bajas dentro de 500 pies al cruzar de frente y a 300 pies detrás de otro vehículo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Headlights', es: 'Texas DL-7S · Uso de luces' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-14',
      state: 'texas',
      category: 'lights-weather',
      prompt: {
        en: 'When following behind another vehicle at night on a Texas highway, at what distance must you lower your high-beam headlights?',
        es: 'Al circular detrás de otro vehículo de noche en Texas, ¿a qué distancia debes bajar tus luces altas?',
      },
      options: { en: ['100 feet', '200 feet', '300 feet', '500 feet'], es: ['100 pies', '200 pies', '300 pies', '500 pies'] },
      correctIndex: 2,
      explanation: {
        en: 'Lower your high beams when within 300 feet behind another vehicle so glare does not impair the driver ahead.',
        es: 'Baja tus luces altas a 300 pies o menos detrás de otro vehículo para no deslumbrar al conductor.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Headlights', es: 'Texas DL-7S · Uso de luces' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-15',
      state: 'texas',
      category: 'safety-sharing',
      prompt: {
        en: 'What minimum following distance does the Texas Driver Handbook (DL-7) teach for normal dry driving conditions?',
        es: '¿Qué distancia mínima de seguimiento enseña el Manual DL-7S de Texas en condiciones secas normales?',
      },
      options: { en: ['2 seconds (4+ in bad weather)', '1 second', '10 seconds', 'Half a car length'], es: ['2 segundos (4+ en mal clima)', '1 segundo', '10 segundos', 'Medio auto'] },
      correctIndex: 0,
      explanation: {
        en: 'Texas DL-7 teaches at least 2 seconds behind the vehicle ahead on dry pavement and at least 4 seconds in bad weather or heavy traffic.',
        es: 'El manual de Texas enseña al menos 2 segundos en pavimento seco y al menos 4 segundos con mal clima o tráfico pesado.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Following Distance', es: 'Texas DL-7S · Distancia segura' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-16',
      state: 'texas',
      category: 'safety-sharing',
      prompt: {
        en: 'In Texas, when a school bus stops on an undivided two-way road with flashing red lights, when may you resume driving?',
        es: 'En Texas, cuando un autobús escolar se detiene con luces rojas intermitentes en una calle sin divisor, ¿cuándo puedes avanzar?',
      },
      options: {
        en: ['As soon as you stop for 3 seconds', 'When the bus resumes motion, the driver signals you, or the red lights stop flashing', 'Immediately if children are on the sidewalk', 'Whenever oncoming traffic starts moving'],
        es: ['Tras esperar 3 segundos', 'Cuando el autobús avanza, el chofer te hace señal o se apagan las luces rojas', 'De inmediato si los niños ya están en la banqueta', 'En cuanto se mueva el tráfico contrario'],
      },
      correctIndex: 1,
      explanation: {
        en: 'You must remain stopped until the school bus moves, the bus driver signals you to proceed, or the visual flashing red signal is deactivated.',
        es: 'Debes esperar hasta que el autobús arranque, el conductor te indique avanzar o se apaguen las luces rojas intermitentes.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · School Buses', es: 'Texas DL-7S · Autobús escolar' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-17',
      state: 'texas',
      category: 'right-of-way',
      prompt: {
        en: 'When turning left at an intersection without a green arrow in Texas, who must you yield to?',
        es: 'Al girar a la izquierda en una intersección sin flecha verde en Texas, ¿a quién debes ceder el paso?',
      },
      options: {
        en: ['Only vehicles turning right', 'Oncoming vehicles going straight and pedestrians crossing legally', 'Vehicles behind you in the same lane', 'Nobody if your turn signal is on'],
        es: ['Solo a autos que giran a la derecha', 'Al tráfico de frente que sigue recto y a peatones cruzando', 'A los autos detrás de ti', 'A nadie si traes direccional puesta'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Unprotected left turns always yield to oncoming traffic that is close enough to be a hazard and to pedestrians lawfully in the crosswalk.',
        es: 'Al girar a la izquierda sin flecha protegida debes ceder el paso al tráfico que viene de frente y a los peatones en el cruce.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Right of Way', es: 'Texas DL-7S · Derecho de paso' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-18',
      state: 'texas',
      category: 'signs',
      prompt: {
        en: 'In Texas, what shape is a regulatory sign that indicates a YIELD requirement?',
        es: 'En Texas, ¿qué forma tiene una señal reglamentaria que indica CEDA EL PASO (YIELD)?',
      },
      options: { en: ['Octagon', 'Inverted triangle (pointing downward)', 'Diamond', 'Vertical rectangle'], es: ['Octágono', 'Triángulo invertido (apuntando hacia abajo)', 'Rombo', 'Rectángulo vertical'] },
      correctIndex: 1,
      explanation: {
        en: 'A downward-pointing red-and-white triangle is reserved exclusively for YIELD signs across Texas and the entire U.S.',
        es: 'El triángulo invertido rojo con blanco está reservado exclusivamente para CEDA EL PASO en Texas y todo EE. UU.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Highway Signs', es: 'Texas DL-7S · Señales de tránsito' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-19',
      state: 'texas',
      category: 'signs',
      prompt: {
        en: 'On Texas highways, what color are temporary construction and road work zone warning signs?',
        es: 'En las carreteras de Texas, ¿de qué color son las señales de advertencia en zonas temporales de obra?',
      },
      options: { en: ['Green', 'Blue', 'Orange', 'Brown'], es: ['Verde', 'Azul', 'Naranja', 'Café'] },
      correctIndex: 2,
      explanation: {
        en: 'Orange warning signs indicate construction, maintenance, or temporary work zones where drivers must slow down and stay alert for workers.',
        es: 'Las señales naranjas indican obras, mantenimiento o zonas de trabajo temporal donde debes bajar la velocidad.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Sign Colors', es: 'Texas DL-7S · Colores de señales' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
    {
      id: 'tx-20',
      state: 'texas',
      category: 'lights-weather',
      prompt: {
        en: 'What should you do if the rear of your car begins to skid on wet pavement in Texas?',
        es: '¿Qué debes hacer si la parte trasera de tu auto empieza a patinar en pavimento mojado en Texas?',
      },
      options: {
        en: ['Brake hard immediately', 'Take your foot off the gas and steer gently in the direction you want the front of the car to go', 'Accelerate sharply out of the skid', 'Turn the ignition off'],
        es: ['Frenar fuerte de golpe', 'Soltar el acelerador y girar suavemente hacia donde deseas dirigir el frente', 'Acelerar fuerte para salir', 'Apagar el motor'],
      },
      correctIndex: 1,
      explanation: {
        en: 'Release the accelerator smoothly without slamming the brakes and steer into the direction you want the front wheels to travel as traction returns.',
        es: 'Suelta el acelerador con calma sin clavar el freno y dirige el volante suavemente hacia donde quieres llevar el vehículo.',
      },
      manualYear: 2026,
      manualSection: { en: 'Texas DL-7 · Skids & Emergencies', es: 'Texas DL-7S · Derrapes y emergencias' },
      sourceUrl: { en: TX_EN_URL, es: TX_ES_URL },
      lastVerified: VERIFIED,
    },
  ],
};
