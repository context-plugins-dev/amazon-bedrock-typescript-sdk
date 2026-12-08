import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The validation mode for the policy creation. Determines how Cedar analyzer validation results are
 * handled during policy creation. FAIL_ON_ANY_FINDINGS (default) runs the Cedar analyzer to
 * validate the policy against the Cedar schema and tool context, failing creation if the analyzer
 * detects any validation issues to ensure strict conformance. IGNORE_ALL_FINDINGS runs the Cedar
 * analyzer but allows policy creation even if validation issues are detected, useful for testing or
 * when the policy schema is evolving. Use FAIL_ON_ANY_FINDINGS for production policies to ensure
 * correctness, and IGNORE_ALL_
 */
export const ValidationMode = {
  FailOnAnyFindings: "FAIL_ON_ANY_FINDINGS",
  IgnoreAllFindings: "IGNORE_ALL_FINDINGS",
} as const;
export type ValidationMode = (typeof ValidationMode)[keyof typeof ValidationMode] | (string & {});

export const validationModeSchema: EnumSchema<ValidationMode> = s.enumOf<ValidationMode>(ValidationMode);
