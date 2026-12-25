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

function readJsonArray<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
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
  return {
    masteredIds: readJsonArray<string>(`writtenpermit_mastered_${stateSlug}`),
    missedIds: readJsonArray<string>(`writtenpermit_missed_${stateSlug}`),
    scores: readJsonArray<SavedScore>(`writtenpermit_scores_${stateSlug}`).slice(0, 8),
    signsMasteredIds: readJsonArray<string>(SIGNS_MASTERED_KEY),
  };
}

export function recordQuestionOutcome(stateSlug: string, questionId: string, isCorrect: boolean): void {
  const masteredKey = `writtenpermit_mastered_${stateSlug}`;
  const missedKey = `writtenpermit_missed_${stateSlug}`;
  const mastered = new Set(readJsonArray<string>(masteredKey));
  const missed = new Set(readJsonArray<string>(missedKey));

  if (isCorrect) {
    mastered.add(questionId);
    missed.delete(questionId);
  } else {
    missed.add(questionId);
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(masteredKey, JSON.stringify(Array.from(mastered)));
      window.localStorage.setItem(missedKey, JSON.stringify(Array.from(missed)));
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
  const masteredKey = `writtenpermit_mastered_${stateSlug}`;
  const missedKey = `writtenpermit_missed_${stateSlug}`;
  const scoresKey = `writtenpermit_scores_${stateSlug}`;

  const mastered = new Set(readJsonArray<string>(masteredKey));
  const missed = new Set(readJsonArray<string>(missedKey));

  for (const item of outcomes) {
    if (item.isCorrect) {
      mastered.add(item.id);
      missed.delete(item.id);
    } else {
      missed.add(item.id);
    }
  }

  const prevScores = readJsonArray<SavedScore>(scoresKey);
  const nextScores = scoreEntry ? [scoreEntry, ...prevScores].slice(0, 8) : prevScores.slice(0, 8);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(masteredKey, JSON.stringify(Array.from(mastered)));
      window.localStorage.setItem(missedKey, JSON.stringify(Array.from(missed)));
      if (scoreEntry) {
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
  if (!isCorrect) return;
  const mastered = new Set(readJsonArray<string>(SIGNS_MASTERED_KEY));
  mastered.add(signId);
  writeJson(SIGNS_MASTERED_KEY, Array.from(mastered));
}

export function resetStateProgress(stateSlug: string): void {
  if (typeof window === 'undefined') return;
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
    return window.localStorage.getItem(ACTIVE_STATE_KEY) || fallback;
  } catch {
    return fallback;
  }
}

export function setSavedActiveState(stateSlug: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACTIVE_STATE_KEY, stateSlug);
  } catch {
    // Ignore storage errors
  }
}

export function getLabMasteredIds(): string[] {
  return readJsonArray<string>(LAB_MASTERED_KEY);
}

export function recordLabOutcome(labId: string, passed: boolean): void {
  if (!passed) return;
  const mastered = new Set(readJsonArray<string>(LAB_MASTERED_KEY));
  mastered.add(labId);
  writeJson(LAB_MASTERED_KEY, Array.from(mastered));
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
