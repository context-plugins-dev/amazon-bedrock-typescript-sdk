import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The expected outcome when this scenario is evaluated against the policy (e.g., PASS, FAIL,
 * VIOLATION).
 */
export const ExpectedResult = {
  Valid: "VALID",
  Invalid: "INVALID",
  Satisfiable: "SATISFIABLE",
  Impossible: "IMPOSSIBLE",
  TranslationAmbiguous: "TRANSLATION_AMBIGUOUS",
  TooComplex: "TOO_COMPLEX",
  NoTranslation: "NO_TRANSLATION",
} as const;
export type ExpectedResult = (typeof ExpectedResult)[keyof typeof ExpectedResult] | (string & {});

export const expectedResultSchema: EnumSchema<ExpectedResult> = s.enumOf<ExpectedResult>(ExpectedResult);
