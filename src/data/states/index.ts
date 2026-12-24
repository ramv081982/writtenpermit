import type { StateExamSpec } from '../../types/permit';
import { CALIFORNIA_SPEC } from './california';
import { TEXAS_SPEC } from './texas';
import { FLORIDA_SPEC } from './florida';
import { NEW_YORK_SPEC } from './new-york';
import { PENNSYLVANIA_SPEC } from './pennsylvania';
import { ILLINOIS_SPEC } from './illinois';
import { OHIO_SPEC } from './ohio';
import { GEORGIA_SPEC } from './georgia';
import { NORTH_CAROLINA_SPEC } from './north-carolina';
import { NEW_JERSEY_SPEC } from './new-jersey';

export const STATE_SPECS: readonly StateExamSpec[] = [
  CALIFORNIA_SPEC,
  TEXAS_SPEC,
  FLORIDA_SPEC,
  NEW_YORK_SPEC,
  PENNSYLVANIA_SPEC,
  ILLINOIS_SPEC,
  OHIO_SPEC,
  GEORGIA_SPEC,
  NORTH_CAROLINA_SPEC,
  NEW_JERSEY_SPEC,
];

export function getStateSpec(slug: string): StateExamSpec | undefined {
  return STATE_SPECS.find((s) => s.slug === slug);
}
