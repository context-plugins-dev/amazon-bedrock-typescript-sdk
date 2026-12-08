import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the scope of the output that you get in the response. Set to FULL to return the entire
 * output, including any detected and non-detected entries in the response for enhanced debugging.
 * Note that the full output scope doesn't apply to word filters or regex in sensitive information
 * filters. It does apply to all other filtering policies, including sensitive information with
 * filters that can detect personally identifiable information (PII).
 */
export const OutputScope = {
  Interventions: "INTERVENTIONS",
  Full: "FULL",
} as const;
export type OutputScope = (typeof OutputScope)[keyof typeof OutputScope] | (string & {});

export const outputScopeSchema: EnumSchema<OutputScope> = s.enumOf<OutputScope>(OutputScope);
