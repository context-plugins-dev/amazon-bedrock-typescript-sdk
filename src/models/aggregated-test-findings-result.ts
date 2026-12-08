import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A summary of all test findings, aggregated to provide an overall assessment of policy quality and
 * correctness.
 */
export const AggregatedTestFindingsResult = {
  Valid: "VALID",
  Invalid: "INVALID",
  Satisfiable: "SATISFIABLE",
  Impossible: "IMPOSSIBLE",
  TranslationAmbiguous: "TRANSLATION_AMBIGUOUS",
  TooComplex: "TOO_COMPLEX",
  NoTranslation: "NO_TRANSLATION",
} as const;
export type AggregatedTestFindingsResult =
  | (typeof AggregatedTestFindingsResult)[keyof typeof AggregatedTestFindingsResult]
  | (string & {});

export const aggregatedTestFindingsResultSchema: EnumSchema<AggregatedTestFindingsResult> =
  s.enumOf<AggregatedTestFindingsResult>(AggregatedTestFindingsResult);
