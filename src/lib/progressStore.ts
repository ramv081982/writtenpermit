export interface SavedScore {
  readonly dateIso: string;
  readonly mode: 'study' | 'exam';
  readonly scorePercent: number;
  readonly correctCount: number;
  readonly totalQuestions: number;
  readonly passed: boolean;
}

export interface StateProgressSnapshot {
  readonly masteredIds: readonly string[];
  readonly missedIds: readonly string[];
  readonly scores: readonly SavedScore[];
  readonly signsMasteredIds: readonly string[];
}

const ACTIVE_STATE_KEY = 'writtenpermit_active_state';
const SIGNS_MASTERED_KEY = 'writtenpermit_signs_mastered';
const LAB_MASTERED_KEY = 'writtenpermit_lab_mastered';
const SAFE_ID_PATTERN = /^[a-z0-9_-]{1,40}$/i;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_STORED_IDS = 250;

function isSafeId(value: unknown): value is string {
  return typeof value === 'string' && SAFE_ID_PATTERN.test(value) && !FORBIDDEN_KEYS.has(value);
}

function isValidSavedScore(value: unknown): value is SavedScore {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.dateIso === 'string' &&
    v.dateIso.length <= 40 &&
    (v.mode === 'study' || v.mode === 'exam') &&
    typeof v.scorePercent === 'number' &&
    Number.isFinite(v.scorePercent) &&
    v.scorePercent >= 0 &&
    v.scorePercent <= 100 &&
    typeof v.correctCount === 'number' &&
    Number.isFinite(v.correctCount) &&
    typeof v.totalQuestions === 'number' &&
    Number.isFinite(v.totalQuestions) &&
    typeof v.passed === 'boolean'
  );
}

function readSafeIds(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw || raw.length > 16384) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSafeId).slice(0, MAX_STORED_IDS);
  } catch {
    return [];
  }
}

function readSafeScores(key: string): SavedScore[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw || raw.length > 16384) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidSavedScore).slice(0, 8);
  } catch {
    return [];
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('writtenpermit:progress-updated'));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function getStateProgress(stateSlug: string): StateProgressSnapshot {
  if (!isSafeId(stateSlug)) {
    return { masteredIds: [], missedIds: [], scores: [], signsMasteredIds: [] };
  }
  return {
    masteredIds: readSafeIds(`writtenpermit_mastered_${stateSlug}`),
    missedIds: readSafeIds(`writtenpermit_missed_${stateSlug}`),
    scores: readSafeScores(`writtenpermit_scores_${stateSlug}`),
    signsMasteredIds: readSafeIds(SIGNS_MASTERED_KEY),
  };
}

export function recordQuestionOutcome(stateSlug: string, questionId: string, isCorrect: boolean): void {
  if (!isSafeId(stateSlug) || !isSafeId(questionId)) return;
  const masteredKey = `writtenpermit_mastered_${stateSlug}`;
  const missedKey = `writtenpermit_missed_${stateSlug}`;
  const mastered = new Set(readSafeIds(masteredKey));
  const missed = new Set(readSafeIds(missedKey));

  if (isCorrect) {
    mastered.add(questionId);
    missed.delete(questionId);
  } else {
    missed.add(questionId);
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(masteredKey, JSON.stringify(Array.from(mastered).slice(0, MAX_STORED_IDS)));
      window.localStorage.setItem(missedKey, JSON.stringify(Array.from(missed).slice(0, MAX_STORED_IDS)));
      window.dispatchEvent(new CustomEvent('writtenpermit:progress-updated'));
    } catch {
      // Ignore storage errors
    }
  }
}

export function recordBatchOutcomes(
  stateSlug: string,
  outcomes: readonly { readonly id: string; readonly isCorrect: boolean }[],
  scoreEntry?: SavedScore
): SavedScore[] {
  if (!isSafeId(stateSlug)) return [];
  const masteredKey = `writtenpermit_mastered_${stateSlug}`;
  const missedKey = `writtenpermit_missed_${stateSlug}`;
  const scoresKey = `writtenpermit_scores_${stateSlug}`;

  const mastered = new Set(readSafeIds(masteredKey));
  const missed = new Set(readSafeIds(missedKey));

  for (const item of outcomes) {
    if (!isSafeId(item.id)) continue;
    if (item.isCorrect) {
      mastered.add(item.id);
      missed.delete(item.id);
    } else {
      missed.add(item.id);
    }
  }

  const prevScores = readSafeScores(scoresKey);
  const nextScores = scoreEntry && isValidSavedScore(scoreEntry)
    ? [scoreEntry, ...prevScores].slice(0, 8)
    : prevScores.slice(0, 8);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(masteredKey, JSON.stringify(Array.from(mastered).slice(0, MAX_STORED_IDS)));
      window.localStorage.setItem(missedKey, JSON.stringify(Array.from(missed).slice(0, MAX_STORED_IDS)));
      if (scoreEntry && isValidSavedScore(scoreEntry)) {
        window.localStorage.setItem(scoresKey, JSON.stringify(nextScores));
      }
      window.dispatchEvent(new CustomEvent('writtenpermit:progress-updated'));
    } catch {
      // Ignore storage errors
    }
  }

  return nextScores;
}

export function recordSignOutcome(signId: string, isCorrect: boolean): void {
  if (!isCorrect || !isSafeId(signId)) return;
  const mastered = new Set(readSafeIds(SIGNS_MASTERED_KEY));
  mastered.add(signId);
  writeJson(SIGNS_MASTERED_KEY, Array.from(mastered).slice(0, MAX_STORED_IDS));
}

export function resetStateProgress(stateSlug: string): void {
  if (typeof window === 'undefined' || !isSafeId(stateSlug)) return;
  try {
    window.localStorage.removeItem(`writtenpermit_mastered_${stateSlug}`);
    window.localStorage.removeItem(`writtenpermit_missed_${stateSlug}`);
    window.localStorage.removeItem(`writtenpermit_scores_${stateSlug}`);
    window.dispatchEvent(new CustomEvent('writtenpermit:progress-updated'));
  } catch {
    // Ignore storage errors
  }
}

export function getSavedActiveState(fallback = 'california'): string {
  if (typeof window === 'undefined') return fallback;
  try {
    const val = window.localStorage.getItem(ACTIVE_STATE_KEY);
    return isSafeId(val) ? val : fallback;
  } catch {
    return fallback;
  }
}

export function setSavedActiveState(stateSlug: string): void {
  if (typeof window === 'undefined' || !isSafeId(stateSlug)) return;
  try {
    window.localStorage.setItem(ACTIVE_STATE_KEY, stateSlug);
  } catch {
    // Ignore storage errors
  }
}

export function getLabMasteredIds(): string[] {
  return readSafeIds(LAB_MASTERED_KEY);
}

export function recordLabOutcome(labId: string, passed: boolean): void {
  if (!passed || !isSafeId(labId)) return;
  const mastered = new Set(readSafeIds(LAB_MASTERED_KEY));
  mastered.add(labId);
  writeJson(LAB_MASTERED_KEY, Array.from(mastered).slice(0, MAX_STORED_IDS));
}

export function resetLabProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(LAB_MASTERED_KEY);
    window.dispatchEvent(new CustomEvent('writtenpermit:progress-updated'));
  } catch {
    // Ignore storage errors
  }
}
