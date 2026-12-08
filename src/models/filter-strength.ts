import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter strength setting for the guardrail content filter. */
export const FilterStrength = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type FilterStrength = (typeof FilterStrength)[keyof typeof FilterStrength] | (string & {});

export const filterStrengthSchema: EnumSchema<FilterStrength> = s.enumOf<FilterStrength>(FilterStrength);
