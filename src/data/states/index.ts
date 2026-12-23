import type { StateExamSpec } from '../../types/permit';
import { CALIFORNIA_SPEC } from './california';
import { TEXAS_SPEC } from './texas';
import { FLORIDA_SPEC } from './florida';

export const STATE_SPECS: readonly StateExamSpec[] = [
  CALIFORNIA_SPEC,
  TEXAS_SPEC,
  FLORIDA_SPEC,
];

export function getStateSpec(slug: string): StateExamSpec | undefined {
  return STATE_SPECS.find((s) => s.slug === slug);
}
