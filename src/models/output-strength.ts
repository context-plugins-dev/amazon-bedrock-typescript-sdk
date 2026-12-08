import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strength of the content filter to apply to model responses. As you increase the filter
 * strength, the likelihood of filtering harmful content increases and the probability of seeing
 * harmful content in your application reduces.
 */
export const OutputStrength = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type OutputStrength = (typeof OutputStrength)[keyof typeof OutputStrength] | (string & {});

export const outputStrengthSchema: EnumSchema<OutputStrength> = s.enumOf<OutputStrength>(OutputStrength);
