import React, { useEffect, useState } from 'react';
import type { Locale } from '../types/permit';
import { getLabMasteredIds, recordLabOutcome, resetLabProgress } from '../lib/progressStore';

interface RoadScenarioLabProps {
  readonly locale: Locale;
  readonly compactHome?: boolean;
  readonly fullLabHref?: string;
}

type LabTab =
  | 'hill'
  | 'bus'
  | 'right-of-way'
  | 'signals'
  | 'markings'
  | 'no-zones'
  | 'stopping'
  | 'parking';

const LAB_MODULES: readonly {
  readonly id: LabTab;
  readonly num: number;
  readonly label: { readonly en: string; readonly es: string };
}[] = [
  { id: 'hill', num: 1, label: { en: 'Hill parking', es: 'Llantas en cuesta' } },
  { id: 'bus', num: 2, label: { en: 'School bus', es: 'Autobús escolar' } },
  { id: 'right-of-way', num: 3, label: { en: 'Right-of-way & Roundabout', es: 'Prioridad y Glorieta' } },
  { id: 'signals', num: 4, label: { en: 'Flashing Yellow Arrow', es: 'Flecha amarilla' } },
  { id: 'markings', num: 5, label: { en: 'Pavement lines', es: 'Marcas viales' } },
  { id: 'no-zones', num: 6, label: { en: 'Truck No-Zones', es: 'Puntos ciegos' } },
  { id: 'stopping', num: 7, label: { en: 'Stopping physics', es: 'Física de frenado' } },
  { id: 'parking', num: 8, label: { en: 'Hydrant & curbs', es: 'Hidrante y banquetas' } },
];

const BUS_CASES = [
  {
    id: 'ny-divided',
    state: { en: 'New York (Divided)', es: 'Nueva York (Dividida)' },
    roadType: 'divided' as const,
    correctAction: 'stop' as const,
    explain: {
      en: 'New York is strict: oncoming drivers MUST stop at least 20 ft away even across a divided highway median.',
      es: 'Nueva York es estricto: el sentido opuesto DEBE detenerse al menos a 20 pies incluso si hay mediana divisoria.',
    },
    source: 'NY DMV Ch. 6 · dmv.ny.gov',
  },
  {
    id: 'ga-center',
    state: { en: 'Georgia (Center Lane)', es: 'Georgia (Carril central)' },
    roadType: 'center-lane' as const,
    correctAction: 'stop' as const,
    explain: {
      en: 'In Georgia (and Florida), a painted center turn lane is NOT a physical barrier. Both directions must stop.',
      es: 'En Georgia (y Florida) un carril central pintado NO es barrera física. Ambos sentidos deben detenerse.',
    },
    source: 'GA DDS Sec. 5 · dds.georgia.gov',
  },
  {
    id: 'nj-median',
    state: { en: 'New Jersey (Median)', es: 'Nueva Jersey (Mediana)' },
    roadType: 'divided' as const,
    correctAction: 'slow10' as const,
    explain: {
      en: 'Across a raised median or safety island in New Jersey, oncoming traffic does not come to a full stop, but MUST slow down to 10 mph or less.',
      es: 'Con mediana elevada o isla de seguridad en Nueva Jersey, el sentido opuesto no hace alto total, pero DEBE bajar a máximo 10 mph.',
    },
    source: 'NJ MVC Ch. 4 · nj.gov/mvc',
  },
  {
    id: 'fl-unpaved',
    state: { en: 'Florida (≥5 ft Median)', es: 'Florida (Mediana ≥5 pies)' },
    roadType: 'divided' as const,
    correctAction: 'go' as const,
    explain: {
      en: 'In Florida, oncoming vehicles do NOT have to stop when separated by a raised barrier or unpaved space at least 5 feet wide.',
      es: 'En Florida el sentido contrario NO está obligado a parar cuando hay barrera física o franja sin pavimentar de al menos 5 pies.',
    },
    source: 'FLHSMV Sec. 7 · flhsmv.gov',
  },
  {
    id: 'tx-divided',
    state: { en: 'Texas (Raised Median)', es: 'Texas (Barrera física)' },
    roadType: 'divided' as const,
    correctAction: 'go' as const,
    explain: {
      en: 'In Texas, oncoming traffic does NOT have to stop only when the highway is separated by a physical raised barrier or unpaved intervening space (not a painted turn lane).',
      es: 'En Texas el sentido contrario NO debe detenerse solo si existe una barrera física elevada o espacio sin pavimentar (un carril pintado no cuenta).',
    },
    source: 'TxDPS DL-7 Ch. 4 · dps.texas.gov',
  },
  {
    id: 'ca-divided',
    state: { en: 'California (Divided)', es: 'California (Dividida)' },
    roadType: 'divided' as const,
    correctAction: 'go' as const,
    explain: {
      en: 'In California, you do not have to stop if the school bus is on the opposite side of a divided highway or multi-lane road (2+ lanes each way).',
      es: 'En California no debes detenerte si el autobús está del lado opuesto de una autopista dividida o vía con 2 o más carriles por sentido.',
    },
    source: 'CA DMV Sec. 7 · dmv.ca.gov',
  },
];

const SIGNAL_CASES = [
  {
    id: 'fya' as const,
    label: { en: 'Flashing Yellow Arrow', es: 'Flecha amarilla intermitente' },
    correct: 'yield' as const,
    explain: {
      en: 'MUTCD Flashing Yellow Arrow (FYA): Left turns are PERMITTED, but you do NOT have right-of-way. Yield to oncoming traffic and crossing pedestrians before turning.',
      es: 'Flecha Amarilla Intermitente (FYA del MUTCD): el giro izquierdo está PERMITIDO, pero NO tienes preferencia. Cede primero al tráfico de frente y peatones.',
    },
    source: 'FHWA MUTCD Ch. 4D · mutcd.fhwa.dot.gov',
  },
  {
    id: 'green-arrow' as const,
    label: { en: 'Solid Green Arrow', es: 'Flecha verde fija' },
    correct: 'protected' as const,
    explain: {
      en: 'Solid Green Arrow: Protected left turn. Oncoming traffic is stopped by a red signal; turn left after confirming the intersection is clear.',
      es: 'Flecha verde fija: giro izquierdo protegido. El tráfico de frente tiene luz roja; gira tras confirmar que el cruce está libre.',
    },
    source: 'FHWA MUTCD Ch. 4D · mutcd.fhwa.dot.gov',
  },
  {
    id: 'green-ball' as const,
    label: { en: 'Solid Green (Turning Left)', es: 'Verde fija (girando izq.)' },
    correct: 'yield' as const,
    explain: {
      en: 'A solid round green light allows a left turn ONLY after yielding to oncoming vehicles and pedestrians; it is never a protected turn.',
      es: 'Una luz verde redonda fija permite girar a la izquierda SOLO tras ceder el paso al tráfico de frente y peatones; nunca es un giro protegido.',
    },
    source: 'CA Sec. 4 · TX Ch. 5 · FL Sec. 4',
  },
  {
    id: 'dark' as const,
    label: { en: 'Blacked-Out Signal', es: 'Semáforo apagado' },
    correct: 'allway' as const,
    explain: {
      en: 'When a traffic signal is completely dark/out due to a power outage, treat the intersection exactly like an all-way STOP sign.',
      es: 'Cuando un semáforo está totalmente apagado por falla eléctrica, trata la intersección exactamente como un cruce de 4 ALTOS.',
    },
    source: 'CA Sec. 4 · NY Ch. 4 · IL Ch. 9',
  },
];

const MARKING_CASES = [
  {
    id: 'double-yellow' as const,
    label: { en: 'Double Solid Yellow', es: 'Doble amarilla continua' },
    correct: 'no-pass' as const,
    explain: {
      en: 'Double solid yellow lines separate opposing traffic: passing is strictly prohibited from BOTH directions (crossing is only allowed to turn into a driveway or alley).',
      es: 'La doble línea amarilla continua separa sentidos opuestos: prohíbe rebasar en AMBOS sentidos (solo puedes cruzarla para entrar o salir de un acceso privado).',
    },
    source: 'FHWA MUTCD Ch. 3B',
  },
  {
    id: 'broken-your-side' as const,
    label: { en: 'Dashed on Your Side', es: 'Discontinua de tu lado' },
    correct: 'may-pass' as const,
    explain: {
      en: 'When the dashed yellow line is next to YOUR lane, you may cross it to pass when oncoming traffic is clear. Traffic on the solid-line side may not pass.',
      es: 'Cuando la línea amarilla discontinua está junto a TU carril, puedes rebasar si no vienen autos de frente. Quien tiene la línea continua no puede rebasar.',
    },
    source: 'FHWA MUTCD Ch. 3B',
  },
  {
    id: 'center-turn' as const,
    label: { en: 'Shared Center Turn Lane', es: 'Carril central compartido' },
    correct: 'left-only' as const,
    explain: {
      en: 'A center lane bordered by solid outside and dashed inside yellow lines is shared by both directions ONLY for left turns (never for through driving or passing).',
      es: 'El carril central con amarilla continua afuera y discontinua adentro es compartido SOLO para girar a la izquierda (nunca para circular recto ni rebasar).',
    },
    source: 'CA Sec. 6 · FL Sec. 4 · GA Sec. 4',
  },
  {
    id: 'white-dashed' as const,
    label: { en: 'Broken White Line', es: 'Blanca discontinua' },
    correct: 'same-dir' as const,
    explain: {
      en: 'White lines separate traffic moving in the SAME direction. A broken white line allows safe lane changes after signaling and checking blind spots.',
      es: 'Las líneas blancas separan carriles del MISMO sentido. La línea blanca discontinua permite cambiar de carril de forma segura tras poner direccional y revisar espejos.',
    },
    source: 'FHWA MUTCD Ch. 3B',
  },
];

const NO_ZONE_SPOTS = {
  front: {
    visible: false,
    title: { en: 'Front No-Zone (~20 ft)', es: 'Zona Ciega Frontal (~20 pies)' },
    note: {
      en: 'Hidden under the high cab hood! Never cut back in front of a truck until you can see its entire front cab in your rearview mirror.',
      es: '¡Oculto bajo el cofre alto! Nunca te cierres delante de un tráiler hasta ver toda la cabina completa en tu espejo retrovisor.',
    },
  },
  rear: {
    visible: false,
    title: { en: 'Rear No-Zone (~30 ft)', es: 'Zona Ciega Trasera (~30 pies)' },
    note: {
      en: 'Commercial trucks have no center rearview mirror. Tailgating within 30 ft hides you completely and blocks your own view ahead.',
      es: 'Los camiones no tienen retrovisor central. Pegarte a menos de 30 pies te vuelve invisible y bloquea tu propia visibilidad.',
    },
  },
  left: {
    visible: false,
    title: { en: 'Left-Side No-Zone (1 lane)', es: 'Zona Ciega Izquierda (1 carril)' },
    note: {
      en: 'Smaller than the right side, but lingering right beside the driver door or trailer hides you from side mirrors. Pass promptly.',
      es: 'Es menor que la derecha, pero quedarte junto a la puerta o el remolque te saca del espejo. Rebasa sin demorarte.',
    },
  },
  right: {
    visible: false,
    title: { en: 'Right-Side No-Zone (2 FULL lanes, LARGEST)', es: 'Zona Ciega Derecha (2 carriles: la más grande)' },
    note: {
      en: 'DANGER: The passenger side blind spot stretches across TWO full lanes along the entire rig. Never cruise on the right or squeeze during a wide right turn.',
      es: 'PELIGRO: El punto ciego derecho abarca DOS carriles completos a lo largo del camión. Nunca viajes del lado derecho ni te metas en un giro abierto.',
    },
  },
  safe: {
    visible: true,
    title: { en: 'Visible Zone: Safe Mirror Contact', es: 'Zona Visible: Contacto Seguro por Espejo' },
    note: {
      en: 'You can clearly see the truck driver’s face in their left side mirror; meaning they can see you too. Pass decisively on the left.',
      es: 'Ves con claridad al chofer en su espejo izquierdo: él también te ve. Adelanta con decisión por el lado izquierdo.',
    },
  },
} as const;

type NoZonePos = keyof typeof NO_ZONE_SPOTS;

const STOPPING_TABLE: Record<number, { reaction: number; brakingDry: number }> = {
  20: { reaction: 44, brakingDry: 19 },
  30: { reaction: 66, brakingDry: 43 },
  40: { reaction: 88, brakingDry: 76 },
  50: { reaction: 110, brakingDry: 119 },
  60: { reaction: 132, brakingDry: 172 },
  70: { reaction: 154, brakingDry: 234 },
};

const CURB_COLORS = [
  {
    id: 'red',
    hex: '#DC2626',
    name: { en: 'Red Curb', es: 'Banqueta Roja' },
    rule: {
      en: 'No stopping, standing, or parking at any time (fire lanes, hydrants, bus zones).',
      es: 'Prohibido detenerse, esperar o estacionarse en cualquier momento (hidrantes, bomberos).',
    },
  },
  {
    id: 'yellow',
    hex: '#EAB308',
    name: { en: 'Yellow Curb', es: 'Banqueta Amarilla' },
    rule: {
      en: 'Loading/unloading passengers or freight only; stay with your vehicle during posted hours.',
      es: 'Solo carga y descarga de pasajeros o mercancía; permanece junto al vehículo en el horario indicado.',
    },
  },
  {
    id: 'white',
    hex: '#E2E8F0',
    name: { en: 'White Curb', es: 'Banqueta Blanca' },
    rule: {
      en: 'Short passenger pickup/drop-off or mail drop only (typically 5 minutes or less).',
      es: 'Solo ascenso o descenso breve de pasajeros o correo (usualmente 5 minutos o menos).',
    },
  },
  {
    id: 'blue',
    hex: '#2563EB',
    name: { en: 'Blue Curb', es: 'Banqueta Azul' },
    rule: {
      en: 'Reserved exclusively for vehicles with a valid disability placard or license plate.',
      es: 'Reservada exclusivamente para vehículos con placa o permiso vigente de discapacidad.',
    },
  },
  {
    id: 'green',
    hex: '#16A34A',
    name: { en: 'Green Curb', es: 'Banqueta Verde' },
    rule: {
      en: 'Short-term time-limited parking (check the posted time on the curb or sign, e.g., 10–30 min).',
      es: 'Estacionamiento de corta duración con límite de tiempo pintado o en letrero (ej. 10–30 min).',
    },
  },
] as const;

export default function RoadScenarioLab({ locale, compactHome = false, fullLabHref }: RoadScenarioLabProps) {
  const [viewLocale, setViewLocale] = useState<Locale>(locale);
  const isEs = viewLocale === 'es';
  const [labTab, setLabTab] = useState<LabTab>('hill');
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  // 1. Hill Parking State
  const [slope, setSlope] = useState<'uphill' | 'downhill'>('uphill');
  const [hasCurb, setHasCurb] = useState<boolean>(true);
  const [wheelDir, setWheelDir] = useState<'left' | 'straight' | 'right'>('straight');
  const [testedHill, setTestedHill] = useState<boolean>(false);

  // 2. School Bus State
  const [busIdx, setBusIdx] = useState<number>(0);
  const [busChoice, setBusChoice] = useState<'stop' | 'slow10' | 'go' | null>(null);

  // 3. Right-of-Way (3 sub-cases: 4-way, T-intersection, Roundabout)
  const [rowCase, setRowCase] = useState<'4-way' | 't-int' | 'roundabout'>('4-way');
  const [rowPicked, setRowPicked] = useState<'A' | 'B' | null>(null);

  // 4. Traffic Signals & Flashing Yellow Arrow
  const [sigIdx, setSigIdx] = useState<number>(0);
  const [sigChoice, setSigChoice] = useState<'protected' | 'yield' | 'allway' | null>(null);

  // 5. Pavement Markings
  const [markIdx, setMarkIdx] = useState<number>(0);
  const [markChoice, setMarkChoice] = useState<'no-pass' | 'may-pass' | 'left-only' | 'same-dir' | null>(null);

  // 6. Truck No-Zones
  const [truckPos, setTruckPos] = useState<NoZonePos>('right');
  const [noZoneQuiz, setNoZoneQuiz] = useState<'left' | 'right' | 'front' | null>(null);

  // 7. Stopping Distance Physics
  const [speedMph, setSpeedMph] = useState<number>(60);
  const [surface, setSurface] = useState<'dry' | 'wet' | 'ice'>('dry');
  const [stopQuiz, setStopQuiz] = useState<'2x' | '4x' | 'same' | null>(null);

  // 8. Hydrant Distance & Curb Colors
  const [hydrantRule, setHydrantRule] = useState<15 | 10>(15);
  const [carFeet, setCarFeet] = useState<number>(8);
  const [curbColorId, setCurbColorId] = useState<string>('red');
  const [parkChecked, setParkChecked] = useState<boolean>(false);

  useEffect(() => {
    function sync() {
      setMasteredIds(getLabMasteredIds());
    }
    sync();
    window.addEventListener('writtenpermit:progress-updated', sync);
    return () => window.removeEventListener('writtenpermit:progress-updated', sync);
  }, []);

  const masteredSet = new Set(masteredIds);
  const masteredCount = LAB_MODULES.filter((m) => masteredSet.has(m.id)).length;
  const activeIdx = LAB_MODULES.findIndex((m) => m.id === labTab);
  const nextModule = LAB_MODULES[(activeIdx + 1) % LAB_MODULES.length];

  function markMastered(id: LabTab) {
    recordLabOutcome(id, true);
  }

  // Hill computed
  const expectedWheel: 'left' | 'right' = slope === 'uphill' && hasCurb ? 'left' : 'right';
  const hillCorrect = wheelDir === expectedWheel;
  const wheelAngle = wheelDir === 'left' ? -28 : wheelDir === 'right' ? 28 : 0;

  // Bus computed
  const activeBus = BUS_CASES[busIdx];

  // Right-of-way computed
  const rowExpected: 'A' | 'B' = rowCase === '4-way' ? 'B' : 'A';

  // Signals & Markings computed
  const activeSignal = SIGNAL_CASES[sigIdx];
  const activeMarking = MARKING_CASES[markIdx];

  // Stopping distance computed (true 1:1 proportional scale with 300 ft football field)
  const baseStop = STOPPING_TABLE[speedMph] ?? STOPPING_TABLE[60];
  const surfMult = surface === 'dry' ? 1 : surface === 'wet' ? 2 : 4;
  const reactFt = baseStop.reaction;
  const brakeFt = baseStop.brakingDry * surfMult;
  const totalStopFt = reactFt + brakeFt;
  const scaleMaxFt = Math.max(400, Math.ceil((totalStopFt + 40) / 100) * 100);
  const trackW = 340;
  const reactBarPx = Math.max(12, Math.round((reactFt / scaleMaxFt) * trackW));
  const brakeBarPx = Math.max(8, Math.min(trackW - reactBarPx, Math.round((brakeFt / scaleMaxFt) * trackW)));
  const footballFieldPx = Math.round((300 / scaleMaxFt) * trackW);
  const fieldRatio = (totalStopFt / 300).toFixed(1);

  // Hydrant parking computed
  const hydrantLegal = carFeet >= hydrantRule;
  const activeCurb = CURB_COLORS.find((c) => c.id === curbColorId) ?? CURB_COLORS[0];

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
            <span className="badge badge-emerald">
              {isEs ? 'Laboratorio vial interactivo · 8 simuladores' : 'Interactive Road Lab · 8 simulators'}
            </span>
            <span className="lab-mastery-pill mono">
              {masteredCount} / {LAB_MODULES.length} {isEs ? 'dominadas' : 'mastered'}
            </span>
          </div>
          <h2 style={{ marginBottom: '4px' }}>
            {isEs ? 'Practica las 8 maniobras donde más reprueban en el DMV' : 'Master the 8 maneuvers most missed on DMV exams'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.93rem' }}>
            {isEs
              ? 'Simuladores visuales creados sobre los estándares FHWA MUTCD, FMCSA y los 20 manuales estatales .gov.'
              : 'Hands-on visual simulations built directly from FHWA MUTCD, FMCSA, and all 10 verified .gov handbooks.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="inline-lang-toggle"
            onClick={() => setViewLocale((prev) => (prev === 'es' ? 'en' : 'es'))}
          >
            {locale === 'es'
              ? viewLocale === 'es' ? 'Ver en inglés' : 'Ver en español'
              : viewLocale === 'en' ? 'Ver en español' : 'See in English'}
          </button>
          {compactHome && fullLabHref && (
            <a href={fullLabHref} className="btn btn-emerald-soft btn-sm">
              {isEs ? 'Abrir página del Laboratorio →' : 'Open full Road Lab page →'}
            </a>
          )}
          {!compactHome && masteredCount > 0 && (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => resetLabProgress()}>
              {isEs ? 'Reiniciar progreso' : 'Reset lab'}
            </button>
          )}
        </div>
      </div>

      {/* 8-Module Visual Selector Strip with 2-Line Cards */}
      <div className="lab-module-strip" role="tablist" aria-label={isEs ? 'Elegir simulador vial' : 'Choose road simulator'}>
        {LAB_MODULES.map((m) => {
          const isDone = masteredSet.has(m.id);
          const isActive = labTab === m.id;
          const numStr = String(m.num).padStart(2, '0');
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`lab-mod-btn ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
              onClick={() => setLabTab(m.id)}
            >
              <span className="lab-mod-copy">
                <span className="lab-mod-kicker mono">
                  {numStr}
                  {isActive ? (isEs ? ' · ACTIVO' : ' · ACTIVE') : ''}
                </span>
                <span className="lab-mod-title">{m.label[viewLocale]}</span>
              </span>
              <span className="lab-mod-status" aria-hidden="true">
                {isDone ? '✓' : isActive ? '●' : ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* ==================== 1. HILL PARKING ==================== */}
      {labTab === 'hill' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador visual de llantas en pendiente' : 'Visual hill parking simulator'}>
              <defs>
                <linearGradient id="roadAsphaltHill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#353D4A" />
                  <stop offset="50%" stopColor="#404A59" />
                  <stop offset="100%" stopColor="#353D4A" />
                </linearGradient>
                <linearGradient id="carBodyEmerald" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#14B8A6" />
                  <stop offset="100%" stopColor="#0F6D5E" />
                </linearGradient>
                <filter id="vehShadowHill" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="4" dy="7" stdDeviation="5" floodColor="#0F172A" floodOpacity="0.42" />
                </filter>
              </defs>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="url(#roadAsphaltHill)" />
              <rect x="108" y="0" width="194" height="264" fill="rgba(255,255,255,0.03)" />
              <line x1="98" y1="0" x2="98" y2="264" stroke="#FBBF24" strokeWidth="4.5" strokeDasharray="18 14" />
              <g opacity="0.88" fill="#E2E8F0">
                <rect x="14" y="18" width="70" height="24" rx="7" fill="rgba(15,23,42,0.55)" />
                <text x="49" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
                  {slope === 'uphill' ? (isEs ? 'SUBIDA ↑' : 'UPHILL ↑') : (isEs ? 'BAJADA ↓' : 'DOWNHILL ↓')}
                </text>
                <text x="49" y="242" textAnchor="middle" fontSize="9.5" fill="#94A3B8" fontWeight="600" fontFamily="Inter, sans-serif">
                  {isEs ? 'TRÁFICO' : 'TRAFFIC'}
                </text>
              </g>
              {hasCurb ? (
                <>
                  <rect x="304" y="0" width="14" height="264" fill="#CBD5E1" />
                  <line x1="304" y1="0" x2="304" y2="264" stroke="#64748B" strokeWidth="2" />
                  <rect x="318" y="0" width="54" height="264" fill="#E9EEF2" />
                  <rect x="372" y="0" width="48" height="264" fill="#A7D7B8" />
                  <circle cx="396" cy="48" r="18" fill="#34966A" />
                  <circle cx="396" cy="212" r="20" fill="#2D865E" />
                  <text x="345" y="132" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif" transform="rotate(-90 345 132)">
                    {isEs ? 'BANQUETA' : 'CURB'}
                  </text>
                </>
              ) : (
                <>
                  <line x1="304" y1="0" x2="304" y2="264" stroke="#FFFFFF" strokeWidth="3.5" />
                  <rect x="306" y="0" width="32" height="264" fill="#8B8E7A" opacity="0.55" />
                  <rect x="338" y="0" width="82" height="264" fill="#9FD3AE" />
                  <circle cx="384" cy="54" r="20" fill="#2D865E" />
                  <circle cx="384" cy="210" r="19" fill="#34966A" />
                  <text x="322" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif" transform="rotate(-90 322 132)">
                    {isEs ? 'ACOTAMIENTO' : 'SHOULDER'}
                  </text>
                </>
              )}
              {testedHill && (
                <path
                  d={
                    hillCorrect
                      ? slope === 'uphill'
                        ? hasCurb ? 'M232 168 Q272 198 302 210' : 'M232 168 Q275 200 336 226'
                        : 'M232 94 Q276 62 304 52'
                      : slope === 'uphill'
                        ? 'M232 168 Q170 206 108 232'
                        : 'M232 94 Q165 54 108 34'
                  }
                  fill="none"
                  stroke={hillCorrect ? '#22C55E' : '#F43F5E'}
                  strokeWidth="4.5"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
              )}
              <g
                className="lab-car"
                filter="url(#vehShadowHill)"
                transform={
                  testedHill
                    ? hillCorrect
                      ? slope === 'uphill' ? 'translate(8, 12) rotate(-5 232 132)' : 'translate(8, -12) rotate(5 232 132)'
                      : slope === 'uphill' ? 'translate(-32, 22) rotate(16 232 132)' : 'translate(-32, -22) rotate(-16 232 132)'
                    : 'translate(0, 0)'
                }
              >
                <g transform={`translate(193, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.6" />
                </g>
                <g transform={`translate(271, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.6" />
                </g>
                <rect x="186" y="162" width="14" height="30" rx="4.5" fill="#0F172A" />
                <rect x="264" y="162" width="14" height="30" rx="4.5" fill="#0F172A" />
                <rect x="196" y="64" width="72" height="138" rx="20" fill="url(#carBodyEmerald)" stroke="#FFFFFF" strokeWidth="2" />
                <path d="M205 95 Q232 84 259 95 L254 117 L210 117 Z" fill="#CCFBF1" opacity="0.92" />
                <rect x="210" y="159" width="44" height="18" rx="5" fill="#CCFBF1" opacity="0.88" />
                <rect x="204" y="66" width="14" height="5" rx="2.5" fill="#FEF08A" />
                <rect x="246" y="66" width="14" height="5" rx="2.5" fill="#FEF08A" />
              </g>
            </svg>
          </div>
          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Paso 1: Escenario de la calle' : 'Step 1: Street condition'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <button type="button" className={slope === 'uphill' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setSlope('uphill'); setTestedHill(false); }}>
                  {isEs ? 'Cuesta arriba ↑' : 'Facing Uphill ↑'}
                </button>
                <button type="button" className={slope === 'downhill' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setSlope('downhill'); setTestedHill(false); }}>
                  {isEs ? 'Cuesta abajo ↓' : 'Facing Downhill ↓'}
                </button>
                <button type="button" className={hasCurb ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setHasCurb(true); setTestedHill(false); }}>
                  {isEs ? 'Con banqueta' : 'With curb'}
                </button>
                <button type="button" className={!hasCurb ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setHasCurb(false); setTestedHill(false); }}>
                  {isEs ? 'Sin banqueta' : 'No curb'}
                </button>
              </div>
            </div>
            <div>
              <span className="field-label">{isEs ? 'Paso 2: Gira las llantas delanteras' : 'Step 2: Turn your front wheels'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <button type="button" className={wheelDir === 'left' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setWheelDir('left'); setTestedHill(false); }}>
                  ↖ {isEs ? 'Izquierda (hacia calle)' : 'Left (away from curb)'}
                </button>
                <button type="button" className={wheelDir === 'straight' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setWheelDir('straight'); setTestedHill(false); }}>
                  ↑ {isEs ? 'Rectas' : 'Straight'}
                </button>
                <button type="button" className={wheelDir === 'right' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setWheelDir('right'); setTestedHill(false); }}>
                  ↗ {isEs ? 'Derecha (hacia orilla)' : 'Right (toward edge)'}
                </button>
              </div>
              <button
                type="button"
                className="btn btn-coral"
                onClick={() => {
                  setTestedHill(true);
                  if (wheelDir === expectedWheel) markMastered('hill');
                }}
              >
                {isEs ? 'Simular fallo de frenos (Probar)' : 'Test brake release'}
              </button>
            </div>
            {testedHill && (
              <div className={`sample-feedback ${hillCorrect ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>
                  {hillCorrect
                    ? isEs ? 'Maniobra segura.' : 'Safe wheel position.'
                    : isEs ? 'Riesgo: el auto rodaría hacia el tráfico.' : 'Unsafe: vehicle rolls into traffic.'}
                </strong>{' '}
                {slope === 'uphill' && hasCurb
                  ? isEs
                    ? 'Cuesta arriba CON banqueta: gira a la IZQUIERDA (lejos de la banqueta) para que la llanta se trabe contra el cordón.'
                    : 'Uphill WITH curb: turn LEFT (away from curb) so the tire catches the curb if brakes fail.'
                  : isEs
                    ? 'Cuesta abajo (con o sin banqueta) o cuesta arriba SIN banqueta: gira siempre a la DERECHA hacia la orilla.'
                    : 'Downhill (any curb) or uphill WITHOUT a curb: always turn RIGHT toward the edge so it rolls off the roadway.'}{' '}
                <span className="mono">(CA Sec. 6 · FL Sec. 7 · PA Ch. 3 · NJ Ch. 3)</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 2. SCHOOL BUS & MEDIAN (6 STATES) ==================== */}
      {labTab === 'bus' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de autobús escolar y mediana' : 'School bus median simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#9FD3AE" />
              <rect x="0" y="18" width="420" height="228" fill="#3B4352" />
              <line x1="0" y1="22" x2="420" y2="22" stroke="#F8FAFC" strokeWidth="2.5" />
              <line x1="0" y1="242" x2="420" y2="242" stroke="#F8FAFC" strokeWidth="2.5" />
              <line x1="0" y1="74" x2="420" y2="74" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="16 14" />
              <line x1="0" y1="194" x2="420" y2="194" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="16 14" />
              {activeBus.roadType === 'divided' ? (
                <g>
                  <rect x="0" y="114" width="420" height="36" fill="#6BB683" stroke="#E2E8F0" strokeWidth="2.5" />
                  <rect x="96" y="121" width="228" height="22" rx="6" fill="rgba(15, 58, 45, 0.78)" />
                  <text x="210" y="135.5" textAnchor="middle" fill="#ECFDF5" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'MEDIANA FÍSICA / BARRERA (≥ 5 PIES)' : 'RAISED / UNPAVED MEDIAN (≥ 5 FT)'}
                  </text>
                </g>
              ) : (
                <g>
                  <rect x="0" y="114" width="420" height="36" fill="#333B49" />
                  <line x1="0" y1="116" x2="420" y2="116" stroke="#FBBF24" strokeWidth="3" />
                  <line x1="0" y1="122" x2="420" y2="122" stroke="#FBBF24" strokeWidth="2" strokeDasharray="10 8" />
                  <line x1="0" y1="148" x2="420" y2="148" stroke="#FBBF24" strokeWidth="3" />
                  <line x1="0" y1="142" x2="420" y2="142" stroke="#FBBF24" strokeWidth="2" strokeDasharray="10 8" />
                  <text x="210" y="136" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'CARRIL CENTRAL PINTADO' : 'PAINTED CENTER TURN LANE'}
                  </text>
                </g>
              )}
              <g transform="translate(212, 26)">
                <rect x="0" y="0" width="142" height="44" rx="9" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
                <rect x="14" y="5" width="110" height="34" rx="5" fill="#FBBF24" />
                <text x="71" y="26" textAnchor="middle" fill="#141413" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">SCHOOL BUS</text>
                <circle cx="8" cy="7" r="5.5" fill="#EF4444" className="bus-flash" />
                <circle cx="8" cy="37" r="5.5" fill="#EF4444" className="bus-flash" />
                <rect x="18" y="44" width="22" height="15" rx="3" fill="#DC2626" stroke="#FFF" strokeWidth="1.5" />
                <text x="29" y="54.5" textAnchor="middle" fill="#FFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">STOP</text>
              </g>
              <g transform="translate(74, 158)">
                <rect x="0" y="0" width="84" height="36" rx="11" fill="#0F6D5E" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="46" y="5" width="16" height="26" rx="4" fill="#CCFBF1" opacity="0.9" />
                <text x="27" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
                  {isEs ? 'TÚ →' : 'YOU →'}
                </text>
              </g>
            </svg>
          </div>
          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Cambia de estado (6 leyes estatales reales):' : 'Switch state (6 real state laws):'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {BUS_CASES.map((c, idx) => (
                  <button key={c.id} type="button" className={busIdx === idx ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setBusIdx(idx); setBusChoice(null); }}>
                    {c.state[viewLocale]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="field-label">
                {isEs ? 'Vas en el auto verde en sentido contrario. ¿Qué haces?' : 'You are driving the emerald oncoming car. What do you do?'}
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {(['stop', 'slow10', 'go'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={busChoice === opt ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                    onClick={() => {
                      setBusChoice(opt);
                      if (opt === activeBus.correctAction) markMastered('bus');
                    }}
                  >
                    {opt === 'stop' ? (isEs ? 'Alto total' : 'Full stop') : opt === 'slow10' ? (isEs ? 'Bajar a 10 mph' : 'Slow to 10 mph') : (isEs ? 'Seguir con precaución' : 'Proceed carefully')}
                  </button>
                ))}
              </div>
            </div>
            {busChoice && (
              <div className={`sample-feedback ${busChoice === activeBus.correctAction ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>
                  {busChoice === activeBus.correctAction
                    ? isEs ? 'Exacto.' : 'Exactly right.'
                    : isEs ? 'Cuidado: en este estado la regla es distinta.' : 'Careful: this state has a different rule.'}
                </strong>{' '}
                {activeBus.explain[viewLocale]} <span className="mono">({activeBus.source})</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 3. RIGHT-OF-WAY: 4-WAY, T-INTERSECTION & ROUNDABOUT ==================== */}
      {labTab === 'right-of-way' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            {rowCase === '4-way' && (
              <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Intersección de 4 altos' : '4-way stop intersection'}>
                <rect x="0" y="0" width="420" height="264" rx="14" fill="#B6DEC2" />
                <rect x="147" y="0" width="126" height="264" fill="#E2E8F0" />
                <rect x="0" y="67" width="420" height="130" fill="#E2E8F0" />
                <rect x="155" y="0" width="110" height="264" fill="#3B4352" />
                <rect x="0" y="75" width="420" height="114" fill="#3B4352" />
                <line x1="210" y1="0" x2="210" y2="75" stroke="#FBBF24" strokeWidth="3" />
                <line x1="210" y1="189" x2="210" y2="264" stroke="#FBBF24" strokeWidth="3" />
                <line x1="0" y1="132" x2="155" y2="132" stroke="#FBBF24" strokeWidth="3" />
                <line x1="265" y1="132" x2="420" y2="132" stroke="#FBBF24" strokeWidth="3" />
                <line x1="214" y1="182" x2="262" y2="182" stroke="#FFF" strokeWidth="4" />
                <line x1="264" y1="78" x2="264" y2="128" stroke="#FFF" strokeWidth="4" />
                {rowPicked && <path d="M295 103 L116 103" stroke="#22C55E" strokeWidth="4.5" strokeDasharray="8 6" strokeLinecap="round" />}
                <g style={{ cursor: 'pointer' }} onClick={() => setRowPicked('A')}>
                  <rect x="222" y="198" width="34" height="54" rx="9" fill="#0F6D5E" stroke={rowPicked === 'A' ? '#F43F5E' : '#FFF'} strokeWidth="2.5" />
                  <text x="239" y="230" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">A</text>
                </g>
                <g style={{ cursor: 'pointer' }} onClick={() => { setRowPicked('B'); markMastered('right-of-way'); }}>
                  <rect x="280" y="86" width="56" height="34" rx="9" fill="#F97316" stroke={rowPicked === 'B' ? '#22C55E' : '#FFF'} strokeWidth="2.5" />
                  <text x="308" y="107" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">B</text>
                </g>
              </svg>
            )}

            {rowCase === 't-int' && (
              <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Intersección en T' : 'T-intersection right of way'}>
                <rect x="0" y="0" width="420" height="264" rx="14" fill="#B6DEC2" />
                {/* Through road top */}
                <rect x="0" y="54" width="420" height="106" fill="#3B4352" />
                <line x1="0" y1="107" x2="420" y2="107" stroke="#FBBF24" strokeWidth="3" />
                {/* Terminating vertical road bottom */}
                <rect x="155" y="160" width="110" height="104" fill="#3B4352" />
                <line x1="210" y1="160" x2="210" y2="264" stroke="#FBBF24" strokeWidth="3" />
                <line x1="214" y1="162" x2="262" y2="162" stroke="#FFF" strokeWidth="4" />
                {rowPicked && <path d="M135 132 L345 132" stroke="#22C55E" strokeWidth="4.5" strokeDasharray="8 6" strokeLinecap="round" />}
                {/* Car A on through road */}
                <g style={{ cursor: 'pointer' }} onClick={() => { setRowPicked('A'); markMastered('right-of-way'); }}>
                  <rect x="64" y="116" width="58" height="34" rx="9" fill="#0F6D5E" stroke={rowPicked === 'A' ? '#22C55E' : '#FFF'} strokeWidth="2.5" />
                  <text x="93" y="137" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">A →</text>
                </g>
                {/* Car B on terminating street */}
                <g style={{ cursor: 'pointer' }} onClick={() => setRowPicked('B')}>
                  <rect x="222" y="182" width="34" height="56" rx="9" fill="#F97316" stroke={rowPicked === 'B' ? '#F43F5E' : '#FFF'} strokeWidth="2.5" />
                  <text x="239" y="214" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">B ↑</text>
                </g>
              </svg>
            )}

            {rowCase === 'roundabout' && (
              <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Glorieta o rotonda' : 'Roundabout right of way'}>
                <rect x="0" y="0" width="420" height="264" rx="14" fill="#B6DEC2" />
                {/* Approach roads */}
                <rect x="172" y="0" width="76" height="264" fill="#3B4352" />
                <rect x="0" y="94" width="420" height="76" fill="#3B4352" />
                {/* Circular roundabout asphalt */}
                <circle cx="210" cy="132" r="82" fill="#3B4352" stroke="#E2E8F0" strokeWidth="3" />
                {/* Central grass island */}
                <circle cx="210" cy="132" r="35" fill="#6BB683" stroke="#E2E8F0" strokeWidth="3" />
                <text x="210" y="128" textAnchor="middle" fill="#ECFDF5" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
                  ↺
                </text>
                <text x="210" y="143" textAnchor="middle" fill="#ECFDF5" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif">
                  {isEs ? 'ANTIHOR.' : 'CCW'}
                </text>
                {/* Yield dashed line at bottom approach */}
                <line x1="212" y1="212" x2="246" y2="212" stroke="#FFF" strokeWidth="4" strokeDasharray="6 4" />
                {rowPicked && (
                  <path d="M168 168 A 58 58 0 0 0 255 168" fill="none" stroke="#22C55E" strokeWidth="4" strokeDasharray="7 5" />
                )}
                {/* Car A centered cleanly inside circular lane (radius ~59) */}
                <g style={{ cursor: 'pointer' }} onClick={() => { setRowPicked('A'); markMastered('right-of-way'); }}>
                  <rect x="155" y="145" width="26" height="38" rx="7" transform="rotate(-44 168 164)" fill="#0F6D5E" stroke={rowPicked === 'A' ? '#22C55E' : '#FFF'} strokeWidth="2.5" />
                  <text x="168" y="168" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">A</text>
                </g>
                {/* Car B waiting cleanly behind yield line */}
                <g style={{ cursor: 'pointer' }} onClick={() => setRowPicked('B')}>
                  <rect x="215" y="218" width="28" height="38" rx="7" fill="#F97316" stroke={rowPicked === 'B' ? '#F43F5E' : '#FFF'} strokeWidth="2.5" />
                  <text x="229" y="241" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">B</text>
                </g>
              </svg>
            )}
          </div>

          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Elige el tipo de cruce:' : 'Choose intersection type:'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                <button type="button" className={rowCase === '4-way' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setRowCase('4-way'); setRowPicked(null); }}>
                  {isEs ? '4 Altos simultáneos' : '4-Way Stop'}
                </button>
                <button type="button" className={rowCase === 't-int' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setRowCase('t-int'); setRowPicked(null); }}>
                  {isEs ? 'Intersección en T' : 'T-Intersection'}
                </button>
                <button type="button" className={rowCase === 'roundabout' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setRowCase('roundabout'); setRowPicked(null); }}>
                  {isEs ? 'Glorieta / Rotonda' : 'Roundabout'}
                </button>
              </div>
            </div>

            <p style={{ fontSize: '0.92rem', margin: 0 }}>
              {rowCase === '4-way'
                ? isEs ? 'Los autos A y B llegan al mismo segundo a un 4 Altos. Haz clic en el auto que pasa primero:' : 'Cars A and B arrive at a 4-way stop simultaneously. Click who goes first:'
                : rowCase === 't-int'
                  ? isEs ? 'El Auto A va por la vía continua y el Auto B llega por la calle que termina en T. ¿Quién tiene prioridad?' : 'Car A is on the through-road and Car B is on the terminating street. Who has right-of-way?'
                  : isEs ? 'El Auto A ya circula dentro de la glorieta y el Auto B quiere entrar. ¿Quién tiene prioridad?' : 'Car A is already circulating inside the roundabout while Car B approaches. Who has right-of-way?'}
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={rowPicked === 'A' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => {
                  setRowPicked('A');
                  if (rowExpected === 'A') markMastered('right-of-way');
                }}
              >
                {isEs ? 'Auto A (verde)' : 'Car A (emerald)'}
              </button>
              <button
                type="button"
                className={rowPicked === 'B' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => {
                  setRowPicked('B');
                  if (rowExpected === 'B') markMastered('right-of-way');
                }}
              >
                {isEs ? 'Auto B (naranja)' : 'Car B (coral)'}
              </button>
            </div>

            {rowPicked && (
              <div className={`sample-feedback ${rowPicked === rowExpected ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>
                  {rowPicked === rowExpected
                    ? isEs ? `Correcto: tiene prioridad el Auto ${rowExpected}.` : `Correct: Car ${rowExpected} has right-of-way.`
                    : isEs ? `Incorrecto: la prioridad es del Auto ${rowExpected}.` : `Incorrect: Car ${rowExpected} goes first.`}
                </strong>{' '}
                {rowCase === '4-way'
                  ? isEs ? 'Al llegar al mismo instante, siempre cedes al vehículo que está a tu DERECHA (B).' : 'When arriving simultaneously, always yield to the vehicle on your RIGHT (B).'
                  : rowCase === 't-int'
                    ? isEs ? 'En una intersección en T sin señales, el vehículo cuya calle termina (B) siempre cede a todo el tráfico de la vía continua (A).' : 'At an uncontrolled T-intersection, traffic on the terminating road (B) always yields to through-road traffic (A).'
                    : isEs ? 'En una glorieta siempre cedes a los vehículos que ya circulan adentro (A), avanzas en sentido antihorario y NUNCA te detienes dentro del círculo.' : 'At a roundabout, always yield to vehicles already circulating inside (A), move counter-clockwise, and NEVER stop inside the circle.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 4. SIGNALS & FLASHING YELLOW ARROW ==================== */}
      {labTab === 'signals' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de semáforo y flecha amarilla intermitente' : 'Traffic signal and flashing yellow arrow simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#B6DEC2" />
              <rect x="135" y="0" width="150" height="264" fill="#3B4352" />
              <rect x="0" y="84" width="420" height="96" fill="#3B4352" />
              <line x1="210" y1="0" x2="210" y2="84" stroke="#FBBF24" strokeWidth="3" />
              <line x1="210" y1="180" x2="210" y2="264" stroke="#FBBF24" strokeWidth="3" />
              {/* Left crosswalk */}
              <g fill="rgba(255,255,255,0.75)">
                <rect x="120" y="92" width="12" height="10" />
                <rect x="120" y="110" width="12" height="10" />
                <rect x="120" y="128" width="12" height="10" />
                <rect x="120" y="146" width="12" height="10" />
                <rect x="120" y="164" width="12" height="10" />
              </g>
              {/* Pedestrian crossing on left */}
              <circle cx="126" cy="120" r="6" fill="#FDE047" stroke="#111827" strokeWidth="1.8" />
              {/* Oncoming car moving south */}
              <rect x="160" y="22" width="32" height="50" rx="8" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
              <text x="176" y="51" textAnchor="middle" fill="#1E293B" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">↓</text>
              {/* Your car preparing left turn */}
              <rect x="220" y="192" width="34" height="52" rx="8" fill="#0F6D5E" stroke="#FFFFFF" strokeWidth="2" />
              <text x="237" y="222" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
                {isEs ? 'TÚ ↖' : 'YOU ↖'}
              </text>
              {/* Overhead 4-lens Traffic Signal Housing on right */}
              <g transform="translate(318, 24)">
                <rect x="0" y="0" width="66" height="176" rx="14" fill="#111827" stroke="#475569" strokeWidth="2.5" />
                {/* Red top */}
                <circle cx="33" cy="30" r="14" fill="#374151" />
                {/* Solid Yellow */}
                <circle cx="33" cy="68" r="14" fill="#374151" />
                {/* Flashing Yellow Arrow */}
                <circle cx="33" cy="106" r="14" fill={activeSignal.id === 'fya' ? '#27272A' : '#374151'} />
                {activeSignal.id === 'fya' && (
                  <path d="M40 106H27M33 99L26 106L33 113" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="bus-flash" />
                )}
                {/* Bottom Green lens */}
                <circle
                  cx="33"
                  cy="144"
                  r="14"
                  fill={activeSignal.id === 'green-ball' ? '#22C55E' : activeSignal.id === 'green-arrow' ? '#14532D' : '#374151'}
                />
                {activeSignal.id === 'green-arrow' && (
                  <path d="M40 144H27M33 137L26 144L33 151" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                )}
                {activeSignal.id === 'dark' && (
                  <text x="33" y="196" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
                    {isEs ? 'APAGADO' : 'OUTAGE'}
                  </text>
                )}
              </g>
            </svg>
          </div>
          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Cambia la fase del semáforo:' : 'Switch signal display:'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {SIGNAL_CASES.map((s, idx) => (
                  <button key={s.id} type="button" className={sigIdx === idx ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setSigIdx(idx); setSigChoice(null); }}>
                    {s.label[viewLocale]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="field-label">{isEs ? 'Quieres girar a la izquierda. ¿Qué significa esta luz?' : 'You want to turn left. What does this signal mean?'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={sigChoice === 'protected' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSigChoice('protected'); if (activeSignal.correct === 'protected') markMastered('signals'); }}
                >
                  {isEs ? 'Giro protegido (tengo preferencia)' : 'Protected turn (right-of-way)'}
                </button>
                <button
                  type="button"
                  className={sigChoice === 'yield' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSigChoice('yield'); if (activeSignal.correct === 'yield') markMastered('signals'); }}
                >
                  {isEs ? 'Permitido, pero debo ceder' : 'Allowed, must yield first'}
                </button>
                <button
                  type="button"
                  className={sigChoice === 'allway' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSigChoice('allway'); if (activeSignal.correct === 'allway') markMastered('signals'); }}
                >
                  {isEs ? 'Tratar como 4 Altos' : 'Treat as 4-Way Stop'}
                </button>
              </div>
            </div>
            {sigChoice && (
              <div className={`sample-feedback ${sigChoice === activeSignal.correct ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>{sigChoice === activeSignal.correct ? (isEs ? 'Correcto.' : 'Correct.') : (isEs ? 'Atención:' : 'Careful:')}</strong>{' '}
                {activeSignal.explain[viewLocale]} <span className="mono">({activeSignal.source})</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 5. PAVEMENT MARKINGS ==================== */}
      {labTab === 'markings' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Marcas pintadas en el asfalto' : 'Pavement lane markings simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#3B4352" />
              <line x1="22" y1="0" x2="22" y2="264" stroke="#FFFFFF" strokeWidth="3" />
              <line x1="398" y1="0" x2="398" y2="264" stroke="#FFFFFF" strokeWidth="3" />

              {activeMarking.id === 'double-yellow' && (
                <>
                  <line x1="205" y1="0" x2="205" y2="264" stroke="#FBBF24" strokeWidth="4.5" />
                  <line x1="215" y1="0" x2="215" y2="264" stroke="#FBBF24" strokeWidth="4.5" />
                  <text x="112" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↓ {isEs ? 'OPUESTO' : 'ONCOMING'}</text>
                  <text x="308" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↑ {isEs ? 'TU CARRIL' : 'YOUR LANE'}</text>
                </>
              )}

              {activeMarking.id === 'broken-your-side' && (
                <>
                  <line x1="205" y1="0" x2="205" y2="264" stroke="#FBBF24" strokeWidth="4.5" />
                  <line x1="216" y1="0" x2="216" y2="264" stroke="#FBBF24" strokeWidth="4.5" strokeDasharray="18 14" />
                  <text x="112" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↓ {isEs ? 'OPUESTO' : 'ONCOMING'}</text>
                  <text x="308" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↑ {isEs ? 'TU CARRIL' : 'YOUR LANE'}</text>
                </>
              )}

              {activeMarking.id === 'center-turn' && (
                <>
                  <rect x="166" y="0" width="88" height="264" fill="rgba(251, 191, 36, 0.08)" />
                  <line x1="166" y1="0" x2="166" y2="264" stroke="#FBBF24" strokeWidth="4" />
                  <line x1="174" y1="0" x2="174" y2="264" stroke="#FBBF24" strokeWidth="3" strokeDasharray="14 12" />
                  <line x1="246" y1="0" x2="246" y2="264" stroke="#FBBF24" strokeWidth="3" strokeDasharray="14 12" />
                  <line x1="254" y1="0" x2="254" y2="264" stroke="#FBBF24" strokeWidth="4" />
                  <text x="210" y="92" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800">↰</text>
                  <text x="210" y="182" textAnchor="middle" fill="#FDE68A" fontSize="22" fontWeight="800">↳</text>
                </>
              )}

              {activeMarking.id === 'white-dashed' && (
                <>
                  <line x1="210" y1="0" x2="210" y2="264" stroke="#FFFFFF" strokeWidth="4.5" strokeDasharray="18 14" />
                  <text x="112" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↑ {isEs ? 'MISMO SENTIDO' : 'SAME DIRECTION'}</text>
                  <text x="308" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">↑ {isEs ? 'TU CARRIL' : 'YOUR LANE'}</text>
                </>
              )}

              {/* Animated maneuver guide & car movement when answered */}
              {markChoice && activeMarking.id === 'double-yellow' && (
                <g>
                  <line x1="230" y1="138" x2="274" y2="182" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                  <line x1="274" y1="138" x2="230" y2="182" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
                </g>
              )}
              {markChoice && activeMarking.id === 'broken-your-side' && (
                <path d="M306 205 Q235 165 130 112" fill="none" stroke="#4ADE80" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
              )}
              {markChoice && activeMarking.id === 'center-turn' && (
                <path d="M306 205 Q256 175 210 132" fill="none" stroke="#4ADE80" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
              )}
              {markChoice && activeMarking.id === 'white-dashed' && (
                <path d="M306 205 Q215 165 130 112" fill="none" stroke="#4ADE80" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
              )}

              {/* Your Car smoothly glides on legal maneuver */}
              <g
                className="lab-car"
                transform={
                  markChoice && activeMarking.id === 'broken-your-side'
                    ? 'translate(106, 86) rotate(-12 23 41)'
                    : markChoice && activeMarking.id === 'center-turn'
                      ? 'translate(187, 108) rotate(-14 23 41)'
                      : markChoice && activeMarking.id === 'white-dashed'
                        ? 'translate(106, 86) rotate(-12 23 41)'
                        : 'translate(284, 152)'
                }
              >
                <rect x="0" y="0" width="46" height="82" rx="12" fill="#0F6D5E" stroke="#FFFFFF" strokeWidth="2" />
                <text x="23" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
                  {isEs ? 'TÚ ↑' : 'YOU ↑'}
                </text>
              </g>
            </svg>
          </div>
          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Selecciona el tipo de línea pintada:' : 'Select pavement line pattern:'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {MARKING_CASES.map((m, idx) => (
                  <button key={m.id} type="button" className={markIdx === idx ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setMarkIdx(idx); setMarkChoice(null); }}>
                    {m.label[viewLocale]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="field-label">{isEs ? '¿Qué regla legal aplica sobre esta marca?' : 'Which legal rule applies to this marking?'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {(['no-pass', 'may-pass', 'left-only', 'same-dir'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={markChoice === opt ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                    onClick={() => {
                      setMarkChoice(opt);
                      if (opt === activeMarking.correct) markMastered('markings');
                    }}
                  >
                    {opt === 'no-pass'
                      ? isEs ? 'Prohibido rebasar en ambos lados' : 'No passing either side'
                      : opt === 'may-pass'
                        ? isEs ? 'Puedes rebasar desde tu lado' : 'Pass allowed from your side'
                        : opt === 'left-only'
                          ? isEs ? 'Solo giros a la izquierda' : 'Left turns only'
                          : isEs ? 'Mismo sentido · cambio permitido' : 'Same direction · lane change OK'}
                  </button>
                ))}
              </div>
            </div>
            {markChoice && (
              <div className={`sample-feedback ${markChoice === activeMarking.correct ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>{markChoice === activeMarking.correct ? (isEs ? 'Exacto.' : 'Spot on.') : (isEs ? 'Revisa la regla:' : 'Check the rule:')}</strong>{' '}
                {activeMarking.explain[viewLocale]} <span className="mono">({activeMarking.source})</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 6. TRUCK NO-ZONES (FMCSA) ==================== */}
      {labTab === 'no-zones' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Puntos ciegos No-Zones de camión comercial' : 'Commercial truck No-Zones blind spot simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#3B4352" />
              {/* 4 lanes */}
              <line x1="108" y1="0" x2="108" y2="264" stroke="#94A3B8" strokeWidth="2" strokeDasharray="14 12" />
              <line x1="210" y1="0" x2="210" y2="264" stroke="#94A3B8" strokeWidth="2" strokeDasharray="14 12" />
              <line x1="312" y1="0" x2="312" y2="264" stroke="#94A3B8" strokeWidth="2" strokeDasharray="14 12" />

              {/* FMCSA 4 No-Zones shaded in warning coral */}
              {/* Front 20 ft */}
              <rect x="132" y="14" width="54" height="46" rx="6" fill="rgba(239, 68, 68, 0.34)" stroke="#F87171" strokeWidth="1.5" strokeDasharray="5 4" style={{ cursor: 'pointer' }} onClick={() => setTruckPos('front')} />
              {/* Rear 30 ft */}
              <rect x="132" y="200" width="54" height="54" rx="6" fill="rgba(239, 68, 68, 0.34)" stroke="#F87171" strokeWidth="1.5" strokeDasharray="5 4" style={{ cursor: 'pointer' }} onClick={() => setTruckPos('rear')} />
              {/* Left 1 lane (clean gap below VISIBLE safe box) */}
              <polygon points="124,96 42,108 42,194 124,194" fill="rgba(239, 68, 68, 0.30)" stroke="#F87171" strokeWidth="1.5" strokeDasharray="5 4" style={{ cursor: 'pointer' }} onClick={() => setTruckPos('left')} />
              {/* Right 2 FULL LANES (largest!) */}
              <polygon points="194,76 394,104 394,202 194,196" fill="rgba(239, 68, 68, 0.40)" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" style={{ cursor: 'pointer' }} onClick={() => setTruckPos('right')} />

              {/* Safe visible passing zone (generous box top-left, zero overlap!) */}
              <rect x="16" y="14" width="84" height="72" rx="9" fill="rgba(34, 197, 94, 0.24)" stroke="#4ADE80" strokeWidth="1.8" strokeDasharray="5 4" style={{ cursor: 'pointer' }} onClick={() => setTruckPos('safe')} />
              <text x="58" y="30" textAnchor="middle" fill="#BBF7D0" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif" pointerEvents="none">
                {isEs ? 'VISIBLE ✓' : 'SAFE ✓'}
              </text>

              {/* 18-Wheeler Tractor-Trailer facing UP */}
              <g>
                <rect x="136" y="66" width="46" height="32" rx="7" fill="#E2E8F0" stroke="#1E293B" strokeWidth="2" />
                <rect x="129" y="72" width="7" height="4" rx="1.5" fill="#94A3B8" />
                <rect x="182" y="72" width="7" height="4" rx="1.5" fill="#94A3B8" />
                <rect x="142" y="72" width="34" height="10" rx="3" fill="#64748B" />
                <rect x="134" y="102" width="50" height="92" rx="5" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2" />
                <text x="159" y="152" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">TRUCK</text>
              </g>

              {/* Zone Distance Labels */}
              <text x="159" y="42" textAnchor="middle" fill="#FECACA" fontSize="9" fontWeight="800" pointerEvents="none">20 ft</text>
              <text x="159" y="232" textAnchor="middle" fill="#FECACA" fontSize="9" fontWeight="800" pointerEvents="none">30 ft</text>
              <text x="302" y="152" textAnchor="middle" fill="#FECACA" fontSize="9.5" fontWeight="800" pointerEvents="none">
                {isEs ? '2 CARRILES' : '2 LANES'}
              </text>

              {/* Your Car positioned cleanly inside each zone */}
              <g
                transform={
                  truckPos === 'front'
                    ? 'translate(144, 17)'
                    : truckPos === 'rear'
                      ? 'translate(144, 206)'
                      : truckPos === 'left'
                        ? 'translate(64, 126)'
                        : truckPos === 'right'
                          ? 'translate(238, 122)'
                          : 'translate(43, 38)'
                }
              >
                <rect
                  x="0"
                  y="0"
                  width="30"
                  height="42"
                  rx="8"
                  fill={truckPos === 'safe' ? '#10B981' : '#F97316'}
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                />
                <text x="15" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif">
                  {isEs ? 'TÚ' : 'YOU'}
                </text>
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Mueve tu auto alrededor del camión (o haz clic en el mapa):' : 'Move your car around the truck (or click a zone):'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                {(['front', 'rear', 'left', 'right', 'safe'] as const).map((pos) => (
                  <button key={pos} type="button" className={truckPos === pos ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setTruckPos(pos)}>
                    {pos === 'front' ? (isEs ? 'Frente (20 ft)' : 'Front (20 ft)') : pos === 'rear' ? (isEs ? 'Atrás (30 ft)' : 'Rear (30 ft)') : pos === 'left' ? (isEs ? 'Izquierda' : 'Left side') : pos === 'right' ? (isEs ? 'Derecha (2 carr.)' : 'Right (2 lanes)') : (isEs ? 'Zona visible ✓' : 'Safe pass ✓')}
                  </button>
                ))}
              </div>
            </div>

            <div className={`mirror-hud ${NO_ZONE_SPOTS[truckPos].visible ? 'is-safe' : 'is-danger'}`}>
              <span className="mono" style={{ fontSize: '0.73rem', fontWeight: 800 }}>
                {NO_ZONE_SPOTS[truckPos].visible
                  ? isEs ? 'ESPEJO DEL CHOFER: VISIBLE ✓' : 'TRUCK MIRROR: VISIBLE ✓'
                  : isEs ? 'ESPEJO DEL CHOFER: INVISIBLE · NO-ZONE' : 'TRUCK MIRROR: INVISIBLE · NO-ZONE'}
              </span>
              <strong>{NO_ZONE_SPOTS[truckPos].title[viewLocale]}</strong>
              <p style={{ margin: '2px 0 0', fontSize: '0.85rem' }}>{NO_ZONE_SPOTS[truckPos].note[viewLocale]}</p>
            </div>

            <div>
              <span className="field-label">{isEs ? 'Reto rápido: ¿Qué lado del camión tiene el punto ciego más grande?' : 'Quick check: Which side of a semi-truck has the largest blind spot?'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className={noZoneQuiz === 'left' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setNoZoneQuiz('left')}>
                  {isEs ? 'Lado izquierdo' : 'Left side'}
                </button>
                <button type="button" className={noZoneQuiz === 'right' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setNoZoneQuiz('right'); markMastered('no-zones'); }}>
                  {isEs ? 'Lado derecho (2 carriles)' : 'Right side (2 lanes)'}
                </button>
                <button type="button" className={noZoneQuiz === 'front' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setNoZoneQuiz('front')}>
                  {isEs ? 'Solo frente' : 'Front only'}
                </button>
              </div>
              {noZoneQuiz && (
                <div className={`sample-feedback ${noZoneQuiz === 'right' ? 'is-correct' : 'is-wrong'}`} style={{ marginTop: '10px' }} role="status">
                  <strong>{noZoneQuiz === 'right' ? (isEs ? '¡Correcto!' : 'Correct!') : (isEs ? 'Es el lado derecho.' : 'It is the right side.')}</strong>{' '}
                  {isEs ? 'El punto ciego derecho abarca 2 carriles completos y es la zona más peligrosa para rebasar.' : 'The passenger-side No-Zone spans two full lanes; always pass commercial trucks on the left.'}{' '}
                  <span className="mono">(FMCSA · dot.gov)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 7. STOPPING DISTANCE PHYSICS ==================== */}
      {labTab === 'stopping' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de física de frenado y distancia total' : 'Stopping distance physics simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#1E293B" />
              <text x="20" y="28" fill="#E2E8F0" fontSize="11.5" fontWeight="800" fontFamily="Inter, sans-serif">
                {speedMph} mph · {surface === 'dry' ? (isEs ? 'Asfalto seco' : 'Dry asphalt') : surface === 'wet' ? (isEs ? 'Lluvia / Mojado (×2 frenado)' : 'Wet road (×2 braking)') : (isEs ? 'Nieve / Hielo (×4 frenado)' : 'Snow / Ice (×4 braking)')}
              </text>

              {/* Reaction + Braking stacked visual bar */}
              <g transform="translate(24, 52)">
                <rect x="0" y="0" width="372" height="44" rx="10" fill="#334155" />
                {/* Reaction bar (amber) */}
                <rect x="0" y="0" width={reactBarPx} height="44" rx="8" fill="#F59E0B" />
                {/* Braking bar (coral-red) */}
                <rect x={reactBarPx} y="0" width={brakeBarPx} height="44" rx="4" fill="#EF4444" />
                {/* Car icon at stop mark */}
                <rect x={Math.min(344, reactBarPx + brakeBarPx)} y="10" width="24" height="24" rx="6" fill="#FFFFFF" />
              </g>

              {/* Legend counts */}
              <text x="24" y="118" fill="#FDE68A" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
                ● {isEs ? 'Reacción (1.5 s):' : 'Reaction (1.5 s):'} {reactFt} ft
              </text>
              <text x="195" y="118" fill="#FCA5A5" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
                ● {isEs ? 'Frenado:' : 'Braking:'} {brakeFt} ft
              </text>

              {/* Total readout with exact football-field ratio */}
              <rect x="24" y="132" width="372" height="36" rx="10" fill="rgba(255,255,255,0.08)" />
              <text x="210" y="155" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="Inter, sans-serif">
                {isEs ? 'PARADA TOTAL:' : 'TOTAL STOP:'} {totalStopFt} ft ({Math.round(totalStopFt * 0.3048)} m · ≈ {fieldRatio} {isEs ? 'campos' : 'fields'})
              </text>

              {/* Football field comparison ruler (exact 1:1 scale with stopping bar above) */}
              <g transform="translate(24, 188)">
                <text x="0" y="-6" fill="#94A3B8" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">
                  {isEs ? `Escala 1:1 · 1 campo de fútbol = 300 ft (escala máx. ${scaleMaxFt} ft)` : `1:1 Scale · 1 football field = 300 ft (scale max ${scaleMaxFt} ft)`}
                </text>
                <rect x="0" y="2" width={footballFieldPx} height="34" rx="6" fill="#15803D" stroke="#4ADE80" strokeWidth="1.5" />
                {[0.2, 0.4, 0.6, 0.8].map((f) => (
                  <line key={f} x1={footballFieldPx * f} y1="2" x2={footballFieldPx * f} y2="36" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
                ))}
                <text x={footballFieldPx / 2} y="23" textAnchor="middle" fill="#ECFDF5" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
                  300 ft
                </text>
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <div>
              <label htmlFor="lab-speed-slider" className="field-label">
                {isEs ? `Velocidad: ${speedMph} mph` : `Speed: ${speedMph} mph`}
              </label>
              <input
                id="lab-speed-slider"
                type="range"
                min={20}
                max={70}
                step={10}
                value={speedMph}
                onChange={(e) => setSpeedMph(Number(e.target.value))}
                className="lab-range"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                <span>20 mph</span><span>40 mph</span><span>60 mph</span><span>70 mph</span>
              </div>
            </div>

            <div>
              <span className="field-label">{isEs ? 'Condición del pavimento:' : 'Road surface:'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className={surface === 'dry' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setSurface('dry')}>
                  {isEs ? 'Asfalto seco' : 'Dry'}
                </button>
                <button type="button" className={surface === 'wet' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setSurface('wet')}>
                  {isEs ? 'Lluvia (×2)' : 'Wet (×2)'}
                </button>
                <button type="button" className={surface === 'ice' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setSurface('ice')}>
                  {isEs ? 'Nieve / Hielo (×4+)' : 'Snow / Ice (×4+)'}
                </button>
              </div>
            </div>

            <div>
              <span className="field-label">
                {isEs ? 'Pregunta clásica de examen: Si duplicas la velocidad (20 → 40 mph), ¿cuánto aumenta la distancia de frenado?' : 'Classic exam check: If you double speed (20 → 40 mph), braking distance increases by:'}
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className={stopQuiz === '2x' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setStopQuiz('2x')}>
                  {isEs ? '2 veces (el doble)' : '2× (doubles)'}
                </button>
                <button type="button" className={stopQuiz === '4x' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setStopQuiz('4x'); markMastered('stopping'); }}>
                  {isEs ? '4 veces (se cuadruplica)' : '4× (quadruples)'}
                </button>
                <button type="button" className={stopQuiz === 'same' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'} onClick={() => setStopQuiz('same')}>
                  {isEs ? 'No cambia' : 'Stays the same'}
                </button>
              </div>
              {stopQuiz && (
                <div className={`sample-feedback ${stopQuiz === '4x' ? 'is-correct' : 'is-wrong'}`} style={{ marginTop: '10px' }} role="status">
                  <strong>{stopQuiz === '4x' ? (isEs ? '¡Exacto!' : 'Exactly right!') : (isEs ? 'Se cuadruplica (4×).' : 'It quadruples (4×).')}</strong>{' '}
                  {isEs ? 'A 20 mph frenas en ~19 pies; a 40 mph necesitas ~76 pies (4 veces más). Por eso la regla mínima en seco es 3 segundos.' : 'At 20 mph braking is ~19 ft; at 40 mph it jumps to ~76 ft (4×). That is why dry following distance is at least 3 seconds.'}{' '}
                  <span className="mono">(GA DDS · CA DMV · PA Ch. 3)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 8. HYDRANT DISTANCE & CURB COLORS ==================== */}
      {labTab === 'parking' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de distancia a hidrante y colores de banqueta' : 'Fire hydrant distance and curb colors simulator'}>
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#3B4352" />
              {/* Sidewalk top (warm stone so white painted curb stands out sharply) */}
              <rect x="0" y="0" width="420" height="70" fill="#CBD5E1" />
              <line x1="0" y1="70" x2="420" y2="70" stroke="#475569" strokeWidth="2.2" />
              {/* Painted curb strip with high-contrast border */}
              <rect
                x="0"
                y="72"
                width="420"
                height="16"
                fill={activeCurb.id === 'white' ? '#FFFFFF' : activeCurb.hex}
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* Legal forbidden hydrant zone highlight */}
              <rect
                x="56"
                y="86"
                width={hydrantRule * 10}
                height="94"
                fill="rgba(239, 68, 68, 0.22)"
                stroke="#F87171"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
              {/* Red Fire Hydrant at x=56 */}
              <g transform="translate(42, 26)">
                <rect x="6" y="14" width="16" height="26" rx="4" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="14" cy="14" r="8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="2" y="22" width="24" height="6" rx="2" fill="#B91C1C" />
              </g>
              <text x="56" y="18" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">
                {isEs ? 'HIDRANTE' : 'HYDRANT'}
              </text>

              {/* Legal threshold line */}
              <line x1={56 + hydrantRule * 10} y1="86" x2={56 + hydrantRule * 10} y2="210" stroke="#4ADE80" strokeWidth="2.5" strokeDasharray="5 4" />
              <text x={56 + hydrantRule * 10} y="226" textAnchor="middle" fill="#86EFAC" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
                {isEs ? `Mínimo ${hydrantRule} pies` : `Min ${hydrantRule} ft`}
              </text>

              {/* Your Car sliding horizontally based on carFeet */}
              <g className="lab-car" transform={`translate(${56 + carFeet * 10}, 104)`}>
                <rect
                  x="0"
                  y="0"
                  width="92"
                  height="46"
                  rx="12"
                  fill={hydrantLegal ? '#0F6D5E' : '#DC2626'}
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                />
                <text x="46" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">
                  {carFeet} ft · {hydrantLegal ? 'OK ✓' : '✕'}
                </text>
              </g>

              {/* Distance measurement bar */}
              <line x1="56" y1="166" x2={56 + carFeet * 10} y2="166" stroke={hydrantLegal ? '#4ADE80' : '#FCA5A5'} strokeWidth="3" />
            </svg>
          </div>

          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Regla estatal del hidrante:' : 'State fire-hydrant law:'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <button type="button" className={hydrantRule === 15 ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setHydrantRule(15); setParkChecked(false); }}>
                  {isEs ? '15 pies (17 estados: CA, TX, FL, NY, VA, WA…)' : '15 ft (17 states: CA, TX, FL, NY, VA, WA…)'}
                </button>
                <button type="button" className={hydrantRule === 10 ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'} onClick={() => { setHydrantRule(10); setParkChecked(false); }}>
                  {isEs ? '10 pies (OH, NJ, MA)' : '10 ft (OH, NJ, MA)'}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="lab-hydrant-slider" className="field-label">
                {isEs ? `Estaciona tu auto a una distancia legal (actual: ${carFeet} pies):` : `Park at a legal distance (current: ${carFeet} ft):`}
              </label>
              <input
                id="lab-hydrant-slider"
                type="range"
                min={4}
                max={24}
                step={1}
                value={carFeet}
                onChange={(e) => { setCarFeet(Number(e.target.value)); setParkChecked(false); }}
                className="lab-range"
              />
              <div style={{ marginTop: '8px' }}>
                <button
                  type="button"
                  className="btn btn-coral btn-sm"
                  onClick={() => {
                    setParkChecked(true);
                    if (hydrantLegal) markMastered('parking');
                  }}
                >
                  {isEs ? 'Verificar estacionamiento' : 'Check parking spot'}
                </button>
              </div>
              {parkChecked && (
                <div className={`sample-feedback ${hydrantLegal ? 'is-correct' : 'is-wrong'}`} style={{ marginTop: '8px' }} role="status">
                  <strong>
                    {hydrantLegal
                      ? isEs ? `Legal (${carFeet} pies ≥ ${hydrantRule} pies).` : `Legal (${carFeet} ft ≥ ${hydrantRule} ft).`
                      : isEs ? `Multa: estás a ${carFeet} pies y el mínimo es ${hydrantRule} pies.` : `Ticket: ${carFeet} ft is too close; minimum is ${hydrantRule} ft.`}
                  </strong>
                </div>
              )}
            </div>

            {/* Interactive Curb Color Decoder */}
            <div>
              <span className="field-label">{isEs ? 'Colores de banqueta (haz clic para consultar):' : 'Curb colors (click to check):'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                {CURB_COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`curb-chip ${curbColorId === c.id ? 'is-active' : ''}`}
                    onClick={() => setCurbColorId(c.id)}
                  >
                    <span
                      className="sign-swatch"
                      style={{
                        background: c.id === 'white' ? '#FFFFFF' : c.hex,
                        border: c.id === 'white' ? '1.5px solid #475569' : '1px solid rgba(15,23,42,0.2)',
                        width: '10px',
                        height: '10px',
                        borderRadius: '999px',
                      }}
                    />
                    <span>{c.name[viewLocale]}</span>
                  </button>
                ))}
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-2)' }}>
                <strong>{activeCurb.name[viewLocale]}:</strong> {activeCurb.rule[viewLocale]}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Guided Bottom Progression Bar */}
      <div className="lab-footer-bar">
        <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
          {isEs
            ? `Simulador ${activeIdx + 1} de ${LAB_MODULES.length} · Tu avance se guarda localmente en este navegador.`
            : `Simulator ${activeIdx + 1} of ${LAB_MODULES.length} · Progress is saved locally in your browser.`}
        </span>
        <button type="button" className="btn btn-coral btn-sm sim-pill-cta" onClick={() => setLabTab(nextModule.id)}>
          {isEs ? `Siguiente: ${nextModule.label.es} →` : `Next: ${nextModule.label.en} →`}
        </button>
      </div>
    </div>
  );
}
