import React, { useEffect, useMemo, useState } from 'react';
import type { ExamPreset, Locale, PermitQuestion } from '../types/permit';
import { CATEGORY_LABELS } from '../lib/i18n';
import { evaluateSimulation, shuffleItems } from '../lib/simulatorEngine';
import {
  getStateProgress,
  recordBatchOutcomes,
  recordQuestionOutcome,
  type SavedScore,
} from '../lib/progressStore';
import RoadSignSvg from './RoadSignSvg';

interface PermitSimulatorProps {
  readonly stateSlug: string;
  readonly stateName: string;
  readonly stateCode?: string;
  readonly agencyAcronym?: string;
  readonly locale: Locale;
  readonly passingScorePercent: number;
  readonly officialQuestionCount: number;
  readonly examPresets: readonly ExamPreset[];
  readonly contactEmail: string;
  readonly donationHref: string;
  readonly questions: readonly PermitQuestion[];
  readonly initialMode?: 'study' | 'exam';
  readonly initialCategory?: string;
  readonly initialPresetId?: string;
  readonly initialSubset?: readonly PermitQuestion[];
  readonly inOverlay?: boolean;
  readonly overlayTitle?: string;
  readonly onCloseOverlay?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function PermitSimulator({
  stateSlug,
  stateName,
  stateCode,
  agencyAcronym,
  locale,
  passingScorePercent,
  officialQuestionCount,
  examPresets,
  contactEmail,
  donationHref,
  questions,
  initialMode = 'study',
  initialCategory = 'all',
  initialPresetId,
  initialSubset,
  inOverlay = false,
  overlayTitle,
  onCloseOverlay,
}: PermitSimulatorProps) {
  const isEs = locale === 'es';

  const categories = useMemo(() => {
    return Array.from(new Set(questions.map((q) => q.category)));
  }, [questions]);

  function drawPresetPool(preset: ExamPreset): PermitQuestion[] {
    if (preset.signsCount && preset.signsCount > 0) {
      const signPool = shuffleItems(questions.filter((q) => q.category === 'signs'));
      const lawPool = shuffleItems(questions.filter((q) => q.category !== 'signs'));
      const pickedSigns = signPool.slice(0, preset.signsCount);
      const pickedLaws = lawPool.slice(0, Math.max(0, preset.totalQuestions - pickedSigns.length));
      return [...pickedLaws, ...pickedSigns];
    }
    const shuffled = shuffleItems(questions);
    return shuffled.slice(0, Math.min(preset.totalQuestions, shuffled.length));
  }

  const defaultPreset = examPresets.find((p) => p.id === initialPresetId) ?? examPresets[0];

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(defaultPreset?.id ?? 'full');
  const [mode, setMode] = useState<'study' | 'exam'>(initialMode);
  const [viewLocale, setViewLocale] = useState<Locale>(locale);
  const [activeQuestions, setActiveQuestions] = useState<readonly PermitQuestion[]>(() => {
    if (initialSubset && initialSubset.length > 0) return initialSubset;
    if (initialMode === 'exam' && defaultPreset) return drawPresetPool(defaultPreset);
    if (initialCategory !== 'all') return questions.filter((q) => q.category === initialCategory);
    return questions;
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [history, setHistory] = useState<readonly SavedScore[]>([]);

  useEffect(() => {
    const snap = getStateProgress(stateSlug);
    setHistory(snap.scores.slice(0, 5));

    if (!inOverlay && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const qMode = params.get('mode');
      const qPreset = params.get('preset');
      const qTopic = params.get('topic');

      if (qMode === 'exam') {
        const targetPreset = examPresets.find((p) => p.id === qPreset) ?? examPresets[0];
        if (targetPreset) {
          setMode('exam');
          setSelectedCategory('all');
          setSelectedPresetId(targetPreset.id);
          setActiveQuestions(drawPresetPool(targetPreset));
        }
      } else if (qMode === 'missed') {
        const missedSet = new Set(snap.missedIds);
        const missedPool = questions.filter((q) => missedSet.has(q.id));
        if (missedPool.length > 0) {
          setMode('study');
          setActiveQuestions(missedPool);
        }
      } else if (qTopic && categories.includes(qTopic as PermitQuestion['category'])) {
        setMode('study');
        setSelectedCategory(qTopic);
        setActiveQuestions(questions.filter((q) => q.category === qTopic));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateSlug]);

  const activePreset = examPresets.find((p) => p.id === selectedPresetId);
  const presetMatches = Boolean(activePreset && mode === 'exam' && activeQuestions.length === activePreset.totalQuestions);
  const minCorrectOverride = presetMatches && activePreset ? activePreset.minCorrect : undefined;
  const minSignsCorrect = presetMatches && activePreset ? activePreset.minSignsCorrect : undefined;
  const minLawsCorrect = presetMatches && activePreset ? activePreset.minLawsCorrect : undefined;
  const effectivePassPercent =
    presetMatches && activePreset
      ? Math.round((activePreset.minCorrect / activePreset.totalQuestions) * 100)
      : passingScorePercent;

  const currentQuestion = activeQuestions[currentIndex];
  const evaluation = useMemo(
    () =>
      evaluateSimulation(activeQuestions, answers, effectivePassPercent, {
        minCorrectOverride,
        minSignsCorrect,
        minLawsCorrect,
      }),
    [activeQuestions, answers, effectivePassPercent, minCorrectOverride, minSignsCorrect, minLawsCorrect]
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && inOverlay && onCloseOverlay) {
        onCloseOverlay();
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (!submitted && ['1', '2', '3', '4'].includes(e.key) && currentQuestion) {
        const idx = Number(e.key) - 1;
        if (!(mode === 'study' && typeof answers[currentQuestion.id] === 'number')) {
          selectOption(idx);
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestions.length, answers, currentQuestion, mode, submitted, inOverlay, onCloseOverlay]);

  function startSession(
    nextCategory: string,
    nextMode: 'study' | 'exam',
    options?: { shuffle?: boolean; subset?: readonly PermitQuestion[]; presetId?: string }
  ) {
    const presetToUse = options?.presetId ? examPresets.find((p) => p.id === options.presetId) : undefined;
    let finalPool: readonly PermitQuestion[];

    if (options?.subset) {
      finalPool = options.subset;
    } else if (presetToUse) {
      finalPool = drawPresetPool(presetToUse);
      setSelectedPresetId(presetToUse.id);
    } else {
      const basePool =
        nextCategory === 'all' ? questions : questions.filter((q) => q.category === nextCategory);
      finalPool = options?.shuffle ? shuffleItems(basePool) : basePool;
    }

    setSelectedCategory(nextCategory);
    setMode(nextMode);
    setActiveQuestions(finalPool);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSubmitted(false);
    setShowReview(false);
  }

  function selectOption(optionIdx: number) {
    if (!currentQuestion || submitted) return;
    if (mode === 'study' && typeof answers[currentQuestion.id] === 'number') return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    if (mode === 'study') {
      recordQuestionOutcome(stateSlug, currentQuestion.id, optionIdx === currentQuestion.correctIndex);
    }
  }

  function toggleFlag() {
    if (!currentQuestion) return;
    setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }));
  }

  function finishExam() {
    const finalEval = evaluateSimulation(activeQuestions, answers, effectivePassPercent, {
      minCorrectOverride,
      minSignsCorrect,
      minLawsCorrect,
    });
    setSubmitted(true);
    const entry: SavedScore = {
      dateIso: new Date().toISOString(),
      mode,
      scorePercent: finalEval.scorePercent,
      correctCount: finalEval.correctCount,
      totalQuestions: finalEval.totalQuestions,
      passed: finalEval.passed,
    };
    const outcomes = activeQuestions.map((q) => ({
      id: q.id,
      isCorrect: answers[q.id] === q.correctIndex,
    }));
    const nextScores = recordBatchOutcomes(stateSlug, outcomes, entry);
    setHistory(nextScores.slice(0, 5));

    if (!inOverlay) {
      window.requestAnimationFrame(() => {
        document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function practiceMissed() {
    const missedSet = new Set(evaluation.missedIds);
    const missed = activeQuestions.filter((q) => missedSet.has(q.id));
    if (missed.length > 0) {
      startSession(selectedCategory, 'study', { subset: missed });
    }
  }

  function buildReportUrl(q: PermitQuestion): string {
    const subject = isEs
      ? `[WrittenPermit] Reporte de regla (${stateName} / ${q.id})`
      : `[WrittenPermit] Rule report (${stateName} / ${q.id})`;
    const body = isEs
      ? `Estado: ${stateName}\nID pregunta: ${q.id}\nSección citada: ${q.manualSection.es} (${q.manualYear})\nQué debería corregirse:\n`
      : `State: ${stateName}\nQuestion ID: ${q.id}\nCited section: ${q.manualSection.en} (${q.manualYear})\nWhat should be updated:\n`;
    return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const picked = currentQuestion ? answers[currentQuestion.id] : undefined;
  const showExplanation =
    Boolean(currentQuestion) && (submitted || (mode === 'study' && typeof picked === 'number'));
  const answeredPct = Math.round((evaluation.answeredCount / Math.max(1, activeQuestions.length)) * 100);
  const progressBarPct = Math.max(
    6,
    Math.round(((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100)
  );
  const PromptHeading = inOverlay ? 'h3' : 'h2';

  return (
    <div id="simulator" aria-label={isEs ? `Simulador de ${stateName}` : `${stateName} practice simulator`}>
      {inOverlay && (
        <>
          <div className="sim-overlay-progress-track" aria-hidden="true">
            <div className="sim-overlay-progress-fill" style={{ width: `${progressBarPct}%` }} />
          </div>
          <div className="overlay-sim-head">
            <div className="overlay-sim-title-row">
              <span className="badge badge-emerald mono">
                {stateCode && agencyAcronym ? `${stateCode} · ${agencyAcronym}` : stateName}
              </span>
              <h2 style={{ margin: 0, fontSize: '1.14rem' }}>
                {overlayTitle ?? (mode === 'exam' ? (isEs ? 'Simulador de Examen Oficial' : 'Official Exam Simulator') : (isEs ? 'Práctica guiada' : 'Study Session'))}
              </h2>
            </div>
            {onCloseOverlay && (
              <button type="button" className="btn btn-outline btn-sm sim-close-pill" onClick={onCloseOverlay}>
                ✕ {isEs ? 'Volver al panel' : 'Back to dashboard'}
              </button>
            )}
          </div>
        </>
      )}

      <div className={`panel sim-toolbar ${inOverlay ? 'is-compact-overlay' : ''}`}>
        <div className="sim-toolbar-left">
          <div className="sim-select-wrap">
            <label htmlFor="sim-category" className="sr-only">
              {isEs ? 'Filtrar tema' : 'Topic filter'}
            </label>
            <select
              id="sim-category"
              className="field-select sim-pill-select"
              value={selectedCategory}
              onChange={(e) => startSession(e.target.value, 'study')}
            >
              <option value="all">
                {isEs ? `Todas las preguntas (${questions.length})` : `All questions (${questions.length})`}
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat][locale]}
                </option>
              ))}
            </select>
          </div>

          <div className="sim-seg-group" role="group" aria-label={isEs ? 'Modo de sesión' : 'Session mode'}>
            <button
              type="button"
              className={`sim-seg-btn ${mode === 'study' ? 'is-active' : ''}`}
              onClick={() => startSession(selectedCategory, 'study')}
            >
              {isEs ? 'Modo estudio' : 'Study mode'}
            </button>
            <button
              type="button"
              className={`sim-seg-btn ${mode === 'exam' ? 'is-active' : ''}`}
              onClick={() => startSession('all', 'exam', { presetId: selectedPresetId })}
            >
              {isEs ? 'Examen oficial' : 'Official exam'}
            </button>
          </div>

          {!inOverlay && examPresets.length > 0 && (
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {examPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={selectedPresetId === preset.id && mode === 'exam' ? 'btn btn-dark btn-sm' : 'btn btn-outline btn-sm'}
                  onClick={() => startSession('all', 'exam', { presetId: preset.id })}
                >
                  {preset.label[locale]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="sim-toolbar-right">
          <span className="sim-counter-text mono">
            {isEs ? 'Respondidas' : 'Answered'}: {evaluation.answeredCount} / {activeQuestions.length}
          </span>
          <span className="sim-q-pill mono">
            {isEs ? `Pregunta ${currentIndex + 1} de ${activeQuestions.length}` : `Question ${currentIndex + 1} of ${activeQuestions.length}`}
          </span>
          {!inOverlay && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                mode === 'exam' && selectedCategory === 'all' && activePreset
                  ? startSession('all', 'exam', { presetId: activePreset.id })
                  : startSession(selectedCategory, mode, { shuffle: true })
              }
            >
              {isEs ? 'Mezclar' : 'Shuffle'}
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <div
          className="panel"
          style={{
            marginBottom: '20px',
            background: evaluation.passed ? 'var(--correct-bg)' : 'var(--wrong-bg)',
            borderColor: evaluation.passed ? 'var(--correct-border)' : 'var(--wrong-border)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: '6px', color: evaluation.passed ? 'var(--correct-text)' : 'var(--wrong-text)' }}>
                {evaluation.passed
                  ? isEs ? 'Puntaje aprobatorio alcanzado' : 'Passing score achieved'
                  : isEs ? 'Debajo del mínimo requerido' : 'Below passing threshold'}{' '}
                ({evaluation.scorePercent}%)
              </h2>
              <p style={{ margin: 0, color: 'var(--ink-primary)' }}>
                {isEs
                  ? `Acertaste ${evaluation.correctCount} de ${evaluation.totalQuestions} preguntas. Mínimo requerido: ${
                      typeof minCorrectOverride === 'number'
                        ? `${minCorrectOverride}/${evaluation.totalQuestions} (máx. ${evaluation.totalQuestions - minCorrectOverride} fallos)`
                        : `${effectivePassPercent}%`
                    } en ${stateName}.`
                  : `You answered ${evaluation.correctCount} of ${evaluation.totalQuestions} correctly. Official ${stateName} pass mark: ${
                      typeof minCorrectOverride === 'number'
                        ? `${minCorrectOverride}/${evaluation.totalQuestions} (max ${evaluation.totalQuestions - minCorrectOverride} misses)`
                        : `${effectivePassPercent}%`
                    }.`}
              </p>
              {evaluation.failedSectionRule === 'signs' && typeof minSignsCorrect === 'number' && (
                <p style={{ margin: '6px 0 0', fontWeight: 600, color: 'var(--wrong-text)', fontSize: '0.9rem' }}>
                  {isEs
                    ? `Nota de sección: obtuviste ${evaluation.signsCorrectCount}/${evaluation.signsTotalCount} en señales, pero ${stateName} exige al menos ${minSignsCorrect}/${evaluation.signsTotalCount} para aprobar.`
                    : `Section requirement: you scored ${evaluation.signsCorrectCount}/${evaluation.signsTotalCount} on road signs, and ${stateName} requires at least ${minSignsCorrect}/${evaluation.signsTotalCount}.`}
                </p>
              )}
              {evaluation.failedSectionRule === 'laws' && typeof minLawsCorrect === 'number' && (
                <p style={{ margin: '6px 0 0', fontWeight: 600, color: 'var(--wrong-text)', fontSize: '0.9rem' }}>
                  {isEs
                    ? `Nota de sección: obtuviste ${evaluation.lawsCorrectCount}/${evaluation.lawsTotalCount} en reglas viales, pero ${stateName} exige al menos ${minLawsCorrect}/${evaluation.lawsTotalCount} en cada mitad.`
                    : `Section requirement: you scored ${evaluation.lawsCorrectCount}/${evaluation.lawsTotalCount} on road rules, and ${stateName} requires at least ${minLawsCorrect}/${evaluation.lawsTotalCount} on each section.`}
                </p>
              )}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {evaluation.missedIds.length > 0 && (
                <button type="button" className="btn btn-primary btn-sm" onClick={practiceMissed}>
                  {isEs
                    ? `Repasar ${evaluation.missedIds.length} fallos`
                    : `Review ${evaluation.missedIds.length} missed`}
                </button>
              )}
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setShowReview((v) => !v)}>
                {showReview
                  ? isEs ? 'Ocultar respuestas' : 'Hide answer sheet'
                  : isEs ? 'Ver respuestas y citas' : 'View answer sheet & citations'}
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  mode === 'exam' && selectedCategory === 'all' && activePreset
                    ? startSession('all', 'exam', { presetId: activePreset.id })
                    : startSession(selectedCategory, mode)
                }
              >
                {isEs ? 'Reintentar' : 'Retake'}
              </button>
            </div>
          </div>

          <div className="grid-2" style={{ gap: '10px', marginTop: '18px' }}>
            {evaluation.byCategory.map((cat) => (
              <div key={cat.category} style={{ background: '#fff', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 600, marginBottom: '5px' }}>
                  <span>{CATEGORY_LABELS[cat.category][locale]}</span>
                  <span>{cat.correct}/{cat.total} ({cat.percent}%)</span>
                </div>
                <div className="progress-track" style={{ margin: 0 }}>
                  <div
                    className="progress-fill"
                    style={{
                      width: `${cat.percent}%`,
                      background: cat.percent >= effectivePassPercent ? 'var(--correct-text)' : 'var(--wrong-text)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(20, 20, 19, 0.1)', fontSize: '0.88rem', color: 'var(--ink-primary)' }}>
            {isEs ? '¿Te sirvió practicar gratis?' : 'Did this free practice test help?'}{' '}
            <a href={donationHref} style={{ fontWeight: 600 }}>
              {isEs ? 'Apoyar el proyecto (opcional)' : 'Support WrittenPermit (optional)'}
            </a>
          </div>

          {showReview && (
            <div style={{ marginTop: '18px', display: 'grid', gap: '10px' }}>
              {activeQuestions.map((q, idx) => {
                const chosen = answers[q.id];
                const ok = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    style={{
                      background: '#fff',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      border: `1px solid ${ok ? 'var(--correct-border)' : 'var(--wrong-border)'}`,
                    }}
                  >
                    <p style={{ margin: '0 0 4px', fontWeight: 700, color: 'var(--ink-primary)', fontSize: '0.92rem' }}>
                      {idx + 1}. {q.prompt[locale]}
                    </p>
                    {q.signCode && (
                      <div style={{ margin: '6px 0 8px' }}>
                        <RoadSignSvg code={q.signCode} size={88} />
                      </div>
                    )}
                    <p style={{ margin: '0 0 4px', fontSize: '0.86rem', color: ok ? 'var(--correct-text)' : 'var(--wrong-text)' }}>
                      {isEs ? 'Tu respuesta' : 'Your answer'}:{' '}
                      {typeof chosen === 'number' ? `${LETTERS[chosen]}: ${q.options[locale][chosen]}` : isEs ? 'Sin responder' : 'Unanswered'}{' '}
                      | {isEs ? 'Correcta' : 'Correct'}: {LETTERS[q.correctIndex]}; {q.options[locale][q.correctIndex]}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      {q.explanation[locale]}{' '}
                      <a href={q.sourceUrl[locale]} target="_blank" rel="noopener noreferrer">
                        [{q.manualSection[locale]}, {q.manualYear}]
                      </a>
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {currentQuestion && (
        <div className="sim-layout">
          <div className="panel sim-question-card">
            {!inOverlay && (
              <div className="progress-track" aria-hidden="true">
                <div
                  className="progress-fill"
                  style={{ width: `${progressBarPct}%` }}
                />
              </div>
            )}

            <div className="sim-q-meta-bar">
              <span className="badge badge-emerald mono" style={{ textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                {CATEGORY_LABELS[currentQuestion.category][locale]} · {currentQuestion.manualSection[locale]}
              </span>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="sim-pill-lang"
                  onClick={() => setViewLocale((prev) => (prev === 'es' ? 'en' : 'es'))}
                >
                  <span aria-hidden="true">文A</span>
                  <span>
                    {isEs
                      ? viewLocale === 'es' ? 'Ver en inglés' : 'Ver en español'
                      : viewLocale === 'en' ? 'Ver en español' : 'See in English'}
                  </span>
                </button>
                <button
                  type="button"
                  className={`sim-pill-flag ${flagged[currentQuestion.id] ? 'is-flagged' : ''}`}
                  onClick={toggleFlag}
                  aria-pressed={Boolean(flagged[currentQuestion.id])}
                >
                  <span aria-hidden="true">⚑</span>
                  <span>
                    {flagged[currentQuestion.id]
                      ? isEs ? 'Marcada' : 'Flagged'
                      : isEs ? 'Marcar duda' : 'Flag'}
                  </span>
                </button>
              </div>
            </div>

            <PromptHeading style={{ fontSize: '1.2rem', lineHeight: 1.38, marginBottom: '18px' }}>
              {currentQuestion.prompt[viewLocale]}
            </PromptHeading>

            {currentQuestion.signCode && (
              <div className="sign-stage" style={{ marginBottom: '18px', minHeight: '180px' }}>
                <RoadSignSvg
                  code={currentQuestion.signCode}
                  size={156}
                  label={viewLocale === 'es' ? 'Señal de tránsito de esta pregunta' : 'Traffic sign for this question'}
                />
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} role="radiogroup" aria-label={viewLocale === 'es' ? 'Opciones de respuesta' : 'Answer choices'}>
              {currentQuestion.options[viewLocale].map((label, idx) => {
                const isSelected = picked === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let cls = 'quiz-option';
                if (showExplanation) {
                  if (isCorrect) cls += ' is-correct';
                  else if (isSelected) cls += ' is-wrong';
                } else if (isSelected) {
                  cls += ' is-selected';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={cls}
                    onClick={() => selectOption(idx)}
                  >
                    <span className="quiz-letter">{LETTERS[idx]}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className={`citation-box ${picked === currentQuestion.correctIndex ? 'is-correct' : ''}`} role="status">
                <p style={{ margin: '0 0 6px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {picked === currentQuestion.correctIndex
                    ? viewLocale === 'es' ? 'Respuesta correcta' : 'Correct answer'
                    : viewLocale === 'es'
                      ? `Respuesta correcta: ${LETTERS[currentQuestion.correctIndex]}`
                      : `Correct answer: ${LETTERS[currentQuestion.correctIndex]}`}
                </p>
                <p style={{ margin: 0, color: 'var(--ink-primary)', fontSize: '0.94rem' }}>
                  {currentQuestion.explanation[viewLocale]}
                </p>
                <div className="citation-meta">
                  <span>
                    {viewLocale === 'es' ? 'Fuente oficial' : 'Official source'}:{' '}
                    <a href={currentQuestion.sourceUrl[viewLocale]} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>
                      {currentQuestion.manualSection[viewLocale]} ({currentQuestion.manualYear})
                    </a>{' '}
                    · {viewLocale === 'es' ? 'Verificado' : 'Verified'} {currentQuestion.lastVerified}
                  </span>
                  <a href={buildReportUrl(currentQuestion)} style={{ fontWeight: 600 }}>
                    {viewLocale === 'es' ? 'Reportar regla cambiada' : 'Report outdated rule'}
                  </a>
                </div>
              </div>
            )}

            <div className="sim-action-foot">
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {!submitted && (
                  <button type="button" className="btn btn-emerald sim-pill-cta" onClick={finishExam}>
                    {isEs ? 'Calificar ahora' : 'Grade now'}
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-outline sim-pill-cta"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                >
                  ← {isEs ? 'Anterior' : 'Previous'}
                </button>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {currentIndex < activeQuestions.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-coral sim-pill-cta"
                    onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
                  >
                    {isEs ? 'Siguiente →' : 'Next →'}
                  </button>
                ) : (
                  !submitted && (
                    <button type="button" className="btn btn-coral sim-pill-cta" onClick={finishExam}>
                      {isEs ? 'Finalizar y calificar →' : 'Finish & score →'}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="panel sim-nav-panel">
              <div className="q-nav-head">
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.94rem', fontWeight: 700, color: 'var(--ink)', margin: 0 }}>
                  {isEs ? `Navegador (${activeQuestions.length})` : `Navigator (${activeQuestions.length})`}
                </p>
                <span className="q-nav-pct mono">
                  {answeredPct}% {isEs ? 'avance' : 'done'}
                </span>
              </div>
              <div className="q-grid">
                {activeQuestions.map((q, idx) => {
                  const sel = answers[q.id];
                  const reveal = submitted || (mode === 'study' && typeof sel === 'number');
                  let cls = 'q-dot';
                  if (idx === currentIndex) cls += ' is-current';
                  else if (flagged[q.id]) cls += ' is-flagged';
                  else if (reveal && typeof sel === 'number') {
                    cls += sel === q.correctIndex ? ' is-correct' : ' is-wrong';
                  } else if (typeof sel === 'number') {
                    cls += ' is-answered';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={cls}
                      aria-label={isEs ? `Ir a pregunta ${idx + 1}` : `Jump to question ${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
              <div className="q-legend" aria-hidden="true">
                <span><i className="q-leg-dot is-ans" /> {isEs ? 'Respondida' : 'Answered'}</span>
                <span><i className="q-leg-dot is-cur" /> {isEs ? 'Actual' : 'Current'}</span>
                <span><i className="q-leg-dot is-flg" /> {isEs ? 'Duda' : 'Flagged'}</span>
              </div>
              <p style={{ margin: '8px 0 0', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                {isEs
                  ? 'Teclado: 1–4 para responder, flechas para avanzar.'
                  : 'Keyboard: 1–4 select an answer, Left/Right arrows navigate.'}
              </p>
            </div>

            {history.length > 0 && (
              <div className="panel" style={{ padding: '16px' }}>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink)', margin: '0 0 8px' }}>
                  {isEs ? 'Tus puntajes guardados' : 'Recent local scores'}
                </p>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '6px' }}>
                  {history.map((h, i) => (
                    <li
                      key={`${h.dateIso}-${i}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.84rem',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span>{h.mode === 'exam' ? (isEs ? 'Examen' : 'Exam') : (isEs ? 'Estudio' : 'Study')} ({h.correctCount}/{h.totalQuestions})</span>
                      <strong style={{ color: h.passed ? 'var(--correct-text)' : 'var(--wrong-text)' }}>{h.scorePercent}%</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
