import type { CategoryScore, PermitQuestion, QuestionCategory, SimulationResult } from '../types/permit';

export function evaluateSimulation(
  questions: readonly PermitQuestion[],
  answers: Readonly<Record<string, number>>,
  passingScorePercent: number,
  minCorrectOverride?: number
): SimulationResult {
  const totalQuestions = questions.length;
  if (totalQuestions === 0) {
    return {
      totalQuestions: 0,
      answeredCount: 0,
      correctCount: 0,
      wrongCount: 0,
      scorePercent: 0,
      passingScorePercent,
      passed: false,
      missedIds: [],
      byCategory: [],
    };
  }

  let answeredCount = 0;
  let correctCount = 0;
  const missedIds: string[] = [];
  const buckets = new Map<QuestionCategory, { total: number; correct: number }>();

  for (const q of questions) {
    const picked = answers[q.id];
    const isAnswered = typeof picked === 'number';
    const isCorrect = isAnswered && picked === q.correctIndex;

    if (isAnswered) answeredCount += 1;
    if (isCorrect) {
      correctCount += 1;
    } else {
      missedIds.push(q.id);
    }

    const curr = buckets.get(q.category) ?? { total: 0, correct: 0 };
    buckets.set(q.category, {
      total: curr.total + 1,
      correct: curr.correct + (isCorrect ? 1 : 0),
    });
  }

  const scorePercent = Math.round((correctCount / totalQuestions) * 100);
  const passed =
    typeof minCorrectOverride === 'number'
      ? correctCount >= minCorrectOverride
      : scorePercent >= passingScorePercent;
  const byCategory: CategoryScore[] = Array.from(buckets.entries())
    .map(([category, stats]) => ({
      category,
      total: stats.total,
      correct: stats.correct,
      percent: Math.round((stats.correct / stats.total) * 100),
    }))
    .sort((a, b) => a.percent - b.percent);

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    wrongCount: totalQuestions - correctCount,
    scorePercent,
    passingScorePercent,
    passed,
    missedIds,
    byCategory,
  };
}

export function deterministicOrder<T extends { readonly id: string }>(items: readonly T[]): readonly T[] {
  return [...items];
}

export function shuffleItems<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
