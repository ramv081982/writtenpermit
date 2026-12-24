import type { RoadSignItem } from '../types/permit';

const MUTCD_URL = 'https://mutcd.fhwa.dot.gov/';

export const ROAD_SIGNS: readonly RoadSignItem[] = [
  {
    id: 'sign-stop',
    code: 'stop',
    category: 'regulatory',
    shape: 'octagon',
    name: { en: 'STOP Sign', es: 'Señal de ALTO (STOP)' },
    colorMeaning: {
      en: 'Octagon (8 sides) + red background is reserved exclusively for STOP signs.',
      es: 'El octágono (8 lados) con fondo rojo está reservado exclusivamente para ALTO.',
    },
    actionRequired: {
      en: 'Come to a complete stop behind the limit line, crosswalk, or before entering the intersection. Yield to pedestrians and traffic with the right-of-way.',
      es: 'Detente por completo antes de la línea de alto, del cruce peatonal o de entrar a la intersección. Cede el paso a peatones y vehículos con preferencia.',
    },
    options: {
      en: [
        'Slow down and proceed if clear',
        'Come to a complete stop and yield before entering',
        'Stop only if another car is visible',
        'No right turn allowed at this corner',
      ],
      es: [
        'Reduce la velocidad y cruza si no viene nadie',
        'Haz un alto total y cede el paso antes de entrar',
        'Detente solo si ves otro vehículo cerca',
        'No se permite girar a la derecha en esta esquina',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · R1-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-yield',
    code: 'yield',
    category: 'regulatory',
    shape: 'yield-triangle',
    name: { en: 'YIELD Sign', es: 'Señal de CEDA EL PASO (YIELD)' },
    colorMeaning: {
      en: 'Inverted triangle with red border and white center is exclusive to YIELD signs.',
      es: 'El triángulo invertido rojo y blanco es exclusivo para CEDA EL PASO.',
    },
    actionRequired: {
      en: 'Slow down and prepare to stop. Let pedestrians and cross traffic pass safely before entering or merging.',
      es: 'Reduce la velocidad y prepárate para detenerte. Deja pasar primero a peatones y al tráfico que cruza antes de incorporarte.',
    },
    options: {
      en: [
        'Merge without checking mirrors',
        'Slow down, be ready to stop, and let others go first',
        'Mandatory full stop for 3 seconds every time',
        'One-way traffic begins ahead',
      ],
      es: [
        'Incorpórate sin revisar espejos',
        'Reduce la velocidad, prepárate para frenar y deja pasar a otros',
        'Alto total obligatorio de 3 segundos siempre',
        'Inicia una calle de un solo sentido',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · R1-2 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-do-not-enter',
    code: 'do-not-enter',
    category: 'regulatory',
    shape: 'square',
    name: { en: 'Do Not Enter', es: 'No Entre (DO NOT ENTER)' },
    colorMeaning: {
      en: 'Red circle with horizontal white bar on a square plate signals prohibited entry.',
      es: 'Círculo rojo con barra blanca horizontal sobre fondo cuadrado: entrada prohibida.',
    },
    actionRequired: {
      en: 'Do not drive past this sign. You are facing oncoming traffic on a one-way road or freeway exit ramp.',
      es: 'No continúes más allá de esta señal. Estás frente a una vía de sentido contrario o una rampa de salida.',
    },
    options: {
      en: [
        'Authorized vehicles may proceed slowly',
        'Road is closed for weekend repairs only',
        'Do not enter — traffic is moving toward you',
        'No parking past this point',
      ],
      es: [
        'Solo vehículos lentos pueden entrar',
        'Calle cerrada únicamente los fines de semana',
        'No entres: el tráfico viene hacia ti',
        'No estacionarse después de este punto',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · R5-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-wrong-way',
    code: 'wrong-way',
    category: 'regulatory',
    shape: 'rectangle-h',
    name: { en: 'Wrong Way', es: 'Sentido Contrario (WRONG WAY)' },
    colorMeaning: {
      en: 'Solid red horizontal rectangle warns of a critical regulatory violation.',
      es: 'Rectángulo rojo horizontal: advierte que circulas en sentido contrario.',
    },
    actionRequired: {
      en: 'You are driving against traffic. Pull safely to the shoulder, stop, and turn around only when clear — never continue forward.',
      es: 'Vas en sentido contrario al tráfico. Oríllate de forma segura, detente y da vuelta solo cuando esté despejado.',
    },
    options: {
      en: [
        'Stop immediately, pull safely to the side, and turn around when clear',
        'Speed up to exit the ramp faster',
        'Continue to the next signalized intersection',
        'Switch on high beams and keep driving',
      ],
      es: [
        'Detente con seguridad en el acotamiento y da vuelta cuando esté despejado',
        'Acelera para salir más rápido de la rampa',
        'Continúa hasta el siguiente semáforo',
        'Enciende las luces altas y sigue avanzando',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · R5-1a (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-one-way',
    code: 'one-way',
    category: 'regulatory',
    shape: 'rectangle-h',
    name: { en: 'One Way', es: 'Un Solo Sentido (ONE WAY)' },
    colorMeaning: {
      en: 'Black and white horizontal rectangle indicates required direction of travel.',
      es: 'Rectángulo negro y blanco: indica la dirección obligatoria del tránsito.',
    },
    actionRequired: {
      en: 'Traffic flows only in the direction pointed by the arrow. Turning the opposite way puts you in oncoming traffic.',
      es: 'El tráfico circula únicamente hacia donde apunta la flecha. Girar al lado opuesto te pondrá en sentido contrario.',
    },
    options: {
      en: [
        'Keep right to pass slow trucks',
        'All traffic must move only in the direction of the arrow',
        'Dead end street ahead',
        'Exit ramp for buses only',
      ],
      es: [
        'Mantente a la derecha para rebasar camiones',
        'Todo el tráfico debe circular solo hacia donde indica la flecha',
        'Calle sin salida más adelante',
        'Salida exclusiva para autobuses',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · R6-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-no-u-turn',
    code: 'no-u-turn',
    category: 'regulatory',
    shape: 'square',
    name: { en: 'No U-Turn', es: 'Prohibido dar vuelta en U' },
    colorMeaning: {
      en: 'A red circle with a diagonal slash always means the maneuver shown is prohibited.',
      es: 'Un círculo rojo con diagonal siempre indica que la maniobra está prohibida.',
    },
    actionRequired: {
      en: 'You may not reverse direction with a U-turn at this intersection or median opening.',
      es: 'No puedes invertir tu dirección mediante una vuelta en U en esta intersección o retorno.',
    },
    options: {
      en: [
        'U-turns allowed during daylight only',
        'Sharp curve ahead to the left',
        'Do not make a U-turn here',
        'Detour ahead — follow arrow',
      ],
      es: [
        'Se permiten vueltas en U solo de día',
        'Curva cerrada a la izquierda',
        'Prohibido dar vuelta en U aquí',
        'Desvío adelante — sigue la flecha',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · R3-4 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-no-left-turn',
    code: 'no-left-turn',
    category: 'regulatory',
    shape: 'square',
    name: { en: 'No Left Turn', es: 'Prohibido girar a la izquierda' },
    colorMeaning: {
      en: 'Red circle and slash over a black arrow means that specific turn is illegal.',
      es: 'Círculo rojo con diagonal sobre flecha izquierda: giro prohibido por ley.',
    },
    actionRequired: {
      en: 'Do not turn left at this location. Proceed straight or use a permitted route.',
      es: 'No gires a la izquierda en este lugar. Sigue de frente o toma una ruta permitida.',
    },
    options: {
      en: [
        'Left turn prohibited here',
        'Left lane must turn left',
        'Yield to traffic on your left',
        'Road curves sharply left ahead',
      ],
      es: [
        'Prohibido girar a la izquierda aquí',
        'El carril izquierdo debe girar a la izquierda',
        'Cede el paso al tráfico de la izquierda',
        'Curva cerrada a la izquierda más adelante',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · R3-2 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-speed-limit',
    code: 'speed-limit',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'Speed Limit (Regulatory)', es: 'Límite de velocidad (Reglamentaria)' },
    colorMeaning: {
      en: 'Vertical white rectangle with black lettering shows enforceable traffic law.',
      es: 'Rectángulo vertical blanco con letras negras: indica una norma legal obligatoria.',
    },
    actionRequired: {
      en: 'Indicates the maximum legal speed (35 mph) under ideal road and weather conditions. Drive slower when rain, traffic, or visibility require it.',
      es: 'Indica la velocidad máxima legal (35 mph) en condiciones ideales. Conduce más despacio si hay lluvia, tráfico o poca visibilidad.',
    },
    options: {
      en: [
        'Recommended speed for sharp curves only',
        'Minimum speed allowed in the right lane',
        'Maximum legal speed in good driving conditions',
        'Highway route marker number 35',
      ],
      es: [
        'Velocidad recomendada solo para curvas cerradas',
        'Velocidad mínima permitida en el carril derecho',
        'Velocidad máxima legal en buenas condiciones',
        'Número de ruta estatal 35',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · R2-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-school-zone',
    code: 'school-zone',
    category: 'school',
    shape: 'pentagon',
    name: { en: 'School Zone / Advance Warning', es: 'Zona escolar / Aviso previo' },
    colorMeaning: {
      en: 'Pentagon (house shape) + fluorescent yellow-green is exclusive to school zones.',
      es: 'Pentágono (forma de casa) color amarillo-verde fluorescente: exclusivo de zonas escolares.',
    },
    actionRequired: {
      en: 'You are approaching a school area or crossing. Slow down, scan both sidewalks for children, and obey reduced school-zone speed limits.',
      es: 'Te acercas a una escuela o cruce escolar. Reduce la velocidad, vigila ambos lados buscando niños y respeta el límite reducido.',
    },
    options: {
      en: [
        'Public park or picnic area ahead',
        'Hospital emergency entrance ahead',
        'Pedestrian mall — cars prohibited',
        'School zone or school crossing ahead — slow down and watch for children',
      ],
      es: [
        'Parque público o área de picnic adelante',
        'Entrada de emergencias de un hospital',
        'Paseo peatonal — autos prohibidos',
        'Zona escolar o cruce escolar adelante — baja la velocidad y vigila niños',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · S1-1 (School Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-rr-advance',
    code: 'railroad-advance',
    category: 'railroad',
    shape: 'circle',
    name: { en: 'Railroad Advance Warning', es: 'Aviso previo de cruce ferroviario' },
    colorMeaning: {
      en: 'Round yellow sign with black X and RR is exclusive to advance railroad warnings.',
      es: 'Círculo amarillo con X y RR: exclusivo para avisar que se aproxima un cruce de tren.',
    },
    actionRequired: {
      en: 'Slow down, look and listen for approaching trains, turn down cabin audio, and prepare to stop before the tracks.',
      es: 'Baja la velocidad, mira y escucha si se acerca un tren, baja el volumen de la radio y prepárate para detenerte antes de las vías.',
    },
    options: {
      en: [
        'Four-way road intersection ahead',
        'Railroad crossing ahead — slow down and watch for trains',
        'No passing zone ahead',
        'Rest area with fuel ahead',
      ],
      es: [
        'Intersección de cuatro caminos más adelante',
        'Cruce de tren más adelante — reduce velocidad y mira ambos lados',
        'Zona de no rebasar más adelante',
        'Área de descanso con combustible',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W10-1 (Railroad Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-rr-crossbuck',
    code: 'railroad-crossbuck',
    category: 'railroad',
    shape: 'crossbuck',
    name: { en: 'Railroad Crossbuck', es: 'Cruz de San Andrés (Cruce de tren)' },
    colorMeaning: {
      en: 'White X-shaped crossbuck marks the exact location of the railroad tracks.',
      es: 'La cruz blanca en X marca el punto exacto donde cruzan las vías del tren.',
    },
    actionRequired: {
      en: 'Treat the crossbuck like a YIELD sign: slow down, look both ways, and yield to any approaching train. Never stop on the tracks.',
      es: 'Trátala como una señal de CEDA EL PASO: reduce la velocidad, mira hacia ambos lados y cede el paso al tren. Nunca te detengas sobre las vías.',
    },
    options: {
      en: [
        'Treat like a YIELD sign — look both ways and yield to trains at the tracks',
        'Cross quickly because the crossing is inactive',
        'Divided highway begins ahead',
        'Two-way street merges ahead',
      ],
      es: [
        'Trátala como CEDA EL PASO — mira ambos lados y deja pasar al tren',
        'Cruza rápido porque la vía está fuera de uso',
        'Inicia una carretera dividida',
        'Dos carriles se unen más adelante',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · R15-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-pedestrian',
    code: 'pedestrian-crossing',
    category: 'school',
    shape: 'diamond',
    name: { en: 'Pedestrian Crossing', es: 'Cruce peatonal' },
    colorMeaning: {
      en: 'Diamond shape with fluorescent yellow-green warns of pedestrians crossing.',
      es: 'Rombo color amarillo-verde fluorescente: advierte de peatones cruzando la vía.',
    },
    actionRequired: {
      en: 'Watch carefully for people entering or crossing the roadway and be ready to yield or stop.',
      es: 'Vigila cuidadosamente a las personas que entren o crucen la calle y prepárate para ceder el paso o detenerte.',
    },
    options: {
      en: [
        'Pedestrians prohibited on this road',
        'Hiking trail parking ahead',
        'Watch for pedestrians crossing — slow down and be ready to stop',
        'Jogging track inside park only',
      ],
      es: [
        'Peatones prohibidos en esta carretera',
        'Estacionamiento para senderismo adelante',
        'Cruce peatonal — baja la velocidad y prepárate para ceder el paso',
        'Pista para correr dentro del parque',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W11-2 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-slippery',
    code: 'slippery-wet',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Slippery When Wet', es: 'Pavimento resbaloso cuando está mojado' },
    colorMeaning: {
      en: 'Yellow diamond signs warn of permanent road hazards requiring extra caution.',
      es: 'Los rombos amarillos advierten peligros permanentes en la vía que requieren precaución.',
    },
    actionRequired: {
      en: 'Slow down when the road is wet, avoid sudden braking or sharp turns, and increase your following distance.',
      es: 'Reduce la velocidad si el piso está mojado, evita frenar brusco o girar de golpe y aumenta tu distancia de seguimiento.',
    },
    options: {
      en: [
        'Winding mountain pass ahead',
        'Car wash exit ahead',
        'Rough gravel surface ahead',
        'Slippery pavement when wet — slow down and avoid hard braking',
      ],
      es: [
        'Camino de montaña con muchas curvas',
        'Salida de autolavado más adelante',
        'Superficie de grava suelta adelante',
        'Pavimento resbaloso cuando está mojado — baja la velocidad y no frenes brusco',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W8-5 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-merge',
    code: 'merge',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Merge Ahead', es: 'Incorporación de tránsito (MERGE)' },
    colorMeaning: {
      en: 'Yellow diamond alerts drivers to another traffic lane joining from the right.',
      es: 'Rombo amarillo: alerta que otro carril se incorpora al tuyo desde la derecha.',
    },
    actionRequired: {
      en: 'Watch vehicles entering from the side lane and adjust speed or change lanes safely so traffic can merge smoothly.',
      es: 'Observa los autos que se incorporan desde el carril lateral y ajusta tu velocidad o cambia de carril si es seguro.',
    },
    options: {
      en: [
        'Right lane turns right only',
        'Traffic is merging from the right — adjust speed and stay alert',
        'Road splits into two highways',
        'Two-way traffic begins ahead',
      ],
      es: [
        'El carril derecho solo gira a la derecha',
        'Tránsito incorporándose por la derecha — ajusta tu velocidad y estate alerta',
        'La carretera se divide en dos',
        'Inicia tránsito en ambos sentidos',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W4-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-curve-right',
    code: 'curve-right',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Curve Ahead (Right)', es: 'Curva a la derecha' },
    colorMeaning: {
      en: 'Yellow diamond warning shows the direction the road bends ahead.',
      es: 'Rombo amarillo: muestra hacia dónde gira la carretera más adelante.',
    },
    actionRequired: {
      en: 'Reduce your speed BEFORE entering the curve, stay inside your lane, and avoid braking hard mid-turn.',
      es: 'Reduce tu velocidad ANTES de entrar a la curva, mantente en tu carril y evita frenar brusco en plena curva.',
    },
    options: {
      en: [
        'Right turn prohibited',
        'Side road intersects from the right',
        'Road curves right ahead — slow down before entering',
        'Freeway exit ramp on right',
      ],
      es: [
        'Prohibido girar a la derecha',
        'Calle lateral entra por la derecha',
        'Curva a la derecha adelante — reduce velocidad antes de entrar',
        'Salida de autopista a la derecha',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W1-2R (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-work-zone',
    code: 'work-zone',
    category: 'work-zone',
    shape: 'diamond',
    name: { en: 'Road Work Ahead (Work Zone)', es: 'Obra en la vía (Zona de trabajo)' },
    colorMeaning: {
      en: 'Orange background is reserved for temporary traffic control and construction zones.',
      es: 'El fondo naranja está reservado para zonas temporales de obra y control vial.',
    },
    actionRequired: {
      en: 'Slow down, watch for workers, lane shifts, and flaggers, and obey posted work-zone speed limits (fines often double).',
      es: 'Reduce la velocidad, vigila trabajadores, cambios de carril y bandereros, y respeta los límites (las multas suelen duplicarse).',
    },
    options: {
      en: [
        'Road work ahead — slow down and watch for workers and lane shifts',
        'Permanent detour for trucks only',
        'Scenic overlook parking ahead',
        'Normal highway speed applies',
      ],
      es: [
        'Obra en la vía adelante — reduce velocidad y vigila trabajadores',
        'Desvío permanente solo para camiones',
        'Mirador panorámico más adelante',
        'Aplica la velocidad normal de autopista',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · W20-1 (Temporary Traffic Control)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-no-passing-zone',
    code: 'no-passing-zone',
    category: 'warning',
    shape: 'pennant',
    name: { en: 'No Passing Zone', es: 'Zona de no rebasar' },
    colorMeaning: {
      en: 'Sideways yellow pennant (placed on the left side of the road) marks no-passing zones.',
      es: 'Banderín amarillo triangular (ubicado a la izquierda de la vía): exclusivo de zona de no rebasar.',
    },
    actionRequired: {
      en: 'Marks the start of a no-passing zone on a two-way road. Stay in your lane and do not cross the solid yellow line to pass.',
      es: 'Marca el inicio de un tramo donde está prohibido rebasar en vía de doble sentido. Mantente en tu carril.',
    },
    options: {
      en: [
        'Yield to traffic from the left',
        'Begin passing lane here',
        'Slow-moving vehicle turnout ahead',
        'Start of a no-passing zone — do not pass',
      ],
      es: [
        'Cede el paso al tráfico de la izquierda',
        'Inicia carril para rebasar aquí',
        'Bahía para vehículos lentos adelante',
        'Inicio de zona de no rebasar — prohibido adelantar',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W14-3 (Warning Pennant)',
    sourceUrl: MUTCD_URL,
  },

  /* =========================================================
     ADDITIONAL REGULATORY SIGNS (MUTCD R-SERIES)
     ========================================================= */
  {
    id: 'sign-no-right-turn',
    code: 'no-right-turn',
    category: 'regulatory',
    shape: 'square',
    name: { en: 'No Right Turn', es: 'Prohibido girar a la derecha' },
    colorMeaning: {
      en: 'Red circle and diagonal slash over a right-turn arrow prohibits turning right.',
      es: 'Círculo rojo con diagonal sobre flecha derecha: prohíbe girar a la derecha.',
    },
    actionRequired: {
      en: 'Do not turn right at this intersection or driveway. Continue straight or follow another legal route.',
      es: 'No gires a la derecha en esta intersección o entrada. Sigue de frente o usa otra ruta permitida.',
    },
    options: {
      en: [
        'Right turn permitted only after stopping',
        'No right turn allowed here',
        'Right lane must turn right',
        'Sharp curve to the right ahead',
      ],
      es: [
        'Giro a la derecha permitido solo tras detenerse',
        'Prohibido girar a la derecha aquí',
        'El carril derecho debe girar a la derecha',
        'Curva cerrada a la derecha más adelante',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · R3-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-no-turn-on-red',
    code: 'no-turn-on-red',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'No Turn on Red', es: 'Prohibido girar con luz roja (NO TURN ON RED)' },
    colorMeaning: {
      en: 'Black-on-white vertical rectangle stating a binding regulatory restriction at traffic signals.',
      es: 'Rectángulo vertical blanco y negro: fija una restricción legal obligatoria en el semáforo.',
    },
    actionRequired: {
      en: 'Remain stopped behind the limit line while the traffic signal is red. Do not turn right (or left onto a one-way street) until the light turns green.',
      es: 'Permanece detenido mientras el semáforo esté en rojo. No gires a la derecha (ni a la izquierda en un solo sentido) hasta que cambie a verde.',
    },
    options: {
      en: [
        'You may turn right on red if no pedestrians are present',
        'Yield on red and proceed slowly',
        'Wait for a green light — turning on a red signal is prohibited here',
        'Only buses may turn while the light is red',
      ],
      es: [
        'Puedes girar en rojo si no hay peatones cerca',
        'Cede el paso en rojo y avanza despacio',
        'Espera la luz verde: girar en rojo está prohibido aquí',
        'Solo autobuses pueden girar con semáforo en rojo',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · R10-11 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-keep-right',
    code: 'keep-right',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'Keep Right', es: 'Manténgase a la derecha (KEEP RIGHT)' },
    colorMeaning: {
      en: 'White vertical regulatory sign showing a median island and arrow curving right.',
      es: 'Señal reglamentaria blanca con isla divisoria y flecha hacia la derecha.',
    },
    actionRequired: {
      en: 'Pass to the right of the traffic island, concrete divider, or median obstacle ahead.',
      es: 'Circula por el lado derecho de la isla de tráfico, barrera o mediana que aparece adelante.',
    },
    options: {
      en: [
        'Stay to the right of the traffic island or divider ahead',
        'Merge into the left passing lane immediately',
        'Right lane is closed for construction',
        'Mandatory right turn at the next street',
      ],
      es: [
        'Mantente a la derecha de la isla o barrera divisoria adelante',
        'Cámbiate al carril izquierdo de rebase de inmediato',
        'El carril derecho está cerrado por obras',
        'Giro obligatorio a la derecha en la próxima calle',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · R4-7 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-do-not-pass',
    code: 'do-not-pass',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'Do Not Pass', es: 'No Rebase (DO NOT PASS)' },
    colorMeaning: {
      en: 'Black lettering on white vertical rectangle indicates a legally enforced no-passing rule.',
      es: 'Letras negras sobre rectángulo blanco vertical: prohíbe legalmente adelantar.',
    },
    actionRequired: {
      en: 'Do not overtake or pass any vehicle ahead until you see a PASS WITH CARE sign or a broken lane line allowing safe passing.',
      es: 'No rebases a ningún vehículo hasta ver una señal de rebasar con precaución o línea discontinua permitida.',
    },
    options: {
      en: [
        'Pass only slow commercial trucks',
        'Passing allowed during daylight hours',
        'Move to the shoulder to let cars pass',
        'Passing is prohibited until the restriction legally ends',
      ],
      es: [
        'Rebasa únicamente camiones lentos',
        'Se permite rebasar durante el día',
        'Oríllate al acotamiento para dejar pasar',
        'Está prohibido rebasar hasta que termine legalmente la restricción',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · R4-1 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-two-way-left-turn',
    code: 'two-way-left-turn',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'Two-Way Left Turn Only', es: 'Carril central solo para giro izquierdo' },
    colorMeaning: {
      en: 'Black-on-white lane-use control sign with opposing left-turn arrows.',
      es: 'Señal reglamentaria blanca y negra de control de carril con flechas opuestas hacia la izquierda.',
    },
    actionRequired: {
      en: 'The center lane is shared by traffic from both directions exclusively for making left turns (or legal U-turns). Never use it as a regular travel or passing lane.',
      es: 'El carril central es compartido por ambos sentidos solo para girar a la izquierda (o vuelta en U permitida). Nunca lo uses para circular recto ni rebasar.',
    },
    options: {
      en: [
        'Center lane is reserved only for left turns from either direction',
        'Left lane may be used to pass slower vehicles',
        'Divided highway begins ahead',
        'Two lanes merge into one ahead',
      ],
      es: [
        'El carril central es solo para giros a la izquierda desde ambos sentidos',
        'El carril izquierdo sirve para rebasar autos lentos',
        'Inicia autopista dividida más adelante',
        'Dos carriles se unen en uno más adelante',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · R3-9b (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-no-parking',
    code: 'no-parking',
    category: 'regulatory',
    shape: 'square',
    name: { en: 'No Parking', es: 'No Estacionarse (NO PARKING)' },
    colorMeaning: {
      en: 'Red circle and diagonal slash across the letter P prohibits parking at that curb.',
      es: 'Círculo rojo con diagonal sobre la letra P: prohíbe estacionarse en esa zona.',
    },
    actionRequired: {
      en: 'Do not leave your vehicle parked in this zone. Brief stopping solely to load or unload passengers may be allowed only if local signs do not forbid standing or stopping.',
      es: 'No estaciones ni dejes tu vehículo en esta zona. Solo se permite una parada breve si las reglas locales no prohíben detenerse.',
    },
    options: {
      en: [
        'Public parking garage entrance ahead',
        'Parking is prohibited in this area',
        'Free 15-minute passenger parking',
        'Passing prohibited for commercial vehicles',
      ],
      es: [
        'Entrada a estacionamiento público adelante',
        'Está prohibido estacionarse en esta zona',
        'Estacionamiento gratuito de 15 minutos',
        'Prohibido rebasar para vehículos comerciales',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · R8-3 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-accessible-parking',
    code: 'accessible-parking',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'Accessible / Reserved Parking', es: 'Estacionamiento reservado (Discapacidad)' },
    colorMeaning: {
      en: 'White regulatory sign with green/blue border and blue International Symbol of Accessibility.',
      es: 'Señal reglamentaria blanca con el símbolo internacional azul de accesibilidad.',
    },
    actionRequired: {
      en: 'Reserved strictly for vehicles displaying a valid state disability license plate or placard. Never park or wait briefly in the stall or adjacent striped access aisle.',
      es: 'Reservado exclusivamente para vehículos con placa o permiso vigente de discapacidad. Nunca te estaciones ni esperes en el cajón ni en el área rayada contigua.',
    },
    options: {
      en: [
        'Anyone may stop here for up to 5 minutes with hazard lights',
        'Hospital emergency ambulance drop-off only',
        'Reserved exclusively for vehicles with valid disability plates or placards',
        'Pedestrian rest area ahead',
      ],
      es: [
        'Cualquiera puede parar hasta 5 minutos con intermitentes',
        'Solo descenso de ambulancias de hospital',
        'Reservado exclusivamente para vehículos con placa o permiso de discapacidad',
        'Área de descanso peatonal adelante',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · R7-8 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-hov-lane',
    code: 'hov-lane',
    category: 'regulatory',
    shape: 'rectangle-v',
    name: { en: 'HOV / Carpool Lane', es: 'Carril exclusivo HOV / Carpool' },
    colorMeaning: {
      en: 'White diamond symbol inside a black header marks a preferential High-Occupancy Vehicle lane.',
      es: 'Rombo blanco sobre franja negra: identifica carriles preferenciales para vehículos con varios ocupantes (HOV).',
    },
    actionRequired: {
      en: 'Restricted during posted hours to vehicles carrying at least the minimum posted number of occupants (e.g., 2+ people), motorcycles, or qualified clean-air/transit vehicles per state law.',
      es: 'Reservado en el horario indicado para autos con el mínimo de ocupantes señalado (ej. 2+ personas), motocicletas o vehículos autorizados según la ley estatal.',
    },
    options: {
      en: [
        'Express toll lane open to solo drivers free of charge',
        'Emergency breakdown shoulder only',
        'Heavy trucks must use this lane exclusively',
        'Preferential lane reserved for vehicles meeting the posted occupant minimum (HOV)',
      ],
      es: [
        'Carril rápido gratuito para conductores solos',
        'Acotamiento exclusivo para averías de emergencia',
        'Los camiones pesados deben usar este carril obligatoriamente',
        'Carril preferencial reservado para vehículos con el mínimo de ocupantes indicado (HOV)',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · R3-11 (Regulatory)',
    sourceUrl: MUTCD_URL,
  },

  /* =========================================================
     ADDITIONAL WARNING SIGNS (MUTCD W-SERIES YELLOW DIAMONDS)
     ========================================================= */
  {
    id: 'sign-stop-ahead',
    code: 'stop-ahead',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Stop Ahead', es: 'Alto más adelante (STOP AHEAD)' },
    colorMeaning: {
      en: 'Yellow warning diamond displaying a red octagon and upward arrow warns of an upcoming STOP sign.',
      es: 'Rombo amarillo con octágono rojo y flecha hacia arriba: advierte un ALTO próximo.',
    },
    actionRequired: {
      en: 'Begin slowing down early and prepare to come to a full stop at an upcoming intersection where the STOP sign may be hidden by a hill or curve.',
      es: 'Empieza a reducir la velocidad con anticipación y prepárate para hacer alto total en la intersección próxima.',
    },
    options: {
      en: [
        'Slow down and prepare to make a complete stop ahead',
        'Stop immediately at this yellow sign',
        'No stopping allowed on this highway',
        'Railroad gate closed ahead',
      ],
      es: [
        'Reduce la velocidad y prepárate para hacer alto total más adelante',
        'Haz alto total justo frente a esta señal amarilla',
        'Prohibido detenerse en esta carretera',
        'Barrera ferroviaria cerrada adelante',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · W3-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-yield-ahead',
    code: 'yield-ahead',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Yield Ahead', es: 'Ceda el paso más adelante' },
    colorMeaning: {
      en: 'Yellow warning diamond with an inverted red-and-white triangle warns of a YIELD sign ahead.',
      es: 'Rombo amarillo con triángulo invertido rojo y blanco: advierte un CEDA EL PASO próximo.',
    },
    actionRequired: {
      en: 'Ease off the accelerator, scan cross traffic ahead, and be prepared to slow or stop at the upcoming YIELD sign.',
      es: 'Suelta el acelerador, observa el tránsito cruzado y prepárate para ceder el paso o frenar en la señal próxima.',
    },
    options: {
      en: [
        'Traffic ahead must yield to you',
        'Slow down and prepare to yield the right-of-way ahead',
        'Road narrows to one lane ahead',
        'School crossing directly ahead',
      ],
      es: [
        'El tránsito adelante debe cederte el paso',
        'Reduce la velocidad y prepárate para ceder el paso más adelante',
        'La carretera se estrecha a un carril',
        'Cruce escolar justo adelante',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W3-2 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-signal-ahead',
    code: 'signal-ahead',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Traffic Signal Ahead', es: 'Semáforo más adelante' },
    colorMeaning: {
      en: 'Yellow warning diamond displaying red, yellow, and green signal lights warns of a signalized intersection.',
      es: 'Rombo amarillo con luces roja, amarilla y verde: advierte la proximidad de un semáforo.',
    },
    actionRequired: {
      en: 'Stay alert and watch for changing lights or stopped vehicles queued ahead, especially on higher-speed roads or around bends.',
      es: 'Mantente atento a cambios de luz o filas de autos detenidos adelante, especialmente en vías rápidas o tras curvas.',
    },
    options: {
      en: [
        'Traffic signals ahead are out of service',
        'Flashing yellow school light zone only',
        'Traffic control signal ahead — be ready to stop',
        'Three-lane expressway begins ahead',
      ],
      es: [
        'Los semáforos adelante están fuera de servicio',
        'Solo luz escolar amarilla intermitente',
        'Semáforo más adelante: prepárate para detenerte',
        'Inicia autopista de tres carriles',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W3-3 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-divided-highway-begins',
    code: 'divided-highway-begins',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Divided Highway Begins', es: 'Inicia carretera dividida' },
    colorMeaning: {
      en: 'Yellow warning diamond with a median obstacle at the bottom separating two lanes.',
      es: 'Rombo amarillo con separador central en la parte inferior: la vía pasa a ser dividida.',
    },
    actionRequired: {
      en: 'The highway ahead splits into separate roadways divided by a median or barrier. Keep to the right of the divider.',
      es: 'La vía adelante se separa mediante una mediana o barrera física. Mantente a la derecha del separador.',
    },
    options: {
      en: [
        'Divided highway ends and two-way traffic begins',
        'Bridge narrows ahead — yield to oncoming traffic',
        'Exit ramp splits to the left only',
        'Divided highway begins ahead — keep right of the median',
      ],
      es: [
        'Termina la carretera dividida y comienza doble sentido',
        'Puente angosto adelante: cede el paso',
        'Rampa de salida hacia la izquierda solamente',
        'Inicia carretera dividida adelante: mantente a la derecha de la mediana',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W6-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-divided-highway-ends',
    code: 'divided-highway-ends',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Divided Highway Ends', es: 'Termina carretera dividida' },
    colorMeaning: {
      en: 'Yellow warning diamond with the median island at the top where roadways rejoin.',
      es: 'Rombo amarillo con separador arriba: indica que la barrera central termina adelante.',
    },
    actionRequired: {
      en: 'The physical divider ends ahead and traffic will share a two-way undivided roadway. Stay in the right lane and watch for oncoming vehicles.',
      es: 'La mediana física termina adelante y pasarás a una vía de doble sentido sin barrera. Mantente a la derecha y vigila el sentido contrario.',
    },
    options: {
      en: [
        'Divided highway ends ahead — prepare for two-way undivided traffic',
        'One-way freeway begins ahead',
        'Right lane exits to a rest stop',
        'Divided highway with physical barrier starts ahead',
      ],
      es: [
        'Termina la carretera dividida: prepárate para doble sentido sin barrera',
        'Inicia autopista de un solo sentido',
        'El carril derecho sale a un área de descanso',
        'Inicia carretera dividida con barrera física',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · W6-2 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-two-way-traffic',
    code: 'two-way-traffic',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Two-Way Traffic Ahead', es: 'Tránsito en doble sentido' },
    colorMeaning: {
      en: 'Yellow warning diamond with one arrow pointing up and one arrow pointing down.',
      es: 'Rombo amarillo con una flecha hacia arriba y otra hacia abajo.',
    },
    actionRequired: {
      en: 'You are leaving a one-way road or divided highway and entering a roadway with oncoming traffic in the adjacent lane. Stay right.',
      es: 'Dejas una vía de un sentido o dividida para entrar en una vía con tráfico de frente en el carril contiguo. Mantente a la derecha.',
    },
    options: {
      en: [
        'Two lanes continue in your same direction',
        'Road ahead carries two-way traffic — stay right and watch oncoming cars',
        'Passing lane opens on the left',
        'Reversible toll lanes operate ahead',
      ],
      es: [
        'Dos carriles continúan en tu mismo sentido',
        'Vía de doble sentido adelante: mantente a la derecha y vigila autos de frente',
        'Se abre carril para rebasar a la izquierda',
        'Carriles reversibles de peaje adelante',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W6-3 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-lane-ends',
    code: 'lane-ends',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Right Lane Ends (Lane Reduction)', es: 'El carril derecho termina' },
    colorMeaning: {
      en: 'Yellow warning diamond showing the right lane line tapering inward into the left lane.',
      es: 'Rombo amarillo donde la línea del carril derecho se cierra hacia la izquierda.',
    },
    actionRequired: {
      en: 'The right lane ends ahead. Drivers in the right lane must signal, check blind spots, and merge safely into the left lane.',
      es: 'El carril derecho termina más adelante. Quienes van por la derecha deben poner direccional, revisar punto ciego e incorporarse a la izquierda.',
    },
    options: {
      en: [
        'New right exit lane opens ahead',
        'Traffic enters from a right ramp',
        'Right lane ends ahead — merge safely to the left',
        'Narrow bridge for motorcycles only',
      ],
      es: [
        'Se abre un nuevo carril de salida a la derecha',
        'Entra tráfico desde una rampa derecha',
        'El carril derecho termina: incorpórate con seguridad a la izquierda',
        'Puente angosto solo para motocicletas',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W4-2 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-winding-road',
    code: 'winding-road',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Winding Road Ahead', es: 'Camino sinuoso (curvas sucesivas)' },
    colorMeaning: {
      en: 'Yellow warning diamond with an S-shaped arrow warns of three or more consecutive curves.',
      es: 'Rombo amarillo con flecha en S: advierte tres o más curvas consecutivas.',
    },
    actionRequired: {
      en: 'Slow down before entering the first bend, keep well inside your lane, and avoid passing along the winding stretch.',
      es: 'Reduce la velocidad antes de la primera curva, mantente dentro de tu carril y evita rebasar en el tramo sinuoso.',
    },
    options: {
      en: [
        'Road becomes slippery only when raining',
        'Single sharp left turn ahead',
        'Detour around roadwork ahead',
        'Series of curves (winding road) ahead — slow down and stay in lane',
      ],
      es: [
        'El pavimento se vuelve resbaladizo solo al llover',
        'Una sola curva cerrada a la izquierda',
        'Desvío por obras viales adelante',
        'Camino con varias curvas sucesivas: baja la velocidad y mantente en tu carril',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W1-5 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-roundabout-ahead',
    code: 'roundabout-ahead',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Circular Intersection / Roundabout Ahead', es: 'Glorieta / Rotonda adelante' },
    colorMeaning: {
      en: 'Yellow warning diamond with three arrows forming a counter-clockwise circle.',
      es: 'Rombo amarillo con tres flechas formando un círculo en sentido antihorario.',
    },
    actionRequired: {
      en: 'Slow down as you approach the roundabout, yield to pedestrians and vehicles already circulating inside the circle, and travel counter-clockwise around the center island.',
      es: 'Reduce la velocidad al acercarte a la glorieta, cede el paso a peatones y autos que ya circulan dentro y gira en sentido contrario a las manecillas del reloj.',
    },
    options: {
      en: [
        'Roundabout ahead — slow down, yield to traffic inside, and go counter-clockwise',
        'U-turns mandatory at this intersection',
        'Recycling station entrance ahead',
        'Traffic circles clockwise around the island',
      ],
      es: [
        'Glorieta adelante: reduce velocidad, cede a quien ya circula y avanza en sentido antihorario',
        'Vuelta en U obligatoria en este cruce',
        'Entrada a centro de reciclaje adelante',
        'El tránsito gira en sentido de las manecillas del reloj',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · W2-6 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-crossroad',
    code: 'crossroad',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Crossroad Ahead', es: 'Cruce de caminos (Intersección)' },
    colorMeaning: {
      en: 'Yellow warning diamond with a black plus (+) symbol warns of an intersecting roadway.',
      es: 'Rombo amarillo con cruz negra (+): advierte que otra calle cruza de lado a lado.',
    },
    actionRequired: {
      en: 'Another road crosses yours ahead. Look carefully left and right for crossing traffic, cyclists, and pedestrians entering the intersection.',
      es: 'Otra vía cruza la tuya más adelante. Mira con atención a izquierda y derecha por tráfico cruzado, ciclistas y peatones.',
    },
    options: {
      en: [
        'Hospital emergency room directly ahead',
        'Another road crosses yours ahead — watch carefully for cross traffic',
        'Four-way stop where you always have right-of-way',
        'Railroad tracks cross perpendicular ahead',
      ],
      es: [
        'Sala de emergencias de hospital justo adelante',
        'Otra carretera cruza la tuya adelante: vigila el tráfico transversal',
        'Cruce de 4 altos donde siempre tienes preferencia',
        'Vías de tren perpendiculares más adelante',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W2-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-t-intersection',
    code: 't-intersection',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'T-Intersection Ahead', es: 'Intersección en T adelante' },
    colorMeaning: {
      en: 'Yellow warning diamond displaying a bold T warns that your road terminates at a cross street.',
      es: 'Rombo amarillo con letra T: tu calle termina al toparse con una vía transversal.',
    },
    actionRequired: {
      en: 'The road you are on ends ahead. Slow down, yield to cross traffic, and prepare to turn either left or right.',
      es: 'La vía por la que circulas termina adelante. Reduce velocidad, cede el paso al tráfico transversal y prepárate para girar a izquierda o derecha.',
    },
    options: {
      en: [
        'Toll plaza ahead on the expressway',
        'Truck crossing from both sides',
        'Your road ends ahead — slow down and prepare to turn left or right',
        'Temporary tunnel entrance ahead',
      ],
      es: [
        'Caseta de peaje adelante en la autopista',
        'Cruce de camiones por ambos lados',
        'Tu vía termina adelante: reduce velocidad y prepárate para girar a izquierda o derecha',
        'Entrada temporal a túnel adelante',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W2-4 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-steep-hill',
    code: 'steep-hill',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Steep Downgrade / Hill', es: 'Pendiente pronunciada (Bajada)' },
    colorMeaning: {
      en: 'Yellow warning diamond showing a truck descending a steep slope.',
      es: 'Rombo amarillo con camión bajando una pendiente inclinada.',
    },
    actionRequired: {
      en: 'A steep downgrade lies ahead. Slow down, check your brakes, shift to a lower gear if needed to avoid brake overheating, and allow extra room behind heavy trucks.',
      es: 'Hay una bajada pronunciada adelante. Reduce velocidad, usa una marcha más baja si es necesario para no sobrecalentar frenos y guarda distancia extra tras camiones.',
    },
    options: {
      en: [
        'Truck parking lot on the right',
        'Steep uphill climb where you must accelerate',
        'Heavy trucks prohibited beyond this point',
        'Steep downhill grade ahead — slow down, use lower gear, watch slow trucks',
      ],
      es: [
        'Estacionamiento de camiones a la derecha',
        'Subida pronunciada donde debes acelerar al máximo',
        'Prohibido el paso de camiones pesados',
        'Bajada pronunciada adelante: baja velocidad, usa marcha baja y cuida camiones lentos',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W7-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-deer-crossing',
    code: 'deer-crossing',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Deer Crossing', es: 'Cruce de venados / fauna' },
    colorMeaning: {
      en: 'Yellow warning diamond with a leaping deer warns of frequent wildlife crossings.',
      es: 'Rombo amarillo con silueta de venado: advierte cruces frecuentes de fauna silvestre.',
    },
    actionRequired: {
      en: 'Stay alert and scan both roadsides—especially at dawn and dusk. If one deer crosses, expect others to follow closely behind.',
      es: 'Mantente alerta y observa las orillas, sobre todo al amanecer y atardecer. Si cruza un venado, espera que otros lo sigan detrás.',
    },
    options: {
      en: [
        'Wildlife crossing zone — slow down and scan roadsides, especially at dusk/dawn',
        'Zoo or wildlife sanctuary exit ahead',
        'Hunting prohibited along the shoulder',
        'Equestrian bridle path only',
      ],
      es: [
        'Zona de cruce de fauna: baja la velocidad y vigila las orillas, sobre todo al amanecer/anochecer',
        'Salida hacia zoológico o santuario',
        'Prohibida la caza en el acotamiento',
        'Sendero exclusivo para caballos',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · W11-3 (Warning)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-low-clearance',
    code: 'low-clearance',
    category: 'warning',
    shape: 'diamond',
    name: { en: 'Low Clearance Ahead', es: 'Altura libre baja (puente o túnel)' },
    colorMeaning: {
      en: 'Yellow warning diamond with height measurement framed by vertical clearance arrows.',
      es: 'Rombo amarillo con altura máxima entre flechas verticales hacia arriba y abajo.',
    },
    actionRequired: {
      en: 'Warns of an overpass, bridge, or tunnel ahead with limited vertical clearance (e.g., 12 ft 6 in). Do not proceed if your vehicle or cargo exceeds the posted height.',
      es: 'Advierte un puente o túnel adelante con altura limitada (ej. 12 pies 6 pulgadas). No avances si tu vehículo o carga supera esa altura.',
    },
    options: {
      en: [
        'Minimum speed is 12 mph in the tunnel',
        'Bridge or overpass height limit ahead — do not enter if taller than posted',
        'Road width narrows to 12 feet 6 inches',
        'Maximum gross weight of 12.6 tons',
      ],
      es: [
        'Velocidad mínima de 12 mph dentro del túnel',
        'Altura libre limitada adelante: no entres si tu vehículo es más alto',
        'El ancho del camino se reduce a 12 pies 6 pulgadas',
        'Peso máximo bruto de 12.6 toneladas',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · W12-2 (Warning)',
    sourceUrl: MUTCD_URL,
  },

  /* =========================================================
     SCHOOL & VULNERABLE ROAD USERS
     ========================================================= */
  {
    id: 'sign-bicycle-crossing',
    code: 'bicycle-crossing',
    category: 'school',
    shape: 'diamond',
    name: { en: 'Bicycle Crossing / Share the Road', es: 'Cruce de ciclistas' },
    colorMeaning: {
      en: 'Fluorescent yellow-green (or yellow) diamond with bicycle symbol warns of cyclists crossing or entering.',
      es: 'Rombo amarillo-verde fluorescente (o amarillo) con bicicleta: advierte presencia o cruce de ciclistas.',
    },
    actionRequired: {
      en: 'Watch carefully for bicycles crossing or riding along the roadway. Slow down, yield at bike crossings, and give at least 3 feet (or change lanes where required) when passing.',
      es: 'Vigila cuidadosamente bicicletas cruzando o circulando por la vía. Baja la velocidad, cede el paso en cruces y deja al menos 3 pies al rebasar.',
    },
    options: {
      en: [
        'Bicycles are prohibited on this roadway',
        'Bicycle repair shop ahead',
        'Watch for cyclists crossing or sharing the road and pass with safe clearance',
        'Motorcycles must ride single file only',
      ],
      es: [
        'Prohibida la circulación de bicicletas en esta vía',
        'Taller de reparación de bicicletas adelante',
        'Atento a ciclistas cruzando o en la vía; rebasa dejando espacio seguro',
        'Las motocicletas deben ir en fila india',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · W11-1 (Warning)',
    sourceUrl: MUTCD_URL,
  },

  /* =========================================================
     ADDITIONAL WORK ZONE SIGNS (MUTCD ORANGE)
     ========================================================= */
  {
    id: 'sign-flagger-ahead',
    code: 'flagger-ahead',
    category: 'work-zone',
    shape: 'diamond',
    name: { en: 'Flagger Ahead', es: 'Banderero / Control de obra adelante' },
    colorMeaning: {
      en: 'Orange diamond displaying a worker holding a flag signals live manual traffic control in a work zone.',
      es: 'Rombo naranja con trabajador sosteniendo bandera: indica control manual de tráfico en obra.',
    },
    actionRequired: {
      en: 'Reduce speed immediately, stay alert, and strictly obey all hand signals and STOP/SLOW paddles given by the road construction flagger.',
      es: 'Reduce la velocidad de inmediato, mantente alerta y obedece estrictamente las señales de ALTO/DESPACIO del banderero de obra.',
    },
    options: {
      en: [
        'School crossing guard ahead',
        'Parade route closed on weekends',
        'Road workers present only at night',
        'Work zone flagger ahead — slow down and obey their STOP/SLOW signals',
      ],
      es: [
        'Guardia escolar peatonal adelante',
        'Ruta de desfile cerrada en fin de semana',
        'Trabajadores presentes solo por la noche',
        'Banderero de obra adelante: baja velocidad y obedece sus señales de ALTO/DESPACIO',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · W20-7 (Temporary Traffic Control)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-detour',
    code: 'detour',
    category: 'work-zone',
    shape: 'rectangle-h',
    name: { en: 'Detour', es: 'Desvío (DETOUR)' },
    colorMeaning: {
      en: 'Orange horizontal rectangle with black arrow marks a temporary rerouted travel path.',
      es: 'Rectángulo naranja horizontal con flecha negra: indica una ruta alterna temporal.',
    },
    actionRequired: {
      en: 'The normal route ahead is closed or restricted due to road work or an incident. Follow the orange detour arrows until you rejoin the regular roadway.',
      es: 'La vía normal está cerrada o restringida por obras o incidente. Sigue las flechas naranjas del desvío hasta reincorporarte a la ruta habitual.',
    },
    options: {
      en: [
        'Temporary alternate route around a road closure — follow the arrow',
        'Permanent scenic bypass to a state park',
        'One-way street restricted to delivery trucks',
        'Emergency shoulder lane open for passing',
      ],
      es: [
        'Ruta alterna temporal por cierre vial: sigue la dirección de la flecha',
        'Desvío turístico permanente hacia un parque estatal',
        'Calle de un sentido exclusiva para reparto',
        'Acotamiento habilitado para rebasar',
      ],
    },
    correctIndex: 0,
    mutcdRef: 'MUTCD 11th Ed. · M4-9 (Temporary Traffic Control)',
    sourceUrl: MUTCD_URL,
  },

  /* =========================================================
     GUIDE, MOTORIST SERVICES & RECREATION SIGNS (GREEN/BLUE/BROWN)
     ========================================================= */
  {
    id: 'sign-interstate-shield',
    code: 'interstate-shield',
    category: 'guide',
    shape: 'shield',
    name: { en: 'Interstate Route Shield', es: 'Escudo de Autopista Interestatal' },
    colorMeaning: {
      en: 'Red, white, and blue shield uniquely identifies U.S. Interstate highways.',
      es: 'Escudo rojo, blanco y azul: identifica de forma exclusiva las autopistas interestatales de EE. UU.',
    },
    actionRequired: {
      en: 'Identifies an Interstate highway route number (odd numbers generally run north–south, even numbers run east–west; 3-digit numbers mark loops or spurs around cities).',
      es: 'Identifica el número de una autopista interestatal (impares suelen correr norte–sur; pares este–oeste; 3 dígitos indican circunvalaciones o ramales urbanos).',
    },
    options: {
      en: [
        'County road maintenance zone ahead',
        'Identifies a U.S. Interstate highway route number',
        'Maximum speed limit is 95 mph',
        'National park scenic trail marker',
      ],
      es: [
        'Zona de mantenimiento de camino rural',
        'Identifica el número de ruta de una autopista interestatal de EE. UU.',
        'Límite máximo de velocidad de 95 mph',
        'Marcador de sendero de parque nacional',
      ],
    },
    correctIndex: 1,
    mutcdRef: 'MUTCD 11th Ed. · M1-1 (Guide / Route Marker)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-hospital-service',
    code: 'hospital-service',
    category: 'guide',
    shape: 'square',
    name: { en: 'Hospital (Motorist Services)', es: 'Hospital (Servicios al conductor)' },
    colorMeaning: {
      en: 'Blue square with white letter H indicates motorist services (hospitals, gas, food, lodging).',
      es: 'Cuadro azul con letra H blanca: el color azul señala servicios al automovilista (hospital, gasolina, alojamiento).',
    },
    actionRequired: {
      en: 'Directs drivers toward a nearby hospital with emergency medical services (typically accompanied by a directional arrow).',
      es: 'Guía a los conductores hacia un hospital cercano con servicios de urgencias (suele llevar una flecha de dirección).',
    },
    options: {
      en: [
        'Helicopter landing pad on the highway',
        'High-occupancy vehicle (HOV) lane begins',
        'Motorist services guide: hospital nearby',
        'Historic landmark or state park',
      ],
      es: [
        'Helipuerto sobre la autopista',
        'Inicio de carril preferencial HOV',
        'Guía de servicios al conductor: hospital cercano',
        'Monumento histórico o parque estatal',
      ],
    },
    correctIndex: 2,
    mutcdRef: 'MUTCD 11th Ed. · D9-2 (Motorist Services)',
    sourceUrl: MUTCD_URL,
  },
  {
    id: 'sign-recreation-park',
    code: 'recreation-park',
    category: 'guide',
    shape: 'rectangle-h',
    name: { en: 'Recreation & Cultural Interest (Brown Guide)', es: 'Zona recreativa o parque (Guía marrón)' },
    colorMeaning: {
      en: 'Brown background with white symbols or text is reserved for public recreation, parks, and historic/cultural sites.',
      es: 'Fondo marrón con texto o símbolos blancos: reservado para parques públicos, recreación y sitios históricos o culturales.',
    },
    actionRequired: {
      en: 'Provides directional guidance toward state/national parks, campgrounds, or cultural sites—expect slower turning vehicles, RVs, and pedestrians near entrances.',
      es: 'Orienta hacia parques estatales/nacionales, campamentos o sitios culturales; espera autos más lentos, casas rodantes y peatones cerca de los accesos.',
    },
    options: {
      en: [
        'Mandatory detour for commercial trucks',
        'Temporary construction zone ahead',
        'Motorist fuel and hospital exit only',
        'Public park, recreation area, or historic/cultural site ahead',
      ],
      es: [
        'Desvío obligatorio para camiones comerciales',
        'Zona temporal de obras viales adelante',
        'Salida exclusiva de combustible y hospital',
        'Parque público, área recreativa o sitio histórico/cultural adelante',
      ],
    },
    correctIndex: 3,
    mutcdRef: 'MUTCD 11th Ed. · D7-1 / General Recreation (Guide)',
    sourceUrl: MUTCD_URL,
  },
];
