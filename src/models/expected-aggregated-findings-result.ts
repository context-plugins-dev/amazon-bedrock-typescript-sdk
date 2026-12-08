import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The expected results of the generated test case. Possible values include: VALID - The claims are
 * true. The claims are implied by the premises and the Automated Reasoning policy. Given the
 * Automated Reasoning policy and premises, it is not possible for these claims to be false. In
 * other words, there are no alternative answers that are true that contradict the claims. INVALID -
 * The claims are false. The claims are not implied by the premises and Automated Reasoning policy.
 * Furthermore, there exists different claims that are consistent with the premises and Automated
 * Reasoning policy. SATISFIABLE
 */
export const ExpectedAggregatedFindingsResult = {
  Valid: "VALID",
  Invalid: "INVALID",
  Satisfiable: "SATISFIABLE",
  Impossible: "IMPOSSIBLE",
  TranslationAmbiguous: "TRANSLATION_AMBIGUOUS",
  TooComplex: "TOO_COMPLEX",
  NoTranslation: "NO_TRANSLATION",
} as const;
export type ExpectedAggregatedFindingsResult =
  | (typeof ExpectedAggregatedFindingsResult)[keyof typeof ExpectedAggregatedFindingsResult]
  | (string & {});

export const expectedAggregatedFindingsResultSchema: EnumSchema<ExpectedAggregatedFindingsResult> =
  s.enumOf<ExpectedAggregatedFindingsResult>(ExpectedAggregatedFindingsResult);
