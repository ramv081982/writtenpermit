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
import { MICHIGAN_SPEC } from './michigan';
import { VIRGINIA_SPEC } from './virginia';
import { WASHINGTON_SPEC } from './washington';
import { ARIZONA_SPEC } from './arizona';
import { TENNESSEE_SPEC } from './tennessee';
import { MASSACHUSETTS_SPEC } from './massachusetts';
import { INDIANA_SPEC } from './indiana';
import { MISSOURI_SPEC } from './missouri';
import { MARYLAND_SPEC } from './maryland';
import { COLORADO_SPEC } from './colorado';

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
  MICHIGAN_SPEC,
  VIRGINIA_SPEC,
  WASHINGTON_SPEC,
  ARIZONA_SPEC,
  TENNESSEE_SPEC,
  MASSACHUSETTS_SPEC,
  INDIANA_SPEC,
  MISSOURI_SPEC,
  MARYLAND_SPEC,
  COLORADO_SPEC,
];

export function getStateSpec(slug: string): StateExamSpec | undefined {
  return STATE_SPECS.find((s) => s.slug === slug);
}
