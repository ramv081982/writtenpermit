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
import TopicIconSvg, { TOPIC_VISUAL_META } from './TopicIconSvg';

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

type NavSection = 'overview' | 'map' | 'lab' | 'signs' | 'rules' | 'history';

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
  const homeHref = isEs ? '/es/' : '/';
  const altDashHref = isEs ? '/dashboard/' : '/es/panel/';
  const signsPageHref = isEs ? '/es/senales/' : '/road-signs/';
  const labPageHref = isEs ? '/es/laboratorio/' : '/road-lab/';

  const [activeSlug, setActiveSlug] = useState<string>('california');
  const [navSection, setNavSection] = useState<NavSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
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
    [states, activeSlug],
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
    [states, locale, stateBase, isEs],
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
    if (!overlay) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOverlay(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [overlay]);

  function handleSelectState(slug: string, returnToOverview = false) {
    setActiveSlug(slug);
    setSavedActiveState(slug);
    setOverlay(null);
    if (returnToOverview) setNavSection('overview');
    setSidebarOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set('state', slug);
    window.history.replaceState({}, '', url.toString());
  }

  async function launchPermitOverlay(
    mode: 'study' | 'exam',
    category = 'all',
    title?: string,
    presetId?: string,
    onlyMissed = false,
  ) {
    let subset: readonly PermitQuestion[] | undefined;
    if (onlyMissed) {
      const fullBank = await ensureStateQuestions(activeSpec.slug);
      const missedSet = new Set(progress.missedIds);
      const filtered = fullBank.filter((q) => missedSet.has(q.id));
      subset = filtered.length > 0 ? filtered : undefined;
    } else {
      void ensureStateQuestions(activeSpec.slug);
    }

    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-${mode}-${category}-${presetId ?? 'full'}-${Date.now()}`,
      title:
        title ??
        (mode === 'exam'
          ? isEs
            ? `Examen oficial · ${activeSpec.stateName.es}`
            : `Official Exam · ${activeSpec.stateName.en}`
          : isEs
            ? `Práctica guiada · ${activeSpec.stateName.es}`
            : `Guided Study · ${activeSpec.stateName.en}`),
      mode,
      category,
      presetId,
      subset,
    });
  }

  function launchSignsOverlay() {
    setOverlay({ kind: 'signs', key: `signs-${Date.now()}` });
  }

  const totalQs = activeSpec.questionIndex.length;
  const masteredSet = useMemo(() => new Set(progress.masteredIds), [progress.masteredIds]);
  const masteredCount = activeSpec.questionIndex.filter((q) => masteredSet.has(q.id)).length;
  const masteryPct = totalQs > 0 ? Math.round((masteredCount / totalQs) * 100) : 0;
  const missedCount = progress.missedIds.length;
  const signsMasteredCount = progress.signsMasteredIds.length;

  const bestExam = useMemo(() => {
    const exams = progress.scores.filter((s) => s.mode === 'exam');
    if (exams.length === 0) return null;
    return exams.reduce((best, cur) => (cur.scorePercent > best.scorePercent ? cur : best), exams[0]);
  }, [progress.scores]);

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<QuestionCategory, { total: number; mastered: number }>();
    for (const q of activeSpec.questionIndex) {
      const cur = counts.get(q.category) ?? { total: 0, mastered: 0 };
      cur.total += 1;
      if (masteredSet.has(q.id)) cur.mastered += 1;
      counts.set(q.category, cur);
    }
    return Array.from(counts.entries())
      .map(([cat, stats]) => ({
        category: cat,
        label: CATEGORY_LABELS[cat][locale],
        total: stats.total,
        mastered: stats.mastered,
        pct: stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, [activeSpec, masteredSet, locale]);

  // Real score trend points for hero chart (honest baseline at 0% until graded attempts exist)
  const hasAttempts = progress.scores.length > 0;
  const trendValues = useMemo(() => {
    if (!hasAttempts) return [0, 0, 0, 0, 0, 0];
    const recent = [...progress.scores].slice(0, 6).reverse().map((s) => s.scorePercent);
    while (recent.length < 6) recent.unshift(0);
    return recent;
  }, [progress.scores, hasAttempts]);

  const trendPolyline = useMemo(() => {
    const w = 248;
    const h = 92;
    const x0 = 42;
    const y0 = 14;
    return trendValues
      .map((val, idx) => {
        const x = x0 + (idx / (trendValues.length - 1)) * w;
        const y = y0 + h - (Math.min(100, Math.max(0, val)) / 100) * h;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [trendValues]);

  const trendAreaPath = useMemo(() => {
    const pts = trendPolyline.split(' ');
    if (pts.length === 0) return '';
    const firstX = pts[0].split(',')[0];
    const lastX = pts[pts.length - 1].split(',')[0];
    return `M ${pts[0]} ${pts.slice(1).map((p) => `L ${p}`).join(' ')} L ${lastX},106 L ${firstX},106 Z`;
  }, [trendPolyline]);

  const passLineY = 14 + 92 - (activeSpec.passingScorePercent / 100) * 92;
  const barCategories = categoryBreakdown.slice(0, 6);
  const maxBarTotal = Math.max(1, ...barCategories.map((b) => b.total));

  const sectionTitle =
    navSection === 'map'
      ? isEs ? 'Mapa de 20 Estados' : '20-State Coverage Map'
      : navSection === 'lab'
        ? isEs ? 'Laboratorio Vial (8 Simuladores)' : 'Road Scenario Lab (8 Sims)'
        : navSection === 'signs'
          ? isEs ? '45 Señales MUTCD' : '45 MUTCD Road Signs'
          : navSection === 'rules'
            ? isEs ? `Reglas Clave · ${activeSpec.stateName.es}` : `Key Manual Rules · ${activeSpec.stateName.en}`
            : navSection === 'history'
              ? isEs ? 'Historial de Puntajes' : 'Score History'
              : isEs ? 'Panel de Estudio' : 'Dashboard';

  return (
    <div className="wp-app-root">
      <div className={`wp-app-shell ${overlay ? 'is-overlay-open' : ''}`} aria-hidden={Boolean(overlay)}>
        {sidebarOpen && (
          <div className="wp-drawer-backdrop" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
        )}

        {/* LEFT DARK SIDEBAR */}
        <aside className={`wp-sidebar ${sidebarOpen ? 'is-open' : ''}`} aria-label={isEs ? 'Navegación del panel' : 'Simulator navigation'}>
          <div className="wp-side-brand">
            <a href={homeHref} className="wp-side-logo">
              <span className="wp-side-mark" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
                  <rect x="2" y="2" width="32" height="32" rx="9" fill="#0F6D5E" stroke="#34D399" strokeWidth="1.25" />
                  <path d="M9.5 11.5L13.4 24.5L18 14.5L22.6 24.5L26.5 11.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="27.5" cy="9.5" r="2.2" fill="#E05A2B" />
                </svg>
              </span>
              <span>
                <strong>Written</strong><em>Permit</em>
              </span>
            </a>
            <button type="button" className="wp-side-close" onClick={() => setSidebarOpen(false)} aria-label={isEs ? 'Cerrar menú' : 'Close sidebar'}>
              ✕
            </button>
          </div>

          <nav className="wp-side-nav">
            <span className="wp-side-group">{isEs ? 'SIMULADORES' : 'SIMULATORS'}</span>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'overview' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('overview'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"/></svg>
              <span>{isEs ? 'Panel principal' : 'Dashboard'}</span>
            </button>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'map' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('map'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
              <span>{isEs ? 'Mapa 20 Estados' : '20-State Map'}</span>
              <span className="wp-side-badge">{states.length}</span>
            </button>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'lab' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('lab'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
              <span>{isEs ? 'Laboratorio Vial' : 'Road Lab'}</span>
              <span className="wp-side-badge">{labDoneCount}/8</span>
            </button>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'signs' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('signs'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 22 12 12 22 2 12 12 2"/></svg>
              <span>{isEs ? 'Señales MUTCD' : 'MUTCD Signs'}</span>
              <span className="wp-side-badge">{signs.length}</span>
            </button>

            <span className="wp-side-group">{isEs ? 'PROGRESO Y MANUAL' : 'PROGRESS & MANUAL'}</span>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'rules' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('rules'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              <span>{isEs ? 'Cifras del manual' : 'Key Manual Rules'}</span>
            </button>
            <button
              type="button"
              className={`wp-side-item ${navSection === 'history' ? 'is-active' : ''}`}
              onClick={() => { setNavSection('history'); setSidebarOpen(false); }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>
              <span>{isEs ? 'Historial' : 'Score History'}</span>
              {progress.scores.length > 0 && <span className="wp-side-badge">{progress.scores.length}</span>}
            </button>

            <span className="wp-side-group">{isEs ? 'ACCIONES RÁPIDAS' : 'QUICK LAUNCH'}</span>
            <button
              type="button"
              className="wp-side-item"
              onClick={() => {
                setSidebarOpen(false);
                void launchPermitOverlay('exam', 'all');
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>{isEs ? `Simulacro ${activeSpec.stateCode}` : `${activeSpec.stateCode} Official Exam`}</span>
            </button>
            {missedCount > 0 && (
              <button
                type="button"
                className="wp-side-item"
                onClick={() => {
                  setSidebarOpen(false);
                  void launchPermitOverlay(
                    'study',
                    'all',
                    isEs ? `Banco de errores · ${activeSpec.stateName.es}` : `Mistake Bank · ${activeSpec.stateName.en}`,
                    undefined,
                    true,
                  );
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <span>{isEs ? 'Repasar errores' : 'Drill Mistakes'}</span>
                <span className="wp-side-badge">{missedCount}</span>
              </button>
            )}
          </nav>

          <div className="wp-side-foot">
            <a href={donationHref} className="wp-side-item" style={{ marginBottom: '4px' }}>
              <span>♥ {isEs ? 'Apoyar el proyecto' : 'Support free access'}</span>
            </a>
            <a href={homeHref} className="wp-side-item">
              <span>← {isEs ? 'Volver al inicio' : 'Back to main site'}</span>
            </a>
          </div>
        </aside>

        {/* MAIN APP WORKSPACE */}
        <div className="wp-main-col">
          {/* TOP WHITE APP BAR */}
          <header className="wp-topbar">
            <div className="wp-topbar-left">
              <button
                type="button"
                className="wp-menu-btn"
                onClick={() => setSidebarOpen(true)}
                aria-label={isEs ? 'Abrir menú' : 'Open simulator menu'}
              >
                ☰
              </button>
              <h1 className="wp-topbar-title">{sectionTitle}</h1>
              <span className="wp-topbar-chip mono">
                {activeSpec.stateCode} · {activeSpec.agencyAcronym}
              </span>
            </div>

            <div className="wp-topbar-right">
              <select
                className="wp-state-select"
                aria-label={isEs ? 'Seleccionar estado' : 'Select state'}
                value={activeSpec.slug}
                onChange={(e) => handleSelectState(e.target.value)}
              >
                {states.map((st) => (
                  <option key={st.slug} value={st.slug}>
                    {st.stateCode} · {st.stateName[locale]} ({st.agencyAcronym})
                  </option>
                ))}
              </select>

              <a
                href={`${altDashHref}?state=${activeSpec.slug}`}
                className="wp-lang-pill"
                aria-label={isEs ? 'Switch to English' : 'Cambiar a Español'}
              >
                <span className={!isEs ? 'is-on' : ''}>EN</span>
                <span className={isEs ? 'is-on' : ''}>ES</span>
              </a>
            </div>
          </header>

          {/* WORKSPACE CANVAS */}
          <main className="wp-canvas">
            {navSection === 'overview' && (
              <>
                {/* 1. DARK HERO BANNER + HONEST SVG SCORE TREND CHART */}
                <section className="wp-hero-card">
                  <div className="wp-hero-copy">
                    <span className="wp-hero-kicker mono">
                      {activeSpec.stateCode} · {activeSpec.agencyAcronym} · {isEs ? 'MANUAL OFICIAL 2026' : 'OFFICIAL 2026 HANDBOOK'}
                    </span>
                    <h2 className="wp-hero-title">
                      {activeSpec.stateName[locale]} {isEs ? 'Examen de Manejo' : 'Written Permit Exam'}
                    </h2>
                    <p className="wp-hero-sub">
                      {isEs
                        ? `Meta oficial: ${activeSpec.passingScoreLabel.es} · ${totalQs} preguntas verificadas .gov en banco.`
                        : `Pass mark: ${activeSpec.passingScoreLabel.en} · ${totalQs} verified .gov questions ready.`}
                    </p>
                    <div className="wp-hero-actions">
                      <button
                        type="button"
                        className="wp-hero-cta"
                        onClick={() => void launchPermitOverlay('exam', 'all')}
                      >
                        {isEs ? 'Iniciar simulacro oficial →' : 'Launch Official Exam →'}
                      </button>
                      <button
                        type="button"
                        className="wp-hero-cta-ghost"
                        onClick={() => void launchPermitOverlay('study', 'all')}
                      >
                        {isEs ? 'Práctica guiada' : 'Guided Study'}
                      </button>
                      {missedCount > 0 && (
                        <button
                          type="button"
                          className="wp-hero-cta-ghost"
                          onClick={() =>
                            void launchPermitOverlay(
                              'study',
                              'all',
                              isEs ? `Repaso de errores · ${activeSpec.stateName.es}` : `Mistake Review · ${activeSpec.stateName.en}`,
                              undefined,
                              true,
                            )
                          }
                        >
                          {isEs ? `Errores (${missedCount})` : `Mistakes (${missedCount})`}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right: Honest Score Readiness Line Chart */}
                  <div className="wp-hero-chart" aria-label={isEs ? 'Tendencia de puntaje' : 'Exam score trend'}>
                    <div className="wp-chart-head">
                      <span>{isEs ? 'Tendencia de puntaje' : 'Score Readiness Trend'}</span>
                      <span className="mono">
                        {hasAttempts
                          ? `${isEs ? 'Meta' : 'Pass'} ${activeSpec.passingScorePercent}%`
                          : isEs
                            ? `Meta ${activeSpec.passingScorePercent}% · Sin intentos`
                            : `Pass ${activeSpec.passingScorePercent}% · No runs yet`}
                      </span>
                    </div>
                    <svg viewBox="0 0 304 132" className="wp-trend-svg" role="img" aria-label="Score progression chart">
                      <defs>
                        <linearGradient id="wpAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.48" />
                          <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
                        </linearGradient>
                        <linearGradient id="wpLineGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#34D399" />
                          <stop offset="60%" stopColor="#2DD4BF" />
                          <stop offset="100%" stopColor="#FB923C" />
                        </linearGradient>
                      </defs>
                      {[0, 25, 50, 75, 100].map((tick) => {
                        const y = 14 + 92 - (tick / 100) * 92;
                        return (
                          <g key={tick}>
                            <line x1="42" y1={y} x2="292" y2={y} stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
                            <text x="35" y={y + 3} textAnchor="end" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                              {tick}%
                            </text>
                          </g>
                        );
                      })}
                      {/* Official passing target dashed line */}
                      <line
                        x1="42"
                        y1={passLineY}
                        x2="292"
                        y2={passLineY}
                        stroke="#FB923C"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        opacity="0.8"
                      />
                      {hasAttempts ? (
                        <>
                          <path d={trendAreaPath} fill="url(#wpAreaGrad)" />
                          <polyline
                            points={trendPolyline}
                            fill="none"
                            stroke="url(#wpLineGrad)"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {trendValues.map((v, idx) => {
                            const x = 42 + (idx / 5) * 248;
                            const y = 14 + 92 - (Math.min(100, Math.max(0, v)) / 100) * 92;
                            return <circle key={idx} cx={x} cy={y} r="3.4" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />;
                          })}
                        </>
                      ) : (
                        <line x1="42" y1="106" x2="292" y2="106" stroke="#34D399" strokeWidth="2" strokeDasharray="3 3" opacity="0.65" />
                      )}
                      {['R1', 'R2', 'R3', 'R4', 'R5', 'R6'].map((lbl, idx) => {
                        const x = 42 + (idx / 5) * 248;
                        return (
                          <text key={lbl} x={x} y="124" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                            {lbl}
                          </text>
                        );
                      })}
                    </svg>
                  </div>
                </section>

                {/* 2. MIDDLE 3-CARD BENTO ROW */}
                <section className="wp-bento-3" aria-label={isEs ? 'Métricas clave' : 'Key metrics'}>
                  {/* Card 1: Bank Mastery */}
                  <article className="wp-card wp-kpi-card">
                    <div className="wp-kpi-top">
                      <span className="wp-kpi-icon is-emerald" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                      </span>
                      <span className="wp-kpi-tag mono">{masteryPct}%</span>
                    </div>
                    <h3 className="wp-kpi-label">{isEs ? 'Dominio del banco' : 'Bank Mastery'}</h3>
                    <p className="wp-kpi-desc">
                      {isEs
                        ? `Preguntas únicas dominadas en ${activeSpec.stateName.es}.`
                        : `Unique verified questions mastered for ${activeSpec.stateName.en}.`}
                    </p>
                    <div className="wp-mini-bars" aria-hidden="true">
                      <span style={{ width: `${masteryPct}%` }} />
                    </div>
                    <div className="wp-kpi-foot">
                      <strong className="wp-kpi-num">{masteredCount} / {totalQs}</strong>
                      <span className="wp-kpi-unit">{isEs ? 'preguntas' : 'questions'}</span>
                    </div>
                  </article>

                  {/* Card 2: Best Official Run + Mistake Bank */}
                  <article className="wp-card wp-kpi-card">
                    <div className="wp-kpi-top">
                      <span className="wp-kpi-icon is-coral" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
                      </span>
                      <span className="wp-kpi-tag mono">
                        {missedCount > 0
                          ? isEs ? `${missedCount} errores` : `${missedCount} missed`
                          : isEs ? 'Limpio' : 'Clean'}
                      </span>
                    </div>
                    <h3 className="wp-kpi-label">{isEs ? 'Mejor simulacro oficial' : 'Best Official Run'}</h3>
                    <p className="wp-kpi-desc">
                      {isEs
                        ? `Puntaje requerido en ${activeSpec.agencyAcronym}: ${activeSpec.passingScorePercent}%.`
                        : `${activeSpec.agencyAcronym} pass threshold: ${activeSpec.passingScorePercent}%.`}
                    </p>
                    <div className="wp-mini-bars is-coral" aria-hidden="true">
                      <span style={{ width: `${bestExam ? bestExam.scorePercent : 0}%` }} />
                    </div>
                    <div className="wp-kpi-foot">
                      <strong className="wp-kpi-num">{bestExam ? `${bestExam.scorePercent}%` : '—'}</strong>
                      <span className="wp-kpi-unit">
                        {bestExam
                          ? `${bestExam.correctCount}/${bestExam.totalQuestions}`
                          : isEs ? 'sin intentos' : 'no runs yet'}
                      </span>
                    </div>
                  </article>

                  {/* Card 3: Questions per Topic Vertical Bar Chart */}
                  <article className="wp-card wp-kpi-card">
                    <div className="wp-kpi-top">
                      <h3 className="wp-kpi-label" style={{ margin: 0 }}>
                        {isEs ? 'Preguntas por tema' : 'Questions per Topic'}
                      </h3>
                      <span className="wp-kpi-tag mono">{categoryBreakdown.length} {isEs ? 'temas' : 'topics'}</span>
                    </div>
                    <div className="wp-vbars">
                      {barCategories.map((b) => {
                        const pctH = Math.max(18, Math.round((b.total / maxBarTotal) * 100));
                        return (
                          <button
                            key={b.category}
                            type="button"
                            className="wp-vbar-col"
                            title={`${b.label}: ${b.total} Qs`}
                            onClick={() => void launchPermitOverlay('study', b.category, b.label)}
                          >
                            <span className="wp-vbar-count mono">{b.total}</span>
                            <span className="wp-vbar-track">
                              <span className="wp-vbar-fill" style={{ height: `${pctH}%` }} />
                            </span>
                            <span className="wp-vbar-lbl">{b.label.slice(0, 4)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                </section>

                {/* 3. BOTTOM 2-COLUMN ROW: TOPIC SIMULATORS + 20 STATES & TOOLS */}
                <section className="wp-bottom-2">
                  {/* Left: Topic Simulators List */}
                  <article className="wp-card wp-list-card">
                    <div className="wp-list-head">
                      <strong>{isEs ? 'Simuladores por tema del manual' : 'Topic Simulators'}</strong>
                      <span className="wp-list-cols">{isEs ? 'Banco · Dominio' : 'Bank · Mastery'}</span>
                    </div>
                    <div className="wp-topic-rows">
                      {categoryBreakdown.map((item) => {
                        const meta = TOPIC_VISUAL_META[item.category];
                        return (
                          <button
                            key={item.category}
                            type="button"
                            className="wp-topic-row"
                            onClick={() => void launchPermitOverlay('study', item.category, item.label)}
                          >
                            <div className="wp-topic-row-left">
                              <span
                                className="wp-topic-sq"
                                style={{ background: meta?.bg ?? '#ECFDF5', color: meta?.fg ?? '#0F6D5E' }}
                              >
                                <TopicIconSvg category={item.category} />
                              </span>
                              <div className="wp-topic-meta">
                                <strong>{item.label}</strong>
                                <span>{item.total} {isEs ? 'preguntas verificadas' : 'verified questions'}</span>
                              </div>
                            </div>
                            <div className="wp-topic-row-right">
                              <div className="wp-row-bar">
                                <span style={{ width: `${item.pct}%` }} />
                              </div>
                              <span className="wp-row-pct mono">{item.pct}%</span>
                              <span className="wp-row-go">{isEs ? 'Abrir →' : 'Start →'}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </article>

                  {/* Right: 20 Active States + Quick Interactive Tools */}
                  <div style={{ display: 'grid', gap: '18px', alignContent: 'start' }}>
                    <article className="wp-card wp-list-card">
                      <div className="wp-list-head">
                        <strong>{isEs ? '20 Estados Activos' : '20 Active States'}</strong>
                        <button type="button" className="wp-link-btn" onClick={() => setNavSection('map')}>
                          {isEs ? 'Ver mapa →' : 'Map →'}
                        </button>
                      </div>
                      <div className="wp-state-rows">
                        {states.map((st) => {
                          const isCur = st.slug === activeSpec.slug;
                          return (
                            <button
                              key={st.slug}
                              type="button"
                              className={`wp-state-row ${isCur ? 'is-active' : ''}`}
                              onClick={() => handleSelectState(st.slug)}
                            >
                              <span className="wp-state-dot mono">{st.stateCode}</span>
                              <span className="wp-state-info">
                                <strong>{st.stateName[locale]}</strong>
                                <span>{st.agencyAcronym} · {st.passingScorePercent}%</span>
                              </span>
                              <span className="wp-state-q mono">{st.questionIndex.length} Qs</span>
                            </button>
                          );
                        })}
                      </div>
                    </article>

                    <article className="wp-card wp-list-card">
                      <div className="wp-list-head">
                        <strong>{isEs ? 'Herramientas prácticas' : 'Hands-On Simulators'}</strong>
                        <span className="wp-list-cols">{activeSpec.agencyAcronym}</span>
                      </div>
                      <div style={{ display: 'grid', gap: '8px' }}>
                        <button type="button" className="wp-state-row" onClick={launchSignsOverlay}>
                          <span className="wp-state-dot">🛑</span>
                          <span className="wp-state-info">
                            <strong>{isEs ? 'Quiz de 45 Señales MUTCD' : '45 MUTCD Road Signs Quiz'}</strong>
                            <span>{signsMasteredCount}/{signs.length} {isEs ? 'dominadas' : 'mastered'}</span>
                          </span>
                          <span className="wp-state-q">→</span>
                        </button>
                        <button type="button" className="wp-state-row" onClick={() => setNavSection('lab')}>
                          <span className="wp-state-dot">🚦</span>
                          <span className="wp-state-info">
                            <strong>{isEs ? 'Laboratorio Vial (8 Escenarios)' : 'Road Scenario Lab (8 Sims)'}</strong>
                            <span>{labDoneCount}/8 {isEs ? 'completados' : 'completed'}</span>
                          </span>
                          <span className="wp-state-q">→</span>
                        </button>
                        <a href={`${stateBase}/${activeSpec.slug}/`} className="wp-state-row" style={{ textDecoration: 'none' }}>
                          <span className="wp-state-dot">📘</span>
                          <span className="wp-state-info">
                            <strong>{isEs ? `Guía completa de ${activeSpec.stateName.es}` : `Full ${activeSpec.stateName.en} Guide`}</strong>
                            <span>{isEs ? 'Manual .gov, reglas y FAQs' : 'Official .gov handbook & FAQs'}</span>
                          </span>
                          <span className="wp-state-q">↗</span>
                        </a>
                      </div>
                    </article>
                  </div>
                </section>
              </>
            )}

            {navSection === 'map' && (
              <section className="wp-card" style={{ padding: '22px' }}>
                <div className="wp-list-head" style={{ marginBottom: '16px' }}>
                  <div>
                    <strong style={{ fontSize: '1.1rem' }}>
                      {isEs ? 'Selecciona tu estado en el mapa oficial (20 estados)' : 'Pick your state on the U.S. map (20 states)'}
                    </strong>
                    <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--ink-2)' }}>
                      {isEs
                        ? 'Haz clic en cualquier estado resaltado para cargar su banco oficial y reglas en el panel.'
                        : 'Click any active state to load its verified .gov question bank and rules into your dashboard.'}
                    </p>
                  </div>
                </div>
                <InteractiveUsMap
                  locale={locale}
                  states={mapSummaries}
                  selectedSlug={activeSpec.slug}
                  onSelectState={(slug) => handleSelectState(slug, true)}
                  variant="dashboard"
                />
              </section>
            )}

            {navSection === 'lab' && (
              <section className="wp-card" style={{ padding: '22px' }}>
                <div className="wp-list-head" style={{ marginBottom: '16px' }}>
                  <strong>{isEs ? 'Laboratorio Vial Interactivo (8 escenarios)' : 'Interactive Road Scenario Lab (8 scenarios)'}</strong>
                  <a href={labPageHref} className="wp-link-btn">
                    {isEs ? 'Abrir página completa ↗' : 'Open full page ↗'}
                  </a>
                </div>
                <RoadScenarioLab locale={locale} />
              </section>
            )}

            {navSection === 'signs' && (
              <section className="wp-card" style={{ padding: '22px' }}>
                <div className="wp-list-head" style={{ marginBottom: '16px' }}>
                  <strong>{isEs ? 'Quiz de 45 Señales Oficiales FHWA MUTCD' : '45 Official FHWA MUTCD Road Signs Quiz'}</strong>
                  <a href={signsPageHref} className="wp-link-btn">
                    {isEs ? 'Ver catálogo completo ↗' : 'View full catalog ↗'}
                  </a>
                </div>
                <RoadSignsQuiz locale={locale} signs={signs} />
              </section>
            )}

            {navSection === 'rules' && (
              <section className="wp-card" style={{ padding: '22px' }}>
                <div className="wp-list-head" style={{ marginBottom: '16px' }}>
                  <div>
                    <strong style={{ fontSize: '1.1rem' }}>
                      {isEs
                        ? `Cifras y reglas clave del manual de ${activeSpec.stateName.es}`
                        : `Key handbook rules for ${activeSpec.stateName.en}`}
                    </strong>
                    <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: 'var(--ink-2)' }}>
                      {activeSpec.agencyName[locale]} ({activeSpec.agencyAcronym}) · {activeSpec.passingScoreLabel[locale]}
                    </p>
                  </div>
                  <a
                    href={activeSpec.officialHandbookUrl[locale]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wp-link-btn"
                  >
                    {isEs ? 'Manual .gov oficial ↗' : 'Official .gov handbook ↗'}
                  </a>
                </div>
                <div style={{ display: 'grid', gap: '12px' }}>
                  {activeSpec.keyRules.map((rule, idx) => (
                    <div key={idx} className="wp-rule-row">
                      <span className="wp-rule-num mono">{String(idx + 1).padStart(2, '0')}</span>
                      <div>
                        <strong style={{ display: 'block', marginBottom: '2px', fontSize: '0.94rem' }}>
                          {rule.topic[locale]}
                        </strong>
                        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-2)' }}>{rule.rule[locale]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {navSection === 'history' && (
              <section className="wp-card" style={{ padding: '22px' }}>
                <div className="wp-list-head" style={{ marginBottom: '16px' }}>
                  <strong style={{ fontSize: '1.08rem' }}>
                    {isEs
                      ? `Intentos guardados en ${activeSpec.stateName.es}`
                      : `Saved sessions for ${activeSpec.stateName.en}`}
                  </strong>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => resetStateProgress(activeSpec.slug)}
                  >
                    {isEs ? 'Reiniciar progreso' : 'Reset state progress'}
                  </button>
                </div>

                {progress.scores.length === 0 ? (
                  <p style={{ margin: 0, color: 'var(--ink-2)' }}>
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
                            <td className="mono">{s.correctCount}/{s.totalQuestions}</td>
                            <td className="mono">{s.scorePercent}%</td>
                            <td style={{ fontWeight: 700, color: s.passed ? 'var(--correct-text)' : 'var(--wrong-text)' }}>
                              {s.passed ? (isEs ? 'Aprobado' : 'Passed') : isEs ? 'No aprobado' : 'Below pass'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}
          </main>
        </div>
      </div>

      {/* FOCUS OVERLAY SIMULATOR MODAL */}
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
