import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The strength of the content filter to apply to prompts. As you increase the filter strength, the
 * likelihood of filtering harmful content increases and the probability of seeing harmful content
 * in your application reduces.
 */
export const InputStrength = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type InputStrength = (typeof InputStrength)[keyof typeof InputStrength] | (string & {});

export const inputStrengthSchema: EnumSchema<InputStrength> = s.enumOf<InputStrength>(InputStrength);
