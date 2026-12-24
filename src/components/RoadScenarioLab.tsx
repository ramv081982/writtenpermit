import React, { useState } from 'react';
import type { Locale } from '../types/permit';

interface RoadScenarioLabProps {
  readonly locale: Locale;
}

type LabTab = 'hill' | 'bus' | 'intersection';

const BUS_CASES = [
  {
    id: 'ny-divided',
    state: { en: 'New York (Divided Highway)', es: 'Nueva York (Autopista dividida)' },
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
    state: { en: 'Georgia (Painted Center Turn Lane)', es: 'Georgia (Carril central pintado)' },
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
    state: { en: 'New Jersey (Raised Median / Safety Island)', es: 'Nueva Jersey (Mediana elevada / Isla)' },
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
    state: { en: 'Florida (≥5 ft Unpaved / Raised Median)', es: 'Florida (Mediana elevada o ≥5 pies sin pavimentar)' },
    roadType: 'divided' as const,
    correctAction: 'go' as const,
    explain: {
      en: 'In Florida, oncoming vehicles do NOT have to stop when separated by a raised barrier or unpaved space at least 5 feet wide.',
      es: 'En Florida el sentido contrario NO está obligado a parar cuando hay barrera física o franja sin pavimentar de al menos 5 pies.',
    },
    source: 'FLHSMV Sec. 7 · flhsmv.gov',
  },
];

export default function RoadScenarioLab({ locale }: RoadScenarioLabProps) {
  const isEs = locale === 'es';
  const [labTab, setLabTab] = useState<LabTab>('hill');

  // 1. Hill Parking Interactive State
  const [slope, setSlope] = useState<'uphill' | 'downhill'>('uphill');
  const [hasCurb, setHasCurb] = useState<boolean>(true);
  const [wheelDir, setWheelDir] = useState<'left' | 'straight' | 'right'>('straight');
  const [testedHill, setTestedHill] = useState<boolean>(false);

  const expectedWheel: 'left' | 'right' = slope === 'uphill' && hasCurb ? 'left' : 'right';
  const hillCorrect = wheelDir === expectedWheel;
  const wheelAngle = wheelDir === 'left' ? -28 : wheelDir === 'right' ? 28 : 0;

  // 2. School Bus Interactive State
  const [busIdx, setBusIdx] = useState<number>(0);
  const [busChoice, setBusChoice] = useState<'stop' | 'slow10' | 'go' | null>(null);
  const activeBus = BUS_CASES[busIdx];

  // 3. 4-Way Stop Interactive State
  const [intPicked, setIntPicked] = useState<'blue' | 'amber' | null>(null);

  return (
    <div className="lab-shell">
      <div className="lab-header">
        <div>
          <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
            {isEs ? 'Laboratorio vial interactivo' : 'Interactive road lab'}
          </span>
          <h2 style={{ marginBottom: '4px' }}>
            {isEs ? 'Simula maniobras reales antes de presentar el examen' : 'Practice real road maneuvers visually'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.94rem' }}>
            {isEs
              ? 'Escenarios interactivos construidos directamente con las reglas oficiales de los manuales .gov.'
              : 'Hands-on visual scenarios built directly from verified state .gov driving manuals.'}
          </p>
        </div>

        <div className="lab-tab-pills" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'hill'}
            className={`lab-pill ${labTab === 'hill' ? 'is-active' : ''}`}
            onClick={() => setLabTab('hill')}
          >
            {isEs ? '1. Llantas en pendiente' : '1. Hill parking'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'bus'}
            className={`lab-pill ${labTab === 'bus' ? 'is-active' : ''}`}
            onClick={() => setLabTab('bus')}
          >
            {isEs ? '2. Autobús escolar' : '2. School bus'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={labTab === 'intersection'}
            className={`lab-pill ${labTab === 'intersection' ? 'is-active' : ''}`}
            onClick={() => setLabTab('intersection')}
          >
            {isEs ? '3. Cruce 4 altos' : '3. 4-way stop'}
          </button>
        </div>
      </div>

      {/* SCENARIO 1: HILL PARKING */}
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

              {/* Road asphalt */}
              <rect x="0" y="0" width="420" height="264" rx="14" fill="url(#roadAsphaltHill)" />
              {/* Subtle asphalt lane sheen */}
              <rect x="108" y="0" width="194" height="264" fill="rgba(255,255,255,0.03)" />
              {/* Center dashed yellow road line */}
              <line x1="98" y1="0" x2="98" y2="264" stroke="#FBBF24" strokeWidth="4.5" strokeDasharray="18 14" />

              {/* Slope direction markers */}
              <g opacity="0.82" fill="#E2E8F0">
                <rect x="14" y="18" width="70" height="24" rx="7" fill="rgba(15,23,42,0.55)" />
                <text x="49" y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
                  {slope === 'uphill' ? (isEs ? 'SUBIDA ↑' : 'UPHILL ↑') : (isEs ? 'BAJADA ↓' : 'DOWNHILL ↓')}
                </text>
                <text x="49" y="242" textAnchor="middle" fontSize="9.5" fill="#94A3B8" fontWeight="600" fontFamily="Inter, sans-serif">
                  {isEs ? 'TRÁFICO' : 'TRAFFIC'}
                </text>
              </g>

              {/* Right edge: Sidewalk with Curb vs Grassy Shoulder */}
              {hasCurb ? (
                <>
                  <rect x="304" y="0" width="14" height="264" fill="#CBD5E1" />
                  <line x1="304" y1="0" x2="304" y2="264" stroke="#64748B" strokeWidth="2" />
                  <rect x="318" y="0" width="54" height="264" fill="#E9EEF2" />
                  <line x1="318" y1="66" x2="372" y2="66" stroke="#CBD5E1" strokeWidth="1.2" />
                  <line x1="318" y1="132" x2="372" y2="132" stroke="#CBD5E1" strokeWidth="1.2" />
                  <line x1="318" y1="198" x2="372" y2="198" stroke="#CBD5E1" strokeWidth="1.2" />
                  <rect x="372" y="0" width="48" height="264" fill="#A7D7B8" />
                  {/* Stylized top-down trees */}
                  <circle cx="396" cy="48" r="18" fill="#34966A" opacity="0.9" />
                  <circle cx="391" cy="44" r="10" fill="#52B788" />
                  <circle cx="396" cy="212" r="20" fill="#2D865E" opacity="0.92" />
                  <circle cx="391" cy="207" r="11" fill="#52B788" />
                  <text x="345" y="128" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif" transform="rotate(-90 345 128)">
                    {isEs ? 'BANQUETA' : 'CURB'}
                  </text>
                </>
              ) : (
                <>
                  <line x1="304" y1="0" x2="304" y2="264" stroke="#FFFFFF" strokeWidth="3.5" />
                  <rect x="306" y="0" width="32" height="264" fill="#8B8E7A" opacity="0.55" />
                  <rect x="338" y="0" width="82" height="264" fill="#9FD3AE" />
                  <circle cx="384" cy="54" r="20" fill="#2D865E" />
                  <circle cx="379" cy="49" r="11" fill="#52B788" />
                  <circle cx="384" cy="210" r="19" fill="#34966A" />
                  <circle cx="379" cy="205" r="10" fill="#52B788" />
                  <text x="322" y="132" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif" transform="rotate(-90 322 132)">
                    {isEs ? 'ACOTAMIENTO' : 'SHOULDER'}
                  </text>
                </>
              )}

              {/* Trajectory arc when tested */}
              {testedHill && (
                <path
                  d={
                    hillCorrect
                      ? slope === 'uphill'
                        ? hasCurb
                          ? 'M232 168 Q272 198 302 210'
                          : 'M232 168 Q275 200 336 226'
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

              {/* Car top-down facing UP with soft studio shadow */}
              <g
                className="lab-car"
                filter="url(#vehShadowHill)"
                transform={
                  testedHill
                    ? hillCorrect
                      ? slope === 'uphill'
                        ? 'translate(8, 12) rotate(-5 232 132)'
                        : 'translate(8, -12) rotate(5 232 132)'
                      : slope === 'uphill'
                        ? 'translate(-32, 22) rotate(16 232 132)'
                        : 'translate(-32, -22) rotate(-16 232 132)'
                    : 'translate(0, 0)'
                }
              >
                {/* Headlight soft glow */}
                <path d="M202 64 L190 26 L224 26 L218 64 Z" fill="rgba(254, 240, 138, 0.14)" />
                <path d="M244 64 L238 26 L272 26 L260 64 Z" fill="rgba(254, 240, 138, 0.14)" />

                {/* Front Left Wheel */}
                <g transform={`translate(193, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.6" />
                </g>
                {/* Front Right Wheel */}
                <g transform={`translate(271, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.6" />
                </g>
                {/* Rear Wheels */}
                <rect x="186" y="162" width="14" height="30" rx="4.5" fill="#0F172A" />
                <rect x="264" y="162" width="14" height="30" rx="4.5" fill="#0F172A" />

                {/* Car Body */}
                <rect x="196" y="64" width="72" height="138" rx="20" fill="url(#carBodyEmerald)" stroke="#FFFFFF" strokeWidth="2" />
                {/* Roof highlight */}
                <rect x="206" y="114" width="52" height="42" rx="10" fill="rgba(255,255,255,0.16)" />
                {/* Windshield & Rear Glass */}
                <path d="M205 95 Q232 84 259 95 L254 117 L210 117 Z" fill="#CCFBF1" opacity="0.92" />
                <rect x="210" y="159" width="44" height="18" rx="5" fill="#CCFBF1" opacity="0.88" />
                {/* Side Mirrors */}
                <rect x="188" y="102" width="8" height="5" rx="2.5" fill="#0F6D5E" />
                <rect x="268" y="102" width="8" height="5" rx="2.5" fill="#0F6D5E" />
                {/* Headlights & Taillights */}
                <rect x="204" y="66" width="14" height="5" rx="2.5" fill="#FEF08A" />
                <rect x="246" y="66" width="14" height="5" rx="2.5" fill="#FEF08A" />
                <rect x="206" y="196" width="13" height="4" rx="2" fill="#FB7185" />
                <rect x="245" y="196" width="13" height="4" rx="2" fill="#FB7185" />
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Paso 1: Escenario de la calle' : 'Step 1: Street condition'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <button
                  type="button"
                  className={slope === 'uphill' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSlope('uphill'); setTestedHill(false); }}
                >
                  {isEs ? 'Cuesta arriba ↑' : 'Facing Uphill ↑'}
                </button>
                <button
                  type="button"
                  className={slope === 'downhill' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSlope('downhill'); setTestedHill(false); }}
                >
                  {isEs ? 'Cuesta abajo ↓' : 'Facing Downhill ↓'}
                </button>
                <button
                  type="button"
                  className={hasCurb ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setHasCurb(true); setTestedHill(false); }}
                >
                  {isEs ? 'Con banqueta' : 'With curb'}
                </button>
                <button
                  type="button"
                  className={!hasCurb ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setHasCurb(false); setTestedHill(false); }}
                >
                  {isEs ? 'Sin banqueta' : 'No curb'}
                </button>
              </div>
            </div>

            <div>
              <span className="field-label">{isEs ? 'Paso 2: Gira las llantas delanteras' : 'Step 2: Turn your front wheels'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                <button
                  type="button"
                  className={wheelDir === 'left' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setWheelDir('left'); setTestedHill(false); }}
                >
                  ↖ {isEs ? 'Izquierda (hacia calle)' : 'Left (away from curb)'}
                </button>
                <button
                  type="button"
                  className={wheelDir === 'straight' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setWheelDir('straight'); setTestedHill(false); }}
                >
                  ↑ {isEs ? 'Rectas' : 'Straight'}
                </button>
                <button
                  type="button"
                  className={wheelDir === 'right' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setWheelDir('right'); setTestedHill(false); }}
                >
                  ↗ {isEs ? 'Derecha (hacia orilla)' : 'Right (toward edge)'}
                </button>
              </div>

              <button type="button" className="btn btn-coral" onClick={() => setTestedHill(true)}>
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
                    ? 'Cuesta arriba CON banqueta: gira a la IZQUIERDA (lejos de la banqueta) para que la parte trasera de la llanta se trabe contra el cordón.'
                    : 'Uphill WITH curb: turn LEFT (away from the curb) so the tire catches the curb if it rolls back.'
                  : isEs
                    ? 'Cuesta abajo (con o sin banqueta) o cuesta arriba SIN banqueta: gira siempre a la DERECHA hacia la orilla para que no invada los carriles.'
                    : 'Downhill (any curb) or uphill WITHOUT a curb: always turn RIGHT toward the curb or shoulder so it rolls off the roadway.'}{' '}
                <span className="mono">(CA Sec. 6 · FL Sec. 7 · PA Ch. 3 · NJ Ch. 3)</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SCENARIO 2: SCHOOL BUS & MEDIAN */}
      {labTab === 'bus' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de autobús escolar y mediana' : 'School bus median simulator'}>
              <defs>
                <filter id="vehShadowBus" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="3" dy="6" stdDeviation="4.5" floodColor="#0F172A" floodOpacity="0.4" />
                </filter>
              </defs>
              {/* Soft grassy borders top and bottom */}
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#9FD3AE" />
              <rect x="0" y="18" width="420" height="228" fill="#3B4352" />
              {/* Crisp white shoulder edges */}
              <line x1="0" y1="22" x2="420" y2="22" stroke="#F8FAFC" strokeWidth="2.5" />
              <line x1="0" y1="242" x2="420" y2="242" stroke="#F8FAFC" strokeWidth="2.5" />

              {/* Lane dividers */}
              <line x1="0" y1="74" x2="420" y2="74" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="16 14" />
              <line x1="0" y1="194" x2="420" y2="194" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="16 14" />

              {/* Divider type: Raised/Unpaved Median vs Painted Center Turn Lane */}
              {activeBus.roadType === 'divided' ? (
                <g>
                  <rect x="0" y="114" width="420" height="36" fill="#6BB683" stroke="#E2E8F0" strokeWidth="2.5" />
                  <circle cx="44" cy="132" r="10" fill="#2D865E" opacity="0.65" />
                  <circle cx="376" cy="132" r="10" fill="#2D865E" opacity="0.65" />
                  <rect x="100" y="121" width="220" height="22" rx="6" fill="rgba(15, 58, 45, 0.72)" />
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

              {/* School Bus stopped top lane facing left */}
              <g transform="translate(212, 26)" filter="url(#vehShadowBus)">
                <rect x="0" y="0" width="142" height="44" rx="9" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
                <rect x="14" y="5" width="110" height="34" rx="5" fill="#FBBF24" />
                <text x="71" y="26" textAnchor="middle" fill="#141413" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
                  SCHOOL BUS
                </text>
                {/* Flashing red lights */}
                <circle cx="8" cy="7" r="5.5" fill="#EF4444" className="bus-flash" />
                <circle cx="8" cy="37" r="5.5" fill="#EF4444" className="bus-flash" />
                {/* Extended Stop Arm */}
                <rect x="18" y="44" width="22" height="15" rx="3" fill="#DC2626" stroke="#FFF" strokeWidth="1.5" />
                <text x="29" y="54.5" textAnchor="middle" fill="#FFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">STOP</text>
              </g>

              {/* YOUR CAR oncoming in lower lane moving right */}
              <g transform="translate(74, 158)" filter="url(#vehShadowBus)">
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
              <span className="field-label">{isEs ? 'Elige un estado para ver cómo cambia la ley:' : 'Switch state to see how the law changes:'}</span>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                {BUS_CASES.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    className={busIdx === idx ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'}
                    onClick={() => { setBusIdx(idx); setBusChoice(null); }}
                  >
                    {c.state[locale]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">
                {isEs ? 'Vas en el auto verde en sentido contrario. ¿Qué haces?' : 'You are driving the emerald oncoming car. What do you do?'}
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={busChoice === 'stop' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => setBusChoice('stop')}
                >
                  {isEs ? 'Alto total' : 'Full stop'}
                </button>
                <button
                  type="button"
                  className={busChoice === 'slow10' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => setBusChoice('slow10')}
                >
                  {isEs ? 'Bajar a 10 mph' : 'Slow to 10 mph'}
                </button>
                <button
                  type="button"
                  className={busChoice === 'go' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => setBusChoice('go')}
                >
                  {isEs ? 'Seguir con precaución' : 'Proceed carefully'}
                </button>
              </div>
            </div>

            {busChoice && (
              <div className={`sample-feedback ${busChoice === activeBus.correctAction ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>
                  {busChoice === activeBus.correctAction
                    ? isEs ? 'Exacto.' : 'Exactly right.'
                    : isEs ? 'Cuidado: en este estado la regla es distinta.' : 'Careful: this state has a different rule.'}
                </strong>{' '}
                {activeBus.explain[locale]} <span className="mono">({activeBus.source})</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SCENARIO 3: 4-WAY STOP INTERSECTION */}
      {labTab === 'intersection' && (
        <div className="lab-grid">
          <div className="lab-canvas">
            <svg viewBox="0 0 420 264" className="lab-svg" role="img" aria-label={isEs ? 'Intersección de cuatro altos' : '4-way stop intersection'}>
              <defs>
                <filter id="vehShadowInt" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.38" />
                </filter>
              </defs>
              {/* Lush sunlit suburban blocks + sidewalks */}
              <rect x="0" y="0" width="420" height="264" rx="14" fill="#B6DEC2" />
              <rect x="147" y="0" width="126" height="264" fill="#E2E8F0" />
              <rect x="0" y="67" width="420" height="130" fill="#E2E8F0" />
              {/* Asphalt intersection */}
              <rect x="155" y="0" width="110" height="264" fill="#3B4352" />
              <rect x="0" y="75" width="420" height="114" fill="#3B4352" />

              {/* Decorative corner trees */}
              <circle cx="48" cy="34" r="19" fill="#2D865E" />
              <circle cx="43" cy="29" r="10" fill="#52B788" />
              <circle cx="372" cy="36" r="17" fill="#34966A" />
              <circle cx="368" cy="32" r="9" fill="#52B788" />
              <circle cx="54" cy="230" r="18" fill="#34966A" />
              <circle cx="368" cy="228" r="20" fill="#2D865E" />

              {/* Crosswalk zebra bars */}
              <g fill="rgba(255,255,255,0.72)">
                <rect x="162" y="186" width="8" height="12" rx="1" />
                <rect x="176" y="186" width="8" height="12" rx="1" />
                <rect x="190" y="186" width="8" height="12" rx="1" />
                <rect x="220" y="186" width="8" height="12" rx="1" />
                <rect x="234" y="186" width="8" height="12" rx="1" />
                <rect x="248" y="186" width="8" height="12" rx="1" />
              </g>

              {/* Center lines */}
              <line x1="210" y1="0" x2="210" y2="75" stroke="#FBBF24" strokeWidth="3" />
              <line x1="210" y1="189" x2="210" y2="264" stroke="#FBBF24" strokeWidth="3" />
              <line x1="0" y1="132" x2="155" y2="132" stroke="#FBBF24" strokeWidth="3" />
              <line x1="265" y1="132" x2="420" y2="132" stroke="#FBBF24" strokeWidth="3" />
              {/* Stop bars */}
              <line x1="214" y1="182" x2="262" y2="182" stroke="#FFF" strokeWidth="4" />
              <line x1="264" y1="78" x2="264" y2="128" stroke="#FFF" strokeWidth="4" />

              {/* Animated path for right-of-way car */}
              {intPicked && (
                <path d="M295 103 L116 103" stroke="#22C55E" strokeWidth="4.5" strokeDasharray="8 6" strokeLinecap="round" />
              )}

              {/* Clickable Car A (Emerald — bottom, approaching from South) */}
              <g style={{ cursor: 'pointer' }} filter="url(#vehShadowInt)" onClick={() => setIntPicked('blue')}>
                <rect x="222" y="200" width="34" height="54" rx="9" fill="#0F6D5E" stroke={intPicked === 'blue' ? '#F43F5E' : '#FFF'} strokeWidth="2.5" />
                <rect x="227" y="209" width="24" height="11" rx="3" fill="#CCFBF1" opacity="0.9" />
                <text x="239" y="236" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">A</text>
              </g>

              {/* Clickable Car B (Coral-Amber — right, approaching from East -> ON CAR A's RIGHT!) */}
              <g style={{ cursor: 'pointer' }} filter="url(#vehShadowInt)" onClick={() => setIntPicked('amber')}>
                <rect x="280" y="86" width="56" height="34" rx="9" fill="#F97316" stroke={intPicked === 'amber' ? '#22C55E' : '#FFF'} strokeWidth="2.5" />
                <rect x="290" y="91" width="11" height="24" rx="3" fill="#FFEDD5" opacity="0.92" />
                <text x="315" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">B</text>
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <h3 style={{ marginBottom: '8px' }}>
              {isEs ? 'Los autos A y B llegan al mismo segundo a un ALTO de 4 vías' : 'Cars A and B arrive at the exact same instant at a 4-way stop'}
            </h3>
            <p style={{ fontSize: '0.92rem', marginBottom: '14px' }}>
              {isEs
                ? 'Haz clic directamente sobre el auto en el diagrama (o elige abajo) que tiene la preferencia para avanzar primero:'
                : 'Click directly on the car in the intersection diagram (or select below) that has the right-of-way first:'}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={intPicked === 'blue' ? 'btn btn-emerald btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => setIntPicked('blue')}
              >
                {isEs ? 'Auto A (verde, a la izquierda)' : 'Car A (emerald, on the left)'}
              </button>
              <button
                type="button"
                className={intPicked === 'amber' ? 'btn btn-coral btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => setIntPicked('amber')}
              >
                {isEs ? 'Auto B (naranja, a la derecha)' : 'Car B (coral, on the right)'}
              </button>
            </div>

            {intPicked && (
              <div className={`sample-feedback ${intPicked === 'amber' ? 'is-correct' : 'is-wrong'}`} role="status">
                <strong>
                  {intPicked === 'amber'
                    ? isEs ? 'Correcto: pasa primero el Auto B.' : 'Correct: Car B goes first.'
                    : isEs ? 'Incorrecto: el Auto A debe ceder.' : 'Incorrect: Car A must yield.'}
                </strong>{' '}
                {isEs
                  ? 'Cuando dos vehículos llegan simultáneamente a un cruce de cuatro altos o sin señales, el conductor de la izquierda (A) siempre cede el paso al vehículo situado a su derecha (B).'
                  : 'When two vehicles reach a 4-way stop or uncontrolled intersection simultaneously, the driver on the left (A) always yields to the vehicle on the right (B).'}{' '}
                <span className="mono">(CA Sec. 7 · NY Ch. 5 · PA Ch. 3 · GA Sec. 5 · NJ Ch. 4)</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
