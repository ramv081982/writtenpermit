import React, { useEffect, useMemo, useState } from 'react';
import type { Locale, PermitQuestion, QuestionCategory, RoadSignItem, StateExamSpec } from '../types/permit';
import { CATEGORY_LABELS } from '../lib/i18n';
import {
  getSavedActiveState,
  getStateProgress,
  resetStateProgress,
  setSavedActiveState,
  type StateProgressSnapshot,
} from '../lib/progressStore';
import PermitSimulator from './PermitSimulator';
import RoadSignsQuiz from './RoadSignsQuiz';
import RoadSignSvg from './RoadSignSvg';

interface StudyDashboardProps {
  readonly locale: Locale;
  readonly states: readonly StateExamSpec[];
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
  const [tab, setTab] = useState<'modules' | 'rules' | 'history'>('modules');
  const [progress, setProgress] = useState<StateProgressSnapshot>({
    masteredIds: [],
    missedIds: [],
    scores: [],
    signsMasteredIds: [],
  });
  const [overlay, setOverlay] = useState<OverlaySession | null>(null);

  const activeSpec = useMemo(
    () => states.find((s) => s.slug === activeSlug) ?? states[0],
    [states, activeSlug]
  );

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
    }
    refresh();
    window.addEventListener('permitcommons:progress-updated', refresh);
    return () => window.removeEventListener('permitcommons:progress-updated', refresh);
  }, [activeSpec]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.body.style.overflow = overlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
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
  const masteredCount = activeSpec.questions.filter((q) => masteredSet.has(q.id)).length;
  const masteryPct = Math.round((masteredCount / Math.max(1, activeSpec.questions.length)) * 100);
  const missedQuestions = activeSpec.questions.filter((q) => missedSet.has(q.id));
  const examScores = progress.scores.filter((s) => s.mode === 'exam');
  const bestExam = examScores.reduce<(typeof examScores)[number] | null>(
    (best, cur) => (!best || cur.scorePercent > best.scorePercent ? cur : best),
    null
  );

  const topicCards = useMemo(() => {
    const map = new Map<QuestionCategory, { total: number; mastered: number }>();
    for (const q of activeSpec.questions) {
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

  function openExamPreset(presetId: string, label: string) {
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-exam-${presetId}-${Date.now()}`,
      title: label,
      mode: 'exam',
      category: 'all',
      presetId,
    });
  }

  function openTopicQuiz(category: QuestionCategory) {
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-topic-${category}-${Date.now()}`,
      title: `${CATEGORY_LABELS[category][locale]} (${activeSpec.stateName[locale]})`,
      mode: 'study',
      category,
    });
  }

  function openMistakeBank() {
    if (missedQuestions.length === 0) return;
    setOverlay({
      kind: 'permit',
      key: `${activeSpec.slug}-missed-${Date.now()}`,
      title: isEs
        ? `Banco de errores (${missedQuestions.length} pendientes)`
        : `Mistake bank (${missedQuestions.length} to clear)`,
      mode: 'study',
      category: 'all',
      subset: missedQuestions,
    });
  }

  return (
    <div className="dash-shell">
      {/* Layer 1: Elevated Top Band with 10-State Switcher */}
      <section className="dash-band">
        <div className="container">
          <div className="dash-state-bar" role="tablist" aria-label={isEs ? 'Elegir estado' : 'Choose state'}>
            {states.map((st) => {
              const active = st.slug === activeSpec.slug;
              return (
                <button
                  key={st.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`dash-state-pill ${active ? 'is-active' : ''}`}
                  onClick={() => selectState(st.slug)}
                >
                  <span className="dash-pill-code">{st.stateCode}</span>
                  <span>{st.stateName[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="dash-band-main">
            <div>
              <span className="dash-agency-tag">
                {activeSpec.agencyAcronym} · {activeSpec.passingScoreLabel[locale]}
              </span>
              <h1 className="dash-title">
                {isEs
                  ? `Panel de estudio: ${activeSpec.stateName.es}`
                  : `${activeSpec.stateName.en} Study Dashboard`}
              </h1>
              <p className="dash-subtitle">{activeSpec.summary[locale]}</p>
            </div>

            <div className="dash-band-actions">
              <button
                type="button"
                className="btn btn-light-solid"
                onClick={() =>
                  openExamPreset(
                    activeSpec.examPresets[0].id,
                    activeSpec.examPresets[0].label[locale]
                  )
                }
              >
                {isEs ? 'Iniciar examen oficial' : 'Launch official exam'} →
              </button>
              <a href={`${stateBase}/${activeSpec.slug}/`} className="dash-direct-link">
                {isEs ? 'Abrir página completa del estado' : 'Open full state guide'} ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Layer 2: Overlapping Floating KPI Cards */}
      <div className="container dash-kpi-overlap">
        <div className="dash-kpi-grid">
          <div className="dash-kpi-card">
            <span className="dash-kpi-label">{isEs ? 'Dominio del banco' : 'Bank mastery'}</span>
            <strong className="dash-kpi-val">
              {masteredCount} / {activeSpec.questions.length}
            </strong>
            <div className="progress-track" style={{ margin: '8px 0 4px' }}>
              <div className="progress-fill" style={{ width: `${masteryPct}%` }} />
            </div>
            <span className="dash-kpi-sub">{masteryPct}% {isEs ? 'respondidas bien' : 'answered right'}</span>
          </div>

          <div className="dash-kpi-card">
            <span className="dash-kpi-label">{isEs ? 'Mejor simulacro oficial' : 'Best official exam'}</span>
            <strong className="dash-kpi-val">
              {bestExam ? `${bestExam.scorePercent}%` : '—'}
            </strong>
            <span
              className="dash-kpi-sub"
              style={{
                color: bestExam
                  ? bestExam.passed
                    ? 'var(--correct-text)'
                    : 'var(--wrong-text)'
                  : 'var(--ink-muted)',
                fontWeight: bestExam ? 600 : 400,
              }}
            >
              {bestExam
                ? `${bestExam.correctCount}/${bestExam.totalQuestions} · ${
                    bestExam.passed ? (isEs ? 'Aprobado' : 'Passed') : (isEs ? 'Aún bajo el mínimo' : 'Below pass mark')
                  }`
                : isEs
                  ? 'Sin intentos oficiales aún'
                  : 'No official attempts yet'}
            </span>
          </div>

          <div className="dash-kpi-card">
            <span className="dash-kpi-label">{isEs ? 'Banco de errores' : 'Mistake bank'}</span>
            <strong className="dash-kpi-val">{missedQuestions.length}</strong>
            {missedQuestions.length > 0 ? (
              <button
                type="button"
                className="inline-lang-toggle"
                style={{ marginTop: '4px', alignSelf: 'flex-start' }}
                onClick={openMistakeBank}
              >
                {isEs ? 'Repasar errores →' : 'Clear mistakes →'}
              </button>
            ) : (
              <span className="dash-kpi-sub">{isEs ? '0 errores pendientes' : '0 pending mistakes'}</span>
            )}
          </div>

          <div className="dash-kpi-card">
            <span className="dash-kpi-label">{isEs ? 'Señales MUTCD' : 'MUTCD road signs'}</span>
            <strong className="dash-kpi-val">
              {progress.signsMasteredIds.length} / {signs.length}
            </strong>
            <button
              type="button"
              className="inline-lang-toggle"
              style={{ marginTop: '4px', alignSelf: 'flex-start' }}
              onClick={() => setOverlay({ kind: 'signs', key: `signs-${Date.now()}` })}
            >
              {isEs ? 'Practicar señales →' : 'Practice signs →'}
            </button>
          </div>
        </div>
      </div>

      {/* Layer 3: Workspace Tabs & Module Cards */}
      <section className="container dash-workspace">
        <div className="dash-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'modules'}
            className={`dash-tab ${tab === 'modules' ? 'is-active' : ''}`}
            onClick={() => setTab('modules')}
          >
            {isEs ? 'Quizzes y Simuladores' : 'Quizzes & Simulators'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'rules'}
            className={`dash-tab ${tab === 'rules' ? 'is-active' : ''}`}
            onClick={() => setTab('rules')}
          >
            {isEs ? 'Cifras clave del manual' : 'Key manual rules'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'history'}
            className={`dash-tab ${tab === 'history' ? 'is-active' : ''}`}
            onClick={() => setTab('history')}
          >
            {isEs ? `Historial (${progress.scores.length})` : `History (${progress.scores.length})`}
          </button>
        </div>

        {tab === 'modules' && (
          <div style={{ display: 'grid', gap: '28px' }}>
            {/* Official Exam Presets */}
            <div>
              <h2 className="dash-sec-heading">
                {isEs ? '1. Simuladores de examen oficial' : '1. Official exam simulators'}
              </h2>
              <div className="grid-2">
                {activeSpec.examPresets.map((preset) => (
                  <article key={preset.id} className="dash-module-card is-featured">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                        <span className="badge badge-forest">{activeSpec.agencyAcronym}</span>
                        <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {isEs ? `Aprueba con ${preset.minCorrect}/${preset.totalQuestions}` : `Pass: ${preset.minCorrect}/${preset.totalQuestions}`}
                        </span>
                      </div>
                      <h3 style={{ marginBottom: '6px' }}>{preset.label[locale]}</h3>
                      <p style={{ fontSize: '0.88rem', margin: 0 }}>
                        {isEs
                          ? 'Sin pistas durante la prueba. Se abre en capa superpuesta sobre este panel o en su propia URL.'
                          : 'No hints until graded. Opens in a clean focus overlay on top of your dashboard or on its own URL.'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        type="button"
                        className="btn btn-dark btn-sm"
                        onClick={() => openExamPreset(preset.id, preset.label[locale])}
                      >
                        {isEs ? 'Abrir en superposición' : 'Open in overlay'}
                      </button>
                      <a
                        href={`${stateBase}/${activeSpec.slug}/?mode=exam&preset=${preset.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        {isEs ? 'Ir al simulador' : 'Go to simulator URL'} →
                      </a>
                    </div>
                  </article>
                ))}

                {/* Mistake Bank + Visual Signs Utility Cards */}
                <article className="dash-module-card">
                  <div>
                    <span className="badge badge-amber" style={{ marginBottom: '8px' }}>
                      {isEs ? 'Repaso inteligente' : 'Targeted review'}
                    </span>
                    <h3 style={{ marginBottom: '6px' }}>
                      {isEs ? 'Banco personal de errores' : 'Personal mistake bank'} ({missedQuestions.length})
                    </h3>
                    <p style={{ fontSize: '0.88rem', margin: 0 }}>
                      {missedQuestions.length > 0
                        ? isEs
                          ? `Tienes ${missedQuestions.length} ${missedQuestions.length === 1 ? 'pregunta pendiente' : 'preguntas pendientes'} en ${activeSpec.stateName.es}. Al responder bien se limpia del contador.`
                          : `You have ${missedQuestions.length} ${missedQuestions.length === 1 ? 'missed question' : 'missed questions'} in ${activeSpec.stateName.en}. Answering right clears it automatically.`
                        : isEs
                          ? 'Cada pregunta que falles en estudio o examen aparecerá aquí automáticamente para que la domines.'
                          : 'Any question you miss in study or exam sessions lands here automatically until you master it.'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={missedQuestions.length === 0}
                      onClick={openMistakeBank}
                    >
                      {isEs ? 'Practicar mis errores' : 'Practice missed questions'}
                    </button>
                    {missedQuestions.length > 0 && (
                      <a href={`${stateBase}/${activeSpec.slug}/?mode=missed`} className="btn btn-outline btn-sm">
                        {isEs ? 'Abrir en página' : 'Open page'} →
                      </a>
                    )}
                  </div>
                </article>
              </div>
            </div>

            {/* Topic Quizzes */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                <h2 className="dash-sec-heading" style={{ margin: 0 }}>
                  {isEs ? '2. Quizzes por tema del manual' : '2. Topic quizzes from the manual'}
                </h2>
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {isEs ? 'Retroalimentación inmediata + cita oficial .gov' : 'Instant rationale + official .gov citation'}
                </span>
              </div>

              <div className="grid-3">
                {topicCards.map((item) => (
                  <article key={item.category} className="dash-module-card">
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                        <span>{item.total} {isEs ? 'preguntas' : 'questions'}</span>
                        <span className="mono">{item.mastered}/{item.total}</span>
                      </div>
                      <h3 style={{ fontSize: '1.02rem', marginBottom: '10px' }}>
                        {CATEGORY_LABELS[item.category][locale]}
                      </h3>
                      <div className="progress-track" style={{ margin: 0 }}>
                        <div className="progress-fill" style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openTopicQuiz(item.category)}
                      >
                        {isEs ? 'Practicar tema' : 'Start quiz'}
                      </button>
                      <a
                        href={`${stateBase}/${activeSpec.slug}/?mode=study&topic=${item.category}`}
                        style={{ fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none' }}
                      >
                        URL ↗
                      </a>
                    </div>
                  </article>
                ))}

                {/* Dedicated Visual Signs Drill Card */}
                <article className="dash-module-card">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="badge badge-forest">MUTCD</span>
                      <div style={{ display: 'flex', gap: '6px' }} aria-hidden="true">
                        <RoadSignSvg code="stop" size={26} />
                        <RoadSignSvg code="yield" size={26} />
                        <RoadSignSvg code="railroad-crossbuck" size={26} />
                      </div>
                    </div>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: '6px' }}>
                      {isEs ? `Quiz visual de ${signs.length} señales` : `Visual ${signs.length}-sign drill`}
                    </h3>
                    <p style={{ fontSize: '0.84rem', margin: 0 }}>
                      {isEs ? 'Formas, colores y significado federal.' : 'Shapes, colors, and federal meanings.'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setOverlay({ kind: 'signs', key: `signs-${Date.now()}` })}
                    >
                      {isEs ? 'Abrir quiz visual' : 'Open signs quiz'}
                    </button>
                    <a href={signsPageHref} style={{ fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none' }}>
                      {isEs ? 'Tabla ↗' : 'Chart ↗'}
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        )}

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

            <div className="panel" style={{ padding: '16px 20px', background: 'var(--marker-soft)', borderColor: 'var(--warn-border)' }}>
              <strong style={{ color: 'var(--ink)' }}>{isEs ? 'Idioma oficial:' : 'Official language policy:'}</strong>{' '}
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
                      <td><strong>{item.topic[locale]}</strong></td>
                      <td>{item.rule[locale]}</td>
                      <td><code>{item.section}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p style={{ fontSize: '0.9rem', margin: 0 }}>
              {isEs ? 'Manual oficial:' : 'Official handbook:'}{' '}
              <a href={activeSpec.officialHandbookUrl[locale]} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                {activeSpec.officialHandbookLabel[locale]}
              </a>
            </p>
          </div>
        )}

        {tab === 'history' && (
          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
                {isEs ? `Intentos guardados en ${activeSpec.stateName.es}` : `Saved sessions for ${activeSpec.stateName.en}`}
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
                        <td>{s.mode === 'exam' ? (isEs ? 'Examen oficial' : 'Official exam') : (isEs ? 'Estudio' : 'Study')}</td>
                        <td className="mono">{s.correctCount}/{s.totalQuestions}</td>
                        <td className="mono">{s.scorePercent}%</td>
                        <td style={{ fontWeight: 600, color: s.passed ? 'var(--correct-text)' : 'var(--wrong-text)' }}>
                          {s.passed ? (isEs ? 'Aprobado' : 'Passed') : (isEs ? 'No aprobado' : 'Below pass')}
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

      {/* Layer 4: Focus Overlay Modal over Dashboard */}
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
              <PermitSimulator
                key={overlay.key}
                stateSlug={activeSpec.slug}
                stateName={activeSpec.stateName[locale]}
                locale={locale}
                passingScorePercent={activeSpec.passingScorePercent}
                officialQuestionCount={activeSpec.officialQuestionCount}
                examPresets={activeSpec.examPresets}
                contactEmail={contactEmail}
                donationHref={donationHref}
                questions={activeSpec.questions}
                initialMode={overlay.mode}
                initialCategory={overlay.category}
                initialPresetId={overlay.presetId}
                initialSubset={overlay.subset}
                inOverlay
                overlayTitle={overlay.title}
                onCloseOverlay={() => setOverlay(null)}
              />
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
