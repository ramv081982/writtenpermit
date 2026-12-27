import { describe, expect, it } from 'vitest';
import { STATE_SPECS } from '../src/data/states';
import { ROAD_SIGNS } from '../src/data/roadSigns';
import { SUPPORTED_SIGN_CODES } from '../src/components/RoadSignSvg';
import { evaluateSimulation, shuffleItems } from '../src/lib/simulatorEngine';
import { ROUTE_PAIRS, getAlternatePaths } from '../src/lib/i18n';

describe('Question Bank Integrity & Official .gov Traceability (20 States)', () => {
  it('enforces complete EN/ES parity, .gov citations, and real exam lengths across all 20 states', () => {
    expect(STATE_SPECS.length).toBe(20);
    const seenIds = new Set<string>();
    const validSignCodes = new Set(ROAD_SIGNS.map((s) => s.code));

    for (const spec of STATE_SPECS) {
      expect(spec.officialPortalUrl.startsWith('https://')).toBe(true);
      expect(new URL(spec.officialPortalUrl).hostname.endsWith('.gov')).toBe(true);
      expect(new URL(spec.officialHandbookUrl.en).hostname.endsWith('.gov')).toBe(true);
      expect(new URL(spec.officialHandbookUrl.es).hostname.endsWith('.gov')).toBe(true);
      expect(spec.questions.length).toBeGreaterThanOrEqual(spec.officialQuestionCount);
      expect(spec.examPresets.length).toBeGreaterThanOrEqual(1);
      expect(spec.changelog.length).toBeGreaterThanOrEqual(1);

      for (const preset of spec.examPresets) {
        expect(preset.totalQuestions).toBeLessThanOrEqual(spec.questions.length);
        if (preset.signsCount) {
          const availableSigns = spec.questions.filter((q) => q.category === 'signs').length;
          expect(availableSigns).toBeGreaterThanOrEqual(preset.signsCount);
        }
      }

      for (const q of spec.questions) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);
        expect(q.state).toBe(spec.slug);
        if (q.signCode) {
          expect(validSignCodes.has(q.signCode)).toBe(true);
        }
        expect(q.prompt.en.trim().length).toBeGreaterThan(10);
        expect(q.prompt.es.trim().length).toBeGreaterThan(10);
        expect(q.options.en.length).toBe(4);
        expect(q.options.es.length).toBe(4);
        expect(new Set(q.options.en).size).toBe(4);
        expect(new Set(q.options.es).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThanOrEqual(3);
        expect(q.explanation.en.trim().length).toBeGreaterThan(15);
        expect(q.explanation.es.trim().length).toBeGreaterThan(15);
        expect(q.manualYear).toBeGreaterThanOrEqual(2026);
        expect(q.manualSection.en.trim().length).toBeGreaterThan(3);
        expect(q.manualSection.es.trim().length).toBeGreaterThan(3);
        expect(q.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(new URL(q.sourceUrl.en).hostname.endsWith('.gov')).toBe(true);
        expect(new URL(q.sourceUrl.es).hostname.endsWith('.gov')).toBe(true);
      }
    }
  });

  it('evaluates exact official pass/fail thresholds and NY / GA dual-section rules', () => {
    const ca36 = STATE_SPECS.find((s) => s.slug === 'california')!.questions.slice(0, 36);
    const ans30: Record<string, number> = {};
    ca36.forEach((q, idx) => {
      ans30[q.id] = idx < 30 ? q.correctIndex : (q.correctIndex + 1) % 4;
    });
    expect(evaluateSimulation(ca36, ans30, 83, 30).passed).toBe(true);

    const ans29: Record<string, number> = {};
    ca36.forEach((q, idx) => {
      ans29[q.id] = idx < 29 ? q.correctIndex : (q.correctIndex + 1) % 4;
    });
    expect(evaluateSimulation(ca36, ans29, 83, 30).passed).toBe(false);

    // NY: 14/20 overall + at least 2/4 signs
    const nySpec = STATE_SPECS.find((s) => s.slug === 'new-york')!;
    const nyLaws = nySpec.questions.filter((q) => q.category !== 'signs').slice(0, 16);
    const nySigns = nySpec.questions.filter((q) => q.category === 'signs').slice(0, 4);
    const nyPool = [...nyLaws, ...nySigns];

    const nyFailSigns: Record<string, number> = {};
    nyLaws.forEach((q, i) => {
      nyFailSigns[q.id] = i < 15 ? q.correctIndex : (q.correctIndex + 1) % 4;
    });
    nySigns.forEach((q, i) => {
      nyFailSigns[q.id] = i < 1 ? q.correctIndex : (q.correctIndex + 1) % 4;
    });
    const nyEvalFail = evaluateSimulation(nyPool, nyFailSigns, 70, { minCorrectOverride: 14, minSignsCorrect: 2 });
    expect(nyEvalFail.correctCount).toBe(16);
    expect(nyEvalFail.passed).toBe(false);
    expect(nyEvalFail.failedSectionRule).toBe('signs');

    // GA: 15/20 laws + 15/20 signs
    const gaSpec = STATE_SPECS.find((s) => s.slug === 'georgia')!;
    const gaLaws = gaSpec.questions.filter((q) => q.category !== 'signs').slice(0, 20);
    const gaSigns = gaSpec.questions.filter((q) => q.category === 'signs').slice(0, 20);
    const gaPool = [...gaLaws, ...gaSigns];

    const gaFailLaws: Record<string, number> = {};
    gaLaws.forEach((q, i) => {
      gaFailLaws[q.id] = i < 14 ? q.correctIndex : (q.correctIndex + 1) % 4;
    });
    gaSigns.forEach((q, i) => {
      gaSigns[i] && (gaFailLaws[q.id] = i < 19 ? q.correctIndex : (q.correctIndex + 1) % 4);
    });
    const gaEvalFail = evaluateSimulation(gaPool, gaFailLaws, 75, {
      minCorrectOverride: 30,
      minLawsCorrect: 15,
      minSignsCorrect: 15,
    });
    expect(gaEvalFail.correctCount).toBe(33);
    expect(gaEvalFail.passed).toBe(false);
    expect(gaEvalFail.failedSectionRule).toBe('laws');

    // VA: 10/10 signs + 24/30 general
    const vaSpec = STATE_SPECS.find((s) => s.slug === 'virginia')!;
    const vaLaws = vaSpec.questions.filter((q) => q.category !== 'signs').slice(0, 30);
    const vaSigns = vaSpec.questions.filter((q) => q.category === 'signs').slice(0, 10);
    const vaPool = [...vaLaws, ...vaSigns];
    const vaMissOneSign: Record<string, number> = {};
    vaLaws.forEach((q) => { vaMissOneSign[q.id] = q.correctIndex; });
    vaSigns.forEach((q, i) => { vaMissOneSign[q.id] = i < 9 ? q.correctIndex : (q.correctIndex + 1) % 4; });
    const vaEvalFail = evaluateSimulation(vaPool, vaMissOneSign, 85, {
      minCorrectOverride: 34,
      minLawsCorrect: 24,
      minSignsCorrect: 10,
    });
    expect(vaEvalFail.correctCount).toBe(39);
    expect(vaEvalFail.passed).toBe(false);
    expect(vaEvalFail.failedSectionRule).toBe('signs');

    // IN: 14/16 signs + 28/34 rules
    const inSpec = STATE_SPECS.find((s) => s.slug === 'indiana')!;
    const inLaws = inSpec.questions.filter((q) => q.category !== 'signs').slice(0, 34);
    const inSigns = inSpec.questions.filter((q) => q.category === 'signs').slice(0, 16);
    const inPool = [...inLaws, ...inSigns];
    const inMissThreeSigns: Record<string, number> = {};
    inLaws.forEach((q) => { inMissThreeSigns[q.id] = q.correctIndex; });
    inSigns.forEach((q, i) => { inMissThreeSigns[q.id] = i < 13 ? q.correctIndex : (q.correctIndex + 1) % 4; });
    const inEvalFail = evaluateSimulation(inPool, inMissThreeSigns, 84, {
      minCorrectOverride: 42,
      minLawsCorrect: 28,
      minSignsCorrect: 14,
    });
    expect(inEvalFail.correctCount).toBe(47);
    expect(inEvalFail.passed).toBe(false);
    expect(inEvalFail.failedSectionRule).toBe('signs');
  });

  it('balances correct answer indexes across all 20 states so tests are not predictable', () => {
    const counts = [0, 0, 0, 0];
    for (const spec of STATE_SPECS) {
      for (const q of spec.questions) counts[q.correctIndex] += 1;
    }
    for (const c of counts) {
      expect(c).toBeGreaterThanOrEqual(150);
    }
  });
});

describe('MUTCD Road Signs Integrity', () => {
  it('ensures all 45 MUTCD road signs have unique id/code, SVG support, balanced EN/ES options, and .gov reference', () => {
    expect(ROAD_SIGNS.length).toBeGreaterThanOrEqual(45);
    const ids = new Set<string>();
    const codes = new Set<string>();
    const answerCounts = [0, 0, 0, 0];

    for (const s of ROAD_SIGNS) {
      expect(ids.has(s.id)).toBe(false);
      expect(codes.has(s.code)).toBe(false);
      expect(SUPPORTED_SIGN_CODES.has(s.code)).toBe(true);
      ids.add(s.id);
      codes.add(s.code);
      answerCounts[s.correctIndex] += 1;
      expect(s.options.en.length).toBe(4);
      expect(s.options.es.length).toBe(4);
      expect(new Set(s.options.en).size).toBe(4);
      expect(new Set(s.options.es).size).toBe(4);
      expect(new URL(s.sourceUrl).hostname.endsWith('.gov')).toBe(true);
      expect(s.mutcdRef).toContain('MUTCD');
    }
    for (const c of answerCounts) {
      expect(c).toBeGreaterThanOrEqual(8);
    }
  });
});

describe('Simulator Engine & Bilingual Route Pairs', () => {
  it('grades simulations, flags missed IDs, and sorts weak categories first', () => {
    const qs = STATE_SPECS[0].questions.slice(0, 4);
    const answers: Record<string, number> = {
      [qs[0].id]: qs[0].correctIndex,
      [qs[1].id]: qs[1].correctIndex,
      [qs[2].id]: qs[2].correctIndex,
      [qs[3].id]: (qs[3].correctIndex + 1) % 4,
    };
    const res = evaluateSimulation(qs, answers, 75);
    expect(res.scorePercent).toBe(75);
    expect(res.passed).toBe(true);
    expect(res.missedIds).toEqual([qs[3].id]);
    expect(res.wrongCount).toBe(1);
    expect(res.byCategory[0].percent).toBeLessThanOrEqual(res.byCategory[res.byCategory.length - 1].percent);
  });

  it('handles empty pools and preserves items on shuffle', () => {
    expect(evaluateSimulation([], {}, 80).passed).toBe(false);
    const orig = [1, 2, 3, 4, 5];
    const mixed = shuffleItems(orig, () => 0.42);
    expect([...mixed].sort()).toEqual(orig);
  });

  it('maps every EN/ES route symmetrically', () => {
    expect(ROUTE_PAIRS.length).toBe(31);
    for (const pair of ROUTE_PAIRS) {
      expect(getAlternatePaths(pair.en)).toEqual(pair);
      expect(getAlternatePaths(pair.es)).toEqual(pair);
    }
  });
});
