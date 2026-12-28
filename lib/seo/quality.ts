import rubric from "./quality-rubric.json";

/**
 * The 100-point quality rubric — Phase P1.
 *
 * Ten dimensions, weighted, with a publish threshold and a short list of hard
 * blockers. The rule the whole plan hangs on: **a score never overrides a real
 * quality failure**. A page can score 95 and still be blocked if it is noindex,
 * duplicates another title, publishes a price that is not on the owner's sheet,
 * or leaks English into `/ms/`.
 *
 * This module is the contract shared by the codebase (which will gate new pages
 * from P3 onward) and `.qa/quality.mjs` (which scores the built site today).
 * Both read their numbers from `quality-rubric.json`, so the weights cannot
 * drift apart.
 *
 * Why a JSON file instead of TypeScript constants: the QA gate is a plain
 * `.mjs` script with no build step, and a second, silently-diverging copy of
 * the weights would be the one failure mode that makes a quality gate useless.
 */
export const QUALITY_RUBRIC = rubric;

export type QualityDimension = keyof typeof rubric.weights;

export type QualityBlocker = (typeof rubric.blockers)[number];

export const WEIGHTS = rubric.weights;
export const THRESHOLDS = rubric.thresholds;
export const PUBLISH_THRESHOLD = rubric.publishThreshold;
export const HARD_BLOCKERS: readonly string[] = rubric.blockers;

/** Every dimension, so a partial score can be reported honestly. */
export const DIMENSIONS = Object.keys(rubric.weights) as QualityDimension[];

/** The maximum score any page can reach. Guards against a typo in the weights. */
export const MAX_SCORE = DIMENSIONS.reduce((sum, key) => sum + WEIGHTS[key], 0);

export function isPublishable(score: number, blockers: readonly string[]): boolean {
  return blockers.length === 0 && score >= PUBLISH_THRESHOLD;
}

export function formatScore(score: number): string {
  return `${Math.round(score)}/100`;
}
