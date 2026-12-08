import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The expected result of the Automated Reasoning check for this test. */
export const ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase = {
  Valid: "VALID",
  Invalid: "INVALID",
  Satisfiable: "SATISFIABLE",
  Impossible: "IMPOSSIBLE",
  TranslationAmbiguous: "TRANSLATION_AMBIGUOUS",
  TooComplex: "TOO_COMPLEX",
  NoTranslation: "NO_TRANSLATION",
} as const;
export type ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase =
  | (typeof ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase)[keyof typeof ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase]
  | (string & {});

export const expectedAggregatedFindingsResultAutomatedReasoningPolicyTestCaseSchema: EnumSchema<ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase> =
  s.enumOf<ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase>(
    ExpectedAggregatedFindingsResultAutomatedReasoningPolicyTestCase,
  );
