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
          <span className="badge badge-forest" style={{ marginBottom: '6px' }}>
            {isEs ? 'Laboratorio vial interactivo' : 'Interactive road lab'}
          </span>
          <h2 style={{ marginBottom: '4px' }}>
            {isEs ? 'Simula la maniobra real antes de responder en el examen' : 'Practice real road maneuvers visually'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.94rem' }}>
            {isEs
              ? 'Escenarios interactivos creados directamente con las reglas oficiales de los manuales .gov.'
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
            <svg viewBox="0 0 420 260" className="lab-svg" role="img" aria-label={isEs ? 'Simulador visual de llantas en pendiente' : 'Visual hill parking simulator'}>
              {/* Road asphalt */}
              <rect x="0" y="0" width="420" height="260" rx="12" fill="#2A2F3A" />
              {/* Center dashed yellow road line */}
              <line x1="95" y1="0" x2="95" y2="260" stroke="#F59E0B" strokeWidth="4" strokeDasharray="16 14" />
              {/* Slope direction arrows on left lane */}
              <g opacity="0.55" fill="#94A3B8">
                <text x="48" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
                  {slope === 'uphill' ? (isEs ? 'SUBIDA ↑' : 'UPHILL ↑') : (isEs ? 'BAJADA ↓' : 'DOWNHILL ↓')}
                </text>
                <text x="48" y="236" textAnchor="middle" fontSize="10" fontFamily="Inter, sans-serif">
                  {isEs ? 'TRÁFICO' : 'TRAFFIC'}
                </text>
              </g>

              {/* Right edge: Curb vs Unpaved Shoulder */}
              {hasCurb ? (
                <>
                  <rect x="308" y="0" width="16" height="260" fill="#CBD5E1" />
                  <rect x="324" y="0" width="96" height="260" fill="#E2E8F0" />
                  <text x="372" y="135" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'BANQUETA' : 'CURB'}
                  </text>
                </>
              ) : (
                <>
                  <line x1="308" y1="0" x2="308" y2="260" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="310" y="0" width="110" height="260" fill="#5B6B54" />
                  <text x="365" y="135" textAnchor="middle" fill="#E6F2E0" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'ACOTAMIENTO' : 'SHOULDER'}
                  </text>
                </>
              )}

              {/* Trajectory hint when tested */}
              {testedHill && (
                <path
                  d={
                    hillCorrect
                      ? slope === 'uphill'
                        ? hasCurb
                          ? 'M232 165 Q272 195 305 208'
                          : 'M232 165 Q275 198 335 225'
                        : 'M232 95 Q276 62 308 52'
                      : slope === 'uphill'
                        ? 'M232 165 Q170 205 110 230'
                        : 'M232 95 Q165 55 110 35'
                  }
                  fill="none"
                  stroke={hillCorrect ? '#22C55E' : '#EF4444'}
                  strokeWidth="4"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                />
              )}

              {/* Car top-down facing UP */}
              <g
                className="lab-car"
                transform={
                  testedHill
                    ? hillCorrect
                      ? slope === 'uphill'
                        ? 'translate(8, 12) rotate(-5 232 130)'
                        : 'translate(8, -12) rotate(5 232 130)'
                      : slope === 'uphill'
                        ? 'translate(-32, 22) rotate(16 232 130)'
                        : 'translate(-32, -22) rotate(-16 232 130)'
                    : 'translate(0, 0)'
                }
              >
                {/* Front Left Wheel */}
                <g transform={`translate(194, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
                </g>
                {/* Front Right Wheel */}
                <g transform={`translate(270, 86) rotate(${wheelAngle})`}>
                  <rect x="-7" y="-15" width="14" height="30" rx="4" fill="#0F172A" stroke="#F8FAFC" strokeWidth="1.5" />
                </g>
                {/* Rear Wheels */}
                <rect x="187" y="160" width="14" height="30" rx="4" fill="#0F172A" />
                <rect x="263" y="160" width="14" height="30" rx="4" fill="#0F172A" />

                {/* Car Body */}
                <rect x="196" y="64" width="72" height="136" rx="18" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                {/* Windshield & Rear Glass */}
                <path d="M204 96 Q232 86 260 96 L256 118 L208 118 Z" fill="#93C5FD" />
                <rect x="208" y="158" width="48" height="18" rx="4" fill="#93C5FD" />
                {/* Headlights */}
                <rect x="204" y="66" width="14" height="5" rx="2" fill="#FEF08A" />
                <rect x="246" y="66" width="14" height="5" rx="2" fill="#FEF08A" />
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <div>
              <span className="field-label">{isEs ? 'Paso 1: Escenario de la calle' : 'Step 1: Street condition'}</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                <button
                  type="button"
                  className={slope === 'uphill' ? 'btn btn-dark btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => { setSlope('uphill'); setTestedHill(false); }}
                >
                  {isEs ? 'Cuesta arriba ↑' : 'Facing Uphill ↑'}
                </button>
                <button
                  type="button"
                  className={slope === 'downhill' ? 'btn btn-dark btn-sm' : 'btn btn-outline btn-sm'}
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

              <button type="button" className="btn btn-dark" onClick={() => setTestedHill(true)}>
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
            <svg viewBox="0 0 420 260" className="lab-svg" role="img" aria-label={isEs ? 'Simulador de autobús escolar y mediana' : 'School bus median simulator'}>
              <rect x="0" y="0" width="420" height="260" rx="12" fill="#2A2F3A" />
              {/* Lane dividers */}
              <line x1="0" y1="68" x2="420" y2="68" stroke="#94A3B8" strokeWidth="2" strokeDasharray="14 12" />
              <line x1="0" y1="194" x2="420" y2="194" stroke="#94A3B8" strokeWidth="2" strokeDasharray="14 12" />

              {/* Divider type: Raised/Unpaved Median vs Painted Center Turn Lane */}
              {activeBus.roadType === 'divided' ? (
                <g>
                  <rect x="0" y="114" width="420" height="32" fill="#4D7C52" stroke="#E2E8F0" strokeWidth="2" />
                  <text x="210" y="134" textAnchor="middle" fill="#ECFDF5" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'MEDIANA FÍSICA / BARRERA (≥ 5 PIES)' : 'RAISED / UNPAVED MEDIAN (≥ 5 FT)'}
                  </text>
                </g>
              ) : (
                <g>
                  <rect x="0" y="114" width="420" height="32" fill="#333947" />
                  <line x1="0" y1="115" x2="420" y2="115" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="0" y1="121" x2="420" y2="121" stroke="#F59E0B" strokeWidth="2" strokeDasharray="10 8" />
                  <line x1="0" y1="145" x2="420" y2="145" stroke="#F59E0B" strokeWidth="3" />
                  <line x1="0" y1="139" x2="420" y2="139" stroke="#F59E0B" strokeWidth="2" strokeDasharray="10 8" />
                  <text x="210" y="134" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">
                    {isEs ? 'CARRIL CENTRAL PINTADO' : 'PAINTED CENTER TURN LANE'}
                  </text>
                </g>
              )}

              {/* School Bus stopped top lane facing left */}
              <g transform="translate(215, 16)">
                <rect x="0" y="0" width="132" height="44" rx="8" fill="#F59E0B" stroke="#111827" strokeWidth="2" />
                <text x="66" y="26" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="800" fontFamily="Inter, sans-serif">
                  SCHOOL BUS
                </text>
                {/* Flashing red lights */}
                <circle cx="8" cy="6" r="5" fill="#EF4444" className="bus-flash" />
                <circle cx="8" cy="38" r="5" fill="#EF4444" className="bus-flash" />
                {/* Extended Stop Arm */}
                <rect x="18" y="44" width="18" height="14" rx="2" fill="#DC2626" stroke="#FFF" strokeWidth="1.5" />
                <text x="27" y="54" textAnchor="middle" fill="#FFF" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">STOP</text>
              </g>

              {/* YOUR CAR oncoming in lower lane moving right */}
              <g transform="translate(76, 156)">
                <rect x="0" y="0" width="76" height="34" rx="9" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                <text x="38" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">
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
                    className={busIdx === idx ? 'btn btn-dark btn-sm' : 'btn btn-outline btn-sm'}
                    onClick={() => { setBusIdx(idx); setBusChoice(null); }}
                  >
                    {c.state[locale]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">
                {isEs ? 'Vas en el auto azul en sentido contrario. ¿Qué haces?' : 'You are driving the blue oncoming car. What do you do?'}
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={busChoice === 'stop' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => setBusChoice('stop')}
                >
                  {isEs ? 'Alto total' : 'Full stop'}
                </button>
                <button
                  type="button"
                  className={busChoice === 'slow10' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => setBusChoice('slow10')}
                >
                  {isEs ? 'Bajar a 10 mph' : 'Slow to 10 mph'}
                </button>
                <button
                  type="button"
                  className={busChoice === 'go' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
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
            <svg viewBox="0 0 420 260" className="lab-svg" role="img" aria-label={isEs ? 'Intersección de cuatro altos' : '4-way stop intersection'}>
              <rect x="0" y="0" width="420" height="260" rx="12" fill="#DCE5D8" />
              {/* Vertical & Horizontal roads */}
              <rect x="155" y="0" width="110" height="260" fill="#2A2F3A" />
              <rect x="0" y="75" width="420" height="110" fill="#2A2F3A" />
              {/* Center lines */}
              <line x1="210" y1="0" x2="210" y2="75" stroke="#F59E0B" strokeWidth="3" />
              <line x1="210" y1="185" x2="210" y2="260" stroke="#F59E0B" strokeWidth="3" />
              <line x1="0" y1="130" x2="155" y2="130" stroke="#F59E0B" strokeWidth="3" />
              <line x1="265" y1="130" x2="420" y2="130" stroke="#F59E0B" strokeWidth="3" />
              {/* Stop bars */}
              <line x1="214" y1="184" x2="262" y2="184" stroke="#FFF" strokeWidth="4" />
              <line x1="264" y1="78" x2="264" y2="126" stroke="#FFF" strokeWidth="4" />

              {/* Animated path for right-of-way car */}
              {intPicked && (
                <path d="M295 102 L120 102" stroke="#22C55E" strokeWidth="4" strokeDasharray="8 6" strokeLinecap="round" />
              )}

              {/* Clickable Car A (Blue — bottom, approaching from South) */}
              <g
                style={{ cursor: 'pointer' }}
                onClick={() => setIntPicked('blue')}
              >
                <rect x="222" y="192" width="32" height="54" rx="7" fill="#2563EB" stroke={intPicked === 'blue' ? '#EF4444' : '#FFF'} strokeWidth="2.5" />
                <text x="238" y="223" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">A</text>
              </g>

              {/* Clickable Car B (Amber — right, approaching from East -> ON CAR A's RIGHT!) */}
              <g
                style={{ cursor: 'pointer' }}
                onClick={() => setIntPicked('amber')}
              >
                <rect x="278" y="86" width="54" height="32" rx="7" fill="#F59E0B" stroke={intPicked === 'amber' ? '#22C55E' : '#FFF'} strokeWidth="2.5" />
                <text x="305" y="106" textAnchor="middle" fill="#141413" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">B</text>
              </g>
            </svg>
          </div>

          <div className="lab-controls">
            <h3 style={{ marginBottom: '8px' }}>
              {isEs ? 'Los autos A y B llegan al mismo segundo a un ALTO de 4 vías' : 'Cars A and B arrive at the exact same instant at a 4-way stop'}
            </h3>
            <p style={{ fontSize: '0.92rem', marginBottom: '14px' }}>
              {isEs
                ? 'Haz clic directamente sobre el auto en el mapa (o elige abajo) que tiene la preferencia para avanzar primero:'
                : 'Click directly on the car in the intersection diagram (or select below) that has the right-of-way first:'}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={intPicked === 'blue' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => setIntPicked('blue')}
              >
                {isEs ? 'Auto A (azul, a la izquierda)' : 'Car A (blue, on the left)'}
              </button>
              <button
                type="button"
                className={intPicked === 'amber' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                onClick={() => setIntPicked('amber')}
              >
                {isEs ? 'Auto B (amarillo, a la derecha)' : 'Car B (amber, on the right)'}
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
