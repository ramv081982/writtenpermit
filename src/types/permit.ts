export type Locale = 'en' | 'es';

export type StateSlug =
  | 'california'
  | 'texas'
  | 'florida'
  | 'new-york'
  | 'pennsylvania'
  | 'illinois'
  | 'ohio'
  | 'georgia'
  | 'north-carolina'
  | 'new-jersey'
  | 'michigan'
  | 'virginia'
  | 'washington'
  | 'arizona'
  | 'tennessee'
  | 'massachusetts'
  | 'indiana'
  | 'missouri'
  | 'maryland'
  | 'colorado';

export type QuestionCategory =
  | 'speed-limits'
  | 'right-of-way'
  | 'parking'
  | 'alcohol-dui'
  | 'safety-sharing'
  | 'lights-weather'
  | 'signs'
  | 'teen-rules';

export interface BilingualText {
  readonly en: string;
  readonly es: string;
}

export interface PermitQuestion {
  readonly id: string;
  readonly state: StateSlug;
  readonly category: QuestionCategory;
  readonly signCode?: string;
  readonly prompt: BilingualText;
  readonly options: {
    readonly en: readonly [string, string, string, string];
    readonly es: readonly [string, string, string, string];
  };
  readonly correctIndex: 0 | 1 | 2 | 3;
  readonly explanation: BilingualText;
  readonly manualYear: number;
  readonly manualSection: BilingualText;
  readonly sourceUrl: {
    readonly en: string;
    readonly es: string;
  };
  readonly lastVerified: string;
}

export interface ExamPreset {
  readonly id: string;
  readonly label: BilingualText;
  readonly totalQuestions: number;
  readonly minCorrect: number;
  readonly signsCount?: number;
  readonly minSignsCorrect?: number;
  readonly minLawsCorrect?: number;
}

export interface StateExamSpec {
  readonly slug: StateSlug;
  readonly stateCode: string;
  readonly stateName: BilingualText;
  readonly agencyName: BilingualText;
  readonly agencyAcronym: string;
  readonly officialPortalUrl: string;
  readonly officialHandbookUrl: BilingualText;
  readonly officialHandbookLabel: BilingualText;
  readonly manualYear: number;
  readonly lastVerified: string;
  readonly officialQuestionCount: number;
  readonly altExamLabel?: BilingualText;
  readonly passingScorePercent: number;
  readonly passingScoreLabel: BilingualText;
  readonly minCorrectCount: number;
  readonly maxMissesAllowed: number;
  readonly examPresets: readonly ExamPreset[];
  readonly languagesNote: BilingualText;
  readonly summary: BilingualText;
  readonly examFacts: readonly {
    readonly label: BilingualText;
    readonly value: BilingualText;
  }[];
  readonly keyRules: readonly {
    readonly topic: BilingualText;
    readonly rule: BilingualText;
    readonly section: string;
  }[];
  readonly guideParagraphs: {
    readonly en: readonly string[];
    readonly es: readonly string[];
  };
  readonly faqs: readonly {
    readonly q: BilingualText;
    readonly a: BilingualText;
  }[];
  readonly changelog: readonly {
    readonly date: string;
    readonly note: BilingualText;
  }[];
  readonly questions: readonly PermitQuestion[];
}

export type SignShape =
  | 'octagon'
  | 'yield-triangle'
  | 'diamond'
  | 'rectangle-v'
  | 'rectangle-h'
  | 'square'
  | 'pentagon'
  | 'circle'
  | 'pennant'
  | 'crossbuck'
  | 'shield';

export type SignCategory = 'regulatory' | 'warning' | 'school' | 'railroad' | 'work-zone' | 'guide';

export interface RoadSignItem {
  readonly id: string;
  readonly code: string;
  readonly category: SignCategory;
  readonly shape: SignShape;
  readonly name: BilingualText;
  readonly colorMeaning: BilingualText;
  readonly actionRequired: BilingualText;
  readonly options: {
    readonly en: readonly [string, string, string, string];
    readonly es: readonly [string, string, string, string];
  };
  readonly correctIndex: 0 | 1 | 2 | 3;
  readonly mutcdRef: string;
  readonly sourceUrl: string;
}

export interface CategoryScore {
  readonly category: QuestionCategory;
  readonly total: number;
  readonly correct: number;
  readonly percent: number;
}

export interface SimulationResult {
  readonly totalQuestions: number;
  readonly answeredCount: number;
  readonly correctCount: number;
  readonly wrongCount: number;
  readonly scorePercent: number;
  readonly passingScorePercent: number;
  readonly passed: boolean;
  readonly signsCorrectCount: number;
  readonly signsTotalCount: number;
  readonly lawsCorrectCount: number;
  readonly lawsTotalCount: number;
  readonly failedSectionRule?: 'signs' | 'laws';
  readonly missedIds: readonly string[];
  readonly byCategory: readonly CategoryScore[];
}
