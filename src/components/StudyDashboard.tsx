import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { Locale, PermitQuestion, QuestionCategory, RoadSignItem, StateExamSpec } from '../types/permit';
import { CATEGORY_LABELS } from '../lib/i18n';
import {
  getLabMasteredIds,
  getSavedActiveState,
  getStateProgress,
  resetStateProgress,
  setSavedActiveState,
  type StateProgressSnapshot,
} from '../lib/progressStore';
import InteractiveUsMap, { type MapStateSummary } from './InteractiveUsMap';
import PermitSimulator from './PermitSimulator';
import RoadScenarioLab from './RoadScenarioLab';
import RoadSignsQuiz from './RoadSignsQuiz';
import RoadSignSvg from './RoadSignSvg';
import TopicIconSvg, { getTopicTierLabel, TOPIC_VISUAL_META } from './TopicIconSvg';

export interface DashboardStateSpec extends Omit<StateExamSpec, 'questions'> {
  readonly questionIndex: readonly {
    readonly id: string;
    readonly category: QuestionCategory;
  }[];
}

interface StudyDashboardProps {
  readonly locale: Locale;
  readonly states: readonly DashboardStateSpec[];
  readonly signs: readonly RoadSignItem[];
  readonly contactEmail: string;
  readonly donationHref: string;
}

type OverlaySession =
  | {
      readonly kind: 'permit';
      readonly key: string;
      readonly title: string;
      readonly mode: 'study' | 'exam';
      readonly category: string;
      readonly presetId?: string;
      readonly subset?: readonly PermitQuestion[];
    }
  | {
      readonly kind: 'signs';
      readonly key: string;
    };

export default function StudyDashboard({
  locale,
  states,
  signs,
  contactEmail,
  donationHref,
}: StudyDashboardProps) {
  const isEs = locale === 'es';
  const stateBase = isEs ? '/es/estados' : '/states';
  const signsPageHref = isEs ? '/es/senales/' : '/road-signs/';

  const [activeSlug, setActiveSlug] = useState<string>('california');
  const [tab, setTab] = useState<'modules' | 'lab' | 'rules' | 'history'>('modules');
  const [progress, setProgress] = useState<StateProgressSnapshot>({
    masteredIds: [],
    missedIds: [],
    scores: [],
    signsMasteredIds: [],
  });
  const [labDoneCount, setLabDoneCount] = useState<number>(0);
  const [overlay, setOverlay] = useState<OverlaySession | null>(null);
  const [loadedQuestions, setLoadedQuestions] = useState<readonly PermitQuestion[] | null>(null);
  const [loadingBank, setLoadingBank] = useState<boolean>(false);
  const bankCacheRef = useRef<Map<string, readonly PermitQuestion[]>>(new Map());

  const activeSpec = useMemo(
    () => states.find((s) => s.slug === activeSlug) ?? states[0],
    [states, activeSlug]
  );

  const mapSummaries = useMemo<MapStateSummary[]>(
    () =>
      states.map((s) => ({
        slug: s.slug,
        stateCode: s.stateCode,
        name: s.stateName[locale],
        agencyAcronym: s.agencyAcronym,
        officialQuestionCount: s.officialQuestionCount,
        bankCount: s.questionIndex.length,
        passingLabel: s.passingScoreLabel[locale],
        highlightRule: s.keyRules[0]?.rule[locale] ?? s.summary[locale],
        dashHref: `${isEs ? '/es/panel/' : '/dashboard/'}?state=${s.slug}`,
        simHref: `${stateBase}/${s.slug}/`,
      })),
    [states, locale, stateBase, isEs]
  );

  async function ensureStateQuestions(slug: string): Promise<readonly PermitQuestion[]> {
    const cached = bankCacheRef.current.get(slug);
    if (cached) return cached;
    setLoadingBank(true);
    try {
      const res = await fetch(`/data/states/${encodeURIComponent(slug)}.json`);
      if (!res.ok) throw new Error('Failed to fetch state bank');
      const data = (await res.json()) as PermitQuestion[];
      bankCacheRef.current.set(slug, data);
      return data;
    } finally {
      setLoadingBank(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    const cached = bankCacheRef.current.get(activeSpec.slug);
    if (cached) {
      setLoadedQuestions(cached);
      return;
    }
    setLoadedQuestions(null);
    ensureStateQuestions(activeSpec.slug)
      .then((qs) => {
        if (!cancelled) setLoadedQuestions(qs);
      })
      .catch(() => {
        if (!cancelled) setLoadedQuestions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [activeSpec.slug]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('state');
    const validFromQuery = states.find((s) => s.slug === fromQuery)?.slug;
    const initial = validFromQuery ?? getSavedActiveState('california');
    setActiveSlug(initial);
    if (validFromQuery) setSavedActiveState(validFromQuery);
  }, [states]);

  useEffect(() => {
    if (!activeSpec) return;
    function refresh() {
      setProgress(getStateProgress(activeSpec.slug));
      setLabDoneCount(getLabMasteredIds().length);
    }
    refresh();
    window.addEventListener('writtenpermit:progress-updated', refresh);
    return () => window.removeEventListener('writtenpermit:progress-updated', refresh);
  }, [activeSpec]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = overlay ? 'hidden' : '';
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && overlay) setOverlay(null);
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [overlay]);

  if (!activeSpec) return null;

  function selectState(slug: string) {
    setActiveSlug(slug);
    setSavedActiveState(slug);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('state', slug);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API errors
    }
  }

  const masteredSet = new Set(progress.masteredIds);
  const missedSet = new Set(progress.missedIds);
  const masteredCount = activeSpec.questionIndex.filter((q) => masteredSet.has(q.id)).length;
  const masteryPct = Math.round((masteredCount / Math.max(1, activeSpec.questionIndex.length)) * 100);
  const ringCircumference = 2 * Math.PI * 22;
  const ringFilled = (masteryPct / 100) * ringCircumference;
  const missedCount = activeSpec.questionIndex.filter((q) => missedSet.has(q.id)).length;
  const examScores = progress.scores.filter((s) => s.mode === 'exam');
  const bestExam = examScores.reduce<(typeof examScores)[number] | null>(
    (best, cur) => (!best || cur.scorePercent > best.scorePercent ? cur : best),
    null
  );

  const topicCards = useMemo(() => {
    const map = new Map<QuestionCategory, { total: number; mastered: number }>();
    for (const q of activeSpec.questionIndex) {
      const prev = map.get(q.category) ?? { total: 0, mastered: 0 };
      map.set(q.category, {
        total: prev.total + 1,
        mastered: prev.mastered + (masteredSet.has(q.id) ? 1 : 0),
      });
    }
    return Array.from(map.entries()).map(([category, stats]) => ({
      category,
      total: stats.total,
      mastered: stats.mastered,
      pct: Math.round((stats.mastered / Math.max(1, stats.total)) * 100),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSpec, progress.masteredIds]);

  async function openExamPreset(presetId: string, label: string) {
    const qs = await ensureStateQuestions(activeSpec.slug);
    setLoadedQuestions(qs);
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-exam-${presetId}-${Date.now()}`,
      title: label,
      mode: 'exam',
      category: 'all',
      presetId,
    });
  }

  async function openTopicQuiz(category: QuestionCategory) {
    const qs = await ensureStateQuestions(activeSpec.slug);
    setLoadedQuestions(qs);
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-topic-${category}-${Date.now()}`,
      title: `${CATEGORY_LABELS[category][locale]} (${activeSpec.stateName[locale]})`,
      mode: 'study',
      category,
    });
  }

  async function openMistakeBank() {
    if (missedCount === 0) return;
    const qs = await ensureStateQuestions(activeSpec.slug);
    setLoadedQuestions(qs);
    const missedPool = qs.filter((q) => missedSet.has(q.id));
    if (missedPool.length === 0) return;
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-missed-${Date.now()}`,
      title: isEs
        ? `Banco de errores (${missedPool.length} ${missedPool.length === 1 ? 'pendiente' : 'pendientes'})`
        : `Mistake bank (${missedPool.length} to clear)`,
      mode: 'study',
      category: 'all',
      subset: missedPool,
    });
  }

  const spotlightTip = useMemo(() => {
    if (activeSpec.slug === 'florida') {
      return {
        kicker: isEs ? 'Política vigente · FLHSMV (feb. 2026)' : 'Active rule · FLHSMV (Feb 2026)',
        title: isEs
          ? 'Prepárate para el examen oficial en inglés sin perder contexto'
          : 'Rehearse official English Class E terms side by side',
        body: isEs
          ? 'Florida administra las pruebas Clase E únicamente en inglés desde el 6 de febrero de 2026. Usa el botón "Ver en inglés" dentro de cada pregunta superpuesta para dominar el vocabulario exacto del manual.'
          : 'Florida administers Class E exams exclusively in English as of February 6, 2026. Practice with the inline bilingual switch to lock down every official handbook term.',
      };
    }
    if (activeSpec.slug === 'new-york' || activeSpec.slug === 'georgia') {
      return {
        kicker: isEs ? `Doble requisito · ${activeSpec.agencyAcronym}` : `Dual-section rule · ${activeSpec.agencyAcronym}`,
        title: isEs
          ? 'No descuides la sección de señales de tránsito'
          : 'Pass both road laws and road signs independently',
        body: activeSpec.slug === 'new-york'
          ? isEs
            ? 'En Nueva York necesitas 14/20 en total Y al menos 2 de 4 señales correctas. Nuestro simulador en superposición valida ambos requisitos automáticamente.'
            : 'New York requires 14/20 overall AND at least 2 of 4 road signs right. Our focus-overlay simulator enforces both rules automatically.'
          : isEs
            ? `En Georgia debes aprobar con 15/20 en Reglas Y 15/20 en Señales por separado. Practica primero las ${signs.length} señales MUTCD y luego corre el examen de 40 reactivos.`
            : `Georgia grades Road Rules (15/20) and Road Signs (15/20) separately. Drill our ${signs.length} MUTCD visual signs first, then launch the 40-question simulator.`,
      };
    }
    return {
      kicker: `${activeSpec.agencyAcronym} · ${activeSpec.passingScoreLabel[locale]}`,
      title: isEs
        ? 'Practica maniobras reales antes de pasar al simulacro oficial'
        : 'Visualize real maneuvers before launching your mock exam',
      body: isEs
        ? 'Combina los quizzes superpuestos con el Laboratorio Vial interactivo (llantas en pendiente, autobús escolar con mediana y cruces de 4 altos) para dominar la lógica del manual.'
        : 'Pair focus-overlay quizzes with the interactive Road Scenario Lab (hill parking wheels, school bus medians, and 4-way stops) so you understand the logic behind every rule.',
    };
  }, [activeSpec, isEs, locale]);

  return (
    <div className="dash-shell">
      {/* Depth-scaled background wrapper: gently recedes & blurs when Focus Overlay is active */}
      <div className={`dash-bg-wrap ${overlay ? 'is-overlay-open' : ''}`} aria-hidden={Boolean(overlay)}>
        {/* LAYER 1: LUMINOUS DAYLIGHT MOBILITY HEADER + DYNAMIC PERMIT CARD + EMBEDDED LIVE U.S. MAP */}
        <section className="dash-hero-light">
          <div className="container">
            <div className="dash-state-toolbar">
              <div className="dash-state-bar-light" role="tablist" aria-label={isEs ? 'Elegir estado' : 'Choose state'}>
                {states.map((st) => {
                  const active = st.slug === activeSpec.slug;
                  return (
                    <button
                      key={st.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`dash-state-pill-light ${active ? 'is-active' : ''}`}
                      onClick={() => selectState(st.slug)}
                    >
                      <span className="dash-pill-code">{st.stateCode}</span>
                      <span>{st.stateName[locale]}</span>
                    </button>
                  );
                })}
              </div>
              <label className="dash-state-select-wrap">
                <span className="sr-only">{isEs ? 'Cambiar estado' : 'Switch state'}</span>
                <select
                  className="field-select dash-state-select"
                  value={activeSpec.slug}
                  onChange={(e) => selectState(e.target.value)}
                >
                  {states.map((st) => (
                    <option key={st.slug} value={st.slug}>
                      {st.stateCode} · {st.stateName[locale]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="dash-hero-split">
              <div className="dash-hero-text">
                {/* Verified state practice target card */}
                <div className="permit-pass-card">
                  <div className="permit-pass-stripe" aria-hidden="true" />
                  <div className="permit-pass-inner">
                    <div className="permit-pass-meta">
                      <span className="permit-pass-code">{activeSpec.stateCode}</span>
                      <div>
                        <span className="permit-pass-kicker">
                          {isEs ? 'META OFICIAL DEL ESTADO' : 'OFFICIAL STATE TARGET'} · {activeSpec.agencyAcronym}
                        </span>
                        <strong className="permit-pass-rule">{activeSpec.passingScoreLabel[locale]}</strong>
                      </div>
                    </div>
                    <span className="permit-pass-readiness">
                      {masteryPct}% {isEs ? 'listo' : 'ready'}
                    </span>
                  </div>
                </div>

                <h1 className="dash-title-light">
                  {isEs ? (
                    <>
                      Panel de estudio: <span className="text-emerald-accent">{activeSpec.stateName.es}</span>
                    </>
                  ) : (
                    <>
                      <span className="text-emerald-accent">{activeSpec.stateName.en}</span> Study Dashboard
                    </>
                  )}
                </h1>
                <p className="dash-subtitle-light">{activeSpec.summary[locale]}</p>

                <div className="dash-band-actions-row">
                  <button
                    type="button"
                    className="btn btn-coral hero-btn-lg"
                    onClick={() =>
                      openExamPreset(
                        activeSpec.examPresets[0].id,
                        activeSpec.examPresets[0].label[locale]
                      )
                    }
                  >
                    {isEs ? 'Iniciar examen en superposición' : 'Launch overlay exam'} →
                  </button>
                  <a href={`${stateBase}/${activeSpec.slug}/`} className="btn btn-outline hero-btn-lg">
                    {isEs ? 'Guía completa del estado' : 'Full state guide'} ↗
                  </a>
                </div>
              </div>

              {/* Elevated Porcelain White Card housing the Live Interactive U.S. Map */}
              <div className="dash-map-card-light">
                <InteractiveUsMap
                  locale={locale}
                  states={mapSummaries}
                  selectedSlug={activeSpec.slug}
                  onSelectState={selectState}
                  variant="dashboard"
                />
              </div>
            </div>
          </div>
        </section>

        {/* LAYER 2: OVERLAPPING FLOATING KPI BENTO DECK */}
        <div className="container dash-kpi-overlap">
          <div className="dash-kpi-grid">
            <div className="dash-kpi-card dash-kpi-ring-card">
              <div className="dash-ring-row">
                <div className="dash-radial" aria-hidden="true">
                  <svg viewBox="0 0 56 56" width="58" height="58">
                    <circle cx="28" cy="28" r="22" fill="none" stroke="#E2ECE9" strokeWidth="5.2" />
                    <circle
                      cx="28"
                      cy="28"
                      r="22"
                      fill="none"
                      stroke="#0F6D5E"
                      strokeWidth="5.2"
                      strokeDasharray={`${ringFilled.toFixed(1)} ${ringCircumference.toFixed(1)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 28 28)"
                      style={{ transition: 'stroke-dasharray 0.35s ease' }}
                    />
                  </svg>
                  <span>{masteryPct}%</span>
                </div>
                <div>
                  <span className="dash-kpi-label">{isEs ? 'Dominio del banco' : 'Bank mastery'}</span>
                  <strong className="dash-kpi-val">
                    {masteredCount} / {activeSpec.questionIndex.length}
                  </strong>
                  <span className="dash-kpi-sub" style={{ display: 'block' }}>
                    {isEs ? 'respondidas bien' : 'answered right'}
                  </span>
                </div>
              </div>
            </div>

            <div className="dash-kpi-card">
              <div className="dash-kpi-head-row">
                <span className="dash-kpi-label">{isEs ? 'Mejor simulacro oficial' : 'Best official exam'}</span>
                <svg className="dash-kpi-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="9" r="5" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M9.5 13.5 8 21l4-2.2L16 21l-1.5-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <strong className="dash-kpi-val" style={!bestExam ? { fontSize: '1.22rem' } : undefined}>
                {bestExam ? `${bestExam.scorePercent}%` : isEs ? 'Sin intentos' : 'No attempts'}
              </strong>
              <span
                className="dash-kpi-sub mono"
                style={{
                  color: bestExam
                    ? bestExam.passed
                      ? 'var(--correct-text)'
                      : 'var(--wrong-text)'
                    : 'var(--ink-muted)',
                  fontWeight: bestExam ? 600 : 500,
                }}
              >
                {bestExam
                  ? `${bestExam.correctCount}/${bestExam.totalQuestions} · ${
                      bestExam.passed
                        ? isEs ? 'Aprobado' : 'Passed'
                        : isEs ? 'Aún bajo el mínimo' : 'Below pass mark'
                    }`
                  : isEs
                    ? `Meta: ${activeSpec.passingScoreLabel.es}`
                    : `Target: ${activeSpec.passingScoreLabel.en}`}
              </span>
            </div>

            <div className={`dash-kpi-card ${missedCount > 0 ? 'is-alert-tint' : ''}`}>
              <div className="dash-kpi-head-row">
                <span className="dash-kpi-label">{isEs ? 'Banco de errores' : 'Mistake bank'}</span>
                <svg className="dash-kpi-icon is-coral" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </div>
              <strong className="dash-kpi-val" style={{ fontSize: '1.22rem' }}>
                {missedCount} {isEs ? (missedCount === 1 ? 'pendiente' : 'pendientes') : 'pending'}
              </strong>
              {missedCount > 0 ? (
                <button
                  type="button"
                  className="inline-lang-toggle"
                  style={{ marginTop: '4px', alignSelf: 'flex-start', color: 'var(--coral-dark)' }}
                  onClick={openMistakeBank}
                >
                  {isEs ? 'Repasar errores →' : 'Clear mistakes →'}
                </button>
              ) : (
                <span className="dash-kpi-sub">{isEs ? 'Repaso inteligente listo' : 'Smart review ready'}</span>
              )}
            </div>

            <div className="dash-kpi-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <div>
                  <span className="dash-kpi-label">{isEs ? 'Señales MUTCD' : 'MUTCD road signs'}</span>
                  <strong className="dash-kpi-val">
                    {progress.signsMasteredIds.length} / {signs.length}
                  </strong>
                </div>
                <div style={{ display: 'flex', gap: '4px' }} aria-hidden="true">
                  <RoadSignSvg code="stop" size={24} />
                  <RoadSignSvg code="yield" size={24} />
                </div>
              </div>
              <button
                type="button"
                className="inline-lang-toggle"
                style={{ marginTop: '6px', alignSelf: 'flex-start', color: 'var(--emerald)' }}
                onClick={() => setOverlay({ kind: 'signs', key: `signs-${Date.now()}` })}
              >
                {isEs ? 'Practicar señales →' : 'Practice signs →'}
              </button>
            </div>
          </div>
        </div>

        {/* LAYER 3: GUIDED WORKSPACE WITH SEGMENTED NAVIGATION */}
        <section className="container dash-workspace">
          <div className="dash-tabs-pills" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'modules'}
              className={`dash-tab-pill ${tab === 'modules' ? 'is-active' : ''}`}
              onClick={() => setTab('modules')}
            >
              {isEs ? 'Ruta de estudio' : 'Study path'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'lab'}
              className={`dash-tab-pill ${tab === 'lab' ? 'is-active' : ''}`}
              onClick={() => setTab('lab')}
            >
              {isEs ? `Laboratorio vial (${labDoneCount}/8)` : `Road lab (${labDoneCount}/8)`}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'rules'}
              className={`dash-tab-pill ${tab === 'rules' ? 'is-active' : ''}`}
              onClick={() => setTab('rules')}
            >
              {isEs ? 'Cifras clave del manual' : 'Key manual rules'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'history'}
              className={`dash-tab-pill ${tab === 'history' ? 'is-active' : ''}`}
              onClick={() => setTab('history')}
            >
              {isEs ? `Historial (${progress.scores.length})` : `History (${progress.scores.length})`}
            </button>
          </div>

          {tab === 'modules' && (
            <div className="dash-route-stage">
              {/* STAGE 1: OFFICIAL 3D-ILLUSTRATED EXAM SIMULATORS */}
              <div className="route-step-block">
                <div className="route-step-head route-step-head-split">
                  <span className="route-step-num">1</span>
                  <div>
                    <h2 className="dash-sec-heading" style={{ margin: 0 }}>
                      {isEs ? 'Simuladores de examen oficial' : 'Official exam simulators'}
                    </h2>
                    <p style={{ margin: '2px 0 0', fontSize: '0.88rem' }}>
                      {isEs
                        ? 'Formato idéntico al examen de ventanilla. Se abre en superposición enfocada sin salir de tu panel.'
                        : 'Matches your state agency exam rules. Opens in a clean focus overlay without leaving your dashboard.'}
                    </p>
                  </div>
                  <span className="route-step-meta mono">
                    {activeSpec.agencyAcronym} · {activeSpec.officialQuestionCount} {isEs ? 'PREGUNTAS' : 'QUESTIONS'}
                  </span>
                </div>

                <div className="grid-2">
                  {activeSpec.examPresets.map((preset, idx) => (
                    <article key={preset.id} className="dash-3d-module-card">
                      <div className="dash-3d-thumb">
                        <img
                          src={idx === 0 ? '/images/sim-highway-3d.jpg' : '/images/sim-intersection-3d.jpg'}
                          alt=""
                          aria-hidden="true"
                          width="960"
                          height="540"
                          loading="lazy"
                        />
                        <span className="ribbon-pill is-coral">
                          {isEs ? 'EXAMEN OFICIAL' : 'OFFICIAL EXAM'}
                        </span>
                        <span className="thumb-pass-chip mono">
                          {preset.minCorrect}/{preset.totalQuestions}
                        </span>
                      </div>
                      <div className="dash-3d-body">
                        <div>
                          <span className="badge badge-emerald" style={{ marginBottom: '6px' }}>
                            {activeSpec.agencyAcronym}
                          </span>
                          <h3 style={{ marginBottom: '6px', fontSize: '1.14rem' }}>{preset.label[locale]}</h3>
                          <p style={{ fontSize: '0.88rem', margin: 0 }}>
                            {isEs
                              ? `Aprueba con ${preset.minCorrect} de ${preset.totalQuestions} aciertos. Incluye botón "Ver en inglés" y cita .gov al calificar.`
                              : `Pass with ${preset.minCorrect} of ${preset.totalQuestions} right. Includes inline language toggle and .gov citations after grading.`}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                          <button
                            type="button"
                            className="btn btn-coral btn-sm"
                            onClick={() => openExamPreset(preset.id, preset.label[locale])}
                          >
                            {isEs ? 'Abrir en superposición' : 'Open in overlay'} →
                          </button>
                          <a
                            href={`${stateBase}/${activeSpec.slug}/?mode=exam&preset=${preset.id}`}
                            className="btn btn-outline btn-sm"
                          >
                            {isEs ? 'Abrir URL' : 'Open URL'} ↗
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}

                  {/* Mistake Bank Visual 3D Card */}
                  <article className="dash-3d-module-card">
                    <div className="dash-3d-thumb">
                      <img
                        src={
                          activeSpec.examPresets.length > 1
                            ? '/images/driver-cockpit.jpg'
                            : '/images/sim-intersection-3d.jpg'
                        }
                        alt=""
                        aria-hidden="true"
                        width="960"
                        height="540"
                        loading="lazy"
                      />
                      <span className="ribbon-pill is-amber">
                        {isEs ? 'REPASO INTELIGENTE' : 'SMART REVIEW'}
                      </span>
                      <span className="thumb-pass-chip mono">
                        {missedCount} {isEs ? 'pend.' : 'left'}
                      </span>
                    </div>
                    <div className="dash-3d-body">
                      <div>
                        <span className="badge badge-amber" style={{ marginBottom: '6px' }}>
                          {isEs ? 'Personalizado' : 'Personalized'}
                        </span>
                        <h3 style={{ marginBottom: '6px', fontSize: '1.14rem' }}>
                          {isEs ? 'Banco personal de errores' : 'Personal mistake bank'} ({missedCount})
                        </h3>
                        <p style={{ fontSize: '0.88rem', margin: 0 }}>
                          {missedCount > 0
                            ? isEs
                              ? `Tienes ${missedCount} ${missedCount === 1 ? 'pregunta pendiente' : 'preguntas pendientes'} en ${activeSpec.stateName.es}. Al acertar se limpia sola.`
                              : `You have ${missedCount} ${missedCount === 1 ? 'missed question' : 'missed questions'} in ${activeSpec.stateName.en}. Answering right clears it automatically.`
                            : isEs
                              ? 'Cada reactivo que falles en estudio o simulacro aparecerá aquí automáticamente para dominarlo.'
                              : 'Any question you miss in study or exam sessions lands here automatically until you master it.'}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn btn-emerald btn-sm"
                          disabled={missedCount === 0}
                          onClick={openMistakeBank}
                        >
                          {isEs ? 'Practicar mis errores' : 'Practice missed questions'}
                        </button>
                        {missedCount > 0 && (
                          <a href={`${stateBase}/${activeSpec.slug}/?mode=missed`} className="btn btn-outline btn-sm">
                            {isEs ? 'Abrir página' : 'Open page'} ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              {/* STAGE 2: ILLUSTRATED TOPIC QUIZZES BY DIFFICULTY LEVEL */}
              <div className="route-step-block">
                <div className="route-step-head route-step-head-split">
                  <span className="route-step-num">2</span>
                  <div>
                    <h2 className="dash-sec-heading" style={{ margin: 0 }}>
                      {isEs ? 'Dominio por temas del manual' : 'Guided topic quizzes from the manual'}
                    </h2>
                    <p style={{ margin: '2px 0 0', fontSize: '0.88rem' }}>
                      {isEs
                        ? 'Retroalimentación instantánea con la sección oficial .gov después de cada respuesta.'
                        : 'Instant rationale and verified .gov handbook section after every single answer.'}
                    </p>
                  </div>
                  <span className="route-step-meta mono">
                    {topicCards.length + 1} {isEs ? 'MÓDULOS · 100% VERIFICADOS' : 'MODULES · 100% VERIFIED'}
                  </span>
                </div>

                <div className="grid-3">
                  {topicCards.map((item) => {
                    const meta = TOPIC_VISUAL_META[item.category];
                    return (
                      <article key={item.category} className="dash-topic-card">
                        <div>
                          <div className="dash-topic-top">
                            <TopicIconSvg category={item.category} />
                            <span className={`tier-pill is-${meta.tierTone}`}>
                              {getTopicTierLabel(item.category, locale)}
                            </span>
                          </div>
                          <h3 style={{ fontSize: '1.04rem', margin: '12px 0 4px' }}>
                            {CATEGORY_LABELS[item.category][locale]}
                          </h3>
                          <p className="dash-topic-desc">{meta.subtitle[locale]}</p>
                          <div className="dash-topic-meta">
                            <span>
                              {item.total} {isEs ? 'preguntas' : 'questions'}
                            </span>
                            <span className="mono">
                              {item.mastered}/{item.total}
                            </span>
                          </div>
                          <div className="progress-track" style={{ margin: '8px 0 0' }}>
                            <div className="progress-fill" style={{ width: `${item.pct}%` }} />
                          </div>
                        </div>

                        <div className="dash-topic-foot">
                          <button
                            type="button"
                            className="dash-topic-link"
                            onClick={() => openTopicQuiz(item.category)}
                          >
                            {isEs ? 'Practicar tema' : 'Practice topic'} →
                          </button>
                          <a
                            href={`${stateBase}/${activeSpec.slug}/?mode=study&topic=${item.category}`}
                            className="dash-topic-url"
                          >
                            URL ↗
                          </a>
                        </div>
                      </article>
                    );
                  })}

                  {/* Dedicated Visual MUTCD Signs Card */}
                  <article className="dash-topic-card is-signs-card">
                    <div>
                      <div className="dash-topic-top">
                        <div style={{ display: 'flex', gap: '5px' }} aria-hidden="true">
                          <RoadSignSvg code="stop" size={32} />
                          <RoadSignSvg code="yield" size={32} />
                          <RoadSignSvg code="school-zone" size={32} />
                        </div>
                        <span className="tier-pill is-base">MUTCD</span>
                      </div>
                      <h3 style={{ fontSize: '1.04rem', margin: '12px 0 4px' }}>
                        {isEs ? `Quiz visual de ${signs.length} señales` : `Visual ${signs.length}-sign drill`}
                      </h3>
                      <p className="dash-topic-desc">
                        {isEs ? 'Formas, colores y significado federal FHWA.' : 'Shapes, colors, and official FHWA meanings.'}
                      </p>
                    </div>
                    <div className="dash-topic-foot">
                      <button
                        type="button"
                        className="dash-topic-link"
                        onClick={() => setOverlay({ kind: 'signs', key: `signs-${Date.now()}` })}
                      >
                        {isEs ? 'Abrir quiz visual' : 'Open signs quiz'} →
                      </button>
                      <a href={signsPageHref} className="dash-topic-url">
                        {isEs ? 'Tabla ↗' : 'Chart ↗'}
                      </a>
                    </div>
                  </article>
                </div>
              </div>

              {/* STAGE 3: LAYERED HUMAN STRATEGY & ROAD LAB SPOTLIGHT */}
              <div className="route-step-block is-last">
                <div className="route-step-head">
                  <span className="route-step-num">3</span>
                  <div>
                    <h2 className="dash-sec-heading" style={{ margin: 0 }}>
                      {isEs ? 'Práctica visual y clave de tu estado' : 'Visual practice & state exam tip'}
                    </h2>
                  </div>
                </div>

                <div className="dash-editorial-overlap">
                  <figure className="dash-editorial-photo">
                    <img
                      src="/images/learner-focus.jpg"
                      alt={
                        isEs
                          ? 'Persona practicando su examen de manejo desde una tableta'
                          : 'Student practicing driver knowledge questions on a tablet'
                      }
                      width="960"
                      height="720"
                      loading="lazy"
                    />
                  </figure>
                  <div className="dash-editorial-card">
                    <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
                      {spotlightTip.kicker}
                    </span>
                    <h3 style={{ fontSize: '1.22rem', marginBottom: '8px' }}>{spotlightTip.title}</h3>
                    <p style={{ fontSize: '0.92rem', marginBottom: '16px' }}>{spotlightTip.body}</p>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <button type="button" className="btn btn-coral btn-sm" onClick={() => setTab('lab')}>
                        {isEs ? 'Probar Laboratorio vial interactivo →' : 'Try interactive road lab →'}
                      </button>
                      <a
                        href={activeSpec.officialHandbookUrl[locale]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        {isEs ? 'Manual oficial .gov ↗' : 'Official .gov manual ↗'}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'lab' && <RoadScenarioLab locale={locale} />}

          {tab === 'rules' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div className="meta-strip" style={{ marginTop: 0 }}>
                {activeSpec.examFacts.map((fact, idx) => (
                  <div key={idx} className="meta-chip">
                    <span className="meta-chip-label">{fact.label[locale]}</span>
                    <span className="meta-chip-value">{fact.value[locale]}</span>
                  </div>
                ))}
              </div>

              <div
                className="panel"
                style={{ padding: '16px 20px', background: 'var(--marker-soft)', borderColor: 'var(--warn-border)' }}
              >
                <strong style={{ color: 'var(--ink)' }}>
                  {isEs ? 'Idioma oficial:' : 'Official language policy:'}
                </strong>{' '}
                <span style={{ color: 'var(--ink-2)', fontSize: '0.92rem' }}>{activeSpec.languagesNote[locale]}</span>
              </div>

              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>{isEs ? 'Tema' : 'Topic'}</th>
                      <th>{isEs ? 'Regla oficial verificada' : 'Verified handbook rule'}</th>
                      <th>{isEs ? 'Sección' : 'Section'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeSpec.keyRules.map((item, idx) => (
                      <tr key={idx}>
                        <td>
                          <strong>{item.topic[locale]}</strong>
                        </td>
                        <td>{item.rule[locale]}</td>
                        <td>
                          <code>{item.section}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p style={{ fontSize: '0.9rem', margin: 0 }}>
                {isEs ? 'Manual oficial:' : 'Official handbook:'}{' '}
                <a
                  href={activeSpec.officialHandbookUrl[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600 }}
                >
                  {activeSpec.officialHandbookLabel[locale]}
                </a>
              </p>
            </div>
          )}

          {tab === 'history' && (
            <div className="panel">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '16px',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
                  {isEs
                    ? `Intentos guardados en ${activeSpec.stateName.es}`
                    : `Saved sessions for ${activeSpec.stateName.en}`}
                </h2>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => resetStateProgress(activeSpec.slug)}
                >
                  {isEs ? 'Reiniciar progreso de este estado' : 'Reset progress for this state'}
                </button>
              </div>

              {progress.scores.length === 0 ? (
                <p style={{ margin: 0 }}>
                  {isEs
                    ? 'Todavía no has calificado ningún examen en este estado. Todo tu avance se guarda localmente en este navegador.'
                    : 'No graded sessions recorded for this state yet. Progress is stored locally in your browser.'}
                </p>
              ) : (
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>{isEs ? 'Modo' : 'Mode'}</th>
                        <th>{isEs ? 'Aciertos' : 'Correct'}</th>
                        <th>{isEs ? 'Puntaje' : 'Score'}</th>
                        <th>{isEs ? 'Resultado' : 'Outcome'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {progress.scores.map((s, idx) => (
                        <tr key={`${s.dateIso}-${idx}`}>
                          <td>
                            {s.mode === 'exam'
                              ? isEs ? 'Examen oficial' : 'Official exam'
                              : isEs ? 'Estudio' : 'Study'}
                          </td>
                          <td className="mono">
                            {s.correctCount}/{s.totalQuestions}
                          </td>
                          <td className="mono">{s.scorePercent}%</td>
                          <td
                            style={{
                              fontWeight: 600,
                              color: s.passed ? 'var(--correct-text)' : 'var(--wrong-text)',
                            }}
                          >
                            {s.passed ? (isEs ? 'Aprobado' : 'Passed') : isEs ? 'No aprobado' : 'Below pass'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* LAYER 4: SPATIAL DEPTH-SCALED FOCUS OVERLAY MODAL */}
      {overlay && (
        <div
          className="sim-overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Simulador en superposición' : 'Simulator focus overlay'}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOverlay(null);
          }}
        >
          <div className="sim-overlay-sheet">
            {overlay.kind === 'permit' ? (
              loadingBank || !loadedQuestions ? (
                <div style={{ padding: '48px 20px', textAlign: 'center', color: 'var(--ink-2)' }}>
                  {isEs ? 'Cargando banco oficial del estado…' : 'Loading verified state question bank…'}
                </div>
              ) : (
                <PermitSimulator
                  key={overlay.key}
                  stateSlug={activeSpec.slug}
                  stateName={activeSpec.stateName[locale]}
                  stateCode={activeSpec.stateCode}
                  agencyAcronym={activeSpec.agencyAcronym}
                  locale={locale}
                  passingScorePercent={activeSpec.passingScorePercent}
                  officialQuestionCount={activeSpec.officialQuestionCount}
                  examPresets={activeSpec.examPresets}
                  contactEmail={contactEmail}
                  donationHref={donationHref}
                  questions={loadedQuestions}
                  initialMode={overlay.mode}
                  initialCategory={overlay.category}
                  initialPresetId={overlay.presetId}
                  initialSubset={overlay.subset}
                  inOverlay
                  overlayTitle={overlay.title}
                  onCloseOverlay={() => setOverlay(null)}
                />
              )
            ) : (
              <RoadSignsQuiz
                key={overlay.key}
                locale={locale}
                signs={signs}
                inOverlay
                onCloseOverlay={() => setOverlay(null)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
