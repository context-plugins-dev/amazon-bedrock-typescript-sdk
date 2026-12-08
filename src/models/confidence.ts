import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The confidence level regarding the content detected in the filter by the Guardrail. */
export const Confidence = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type Confidence = (typeof Confidence)[keyof typeof Confidence] | (string & {});

export const confidenceSchema: EnumSchema<Confidence> = s.enumOf<Confidence>(Confidence);
