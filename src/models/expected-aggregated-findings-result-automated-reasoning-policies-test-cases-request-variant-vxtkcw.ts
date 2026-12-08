import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated expected result of the Automated Reasoning check. */
export const ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw = {
  Valid: "VALID",
  Invalid: "INVALID",
  Satisfiable: "SATISFIABLE",
  Impossible: "IMPOSSIBLE",
  TranslationAmbiguous: "TRANSLATION_AMBIGUOUS",
  TooComplex: "TOO_COMPLEX",
  NoTranslation: "NO_TRANSLATION",
} as const;
export type ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw =
  | (typeof ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw)[keyof typeof ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw]
  | (string & {});

export const expectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcwSchema: EnumSchema<ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw> =
  s.enumOf<ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw>(
    ExpectedAggregatedFindingsResultAutomatedReasoningPoliciesTestCasesRequestVariantVxtkcw,
  );
