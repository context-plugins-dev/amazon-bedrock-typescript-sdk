import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConfidenceInterval = {
  /** The lower bound of the confidence interval. */
  lower?: number;
  /** The upper bound of the confidence interval. */
  upper?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confidenceIntervalSchema: Schema<ConfidenceInterval> = s.object<ConfidenceInterval>(
  {
    lower: s.optional(s.float64()),
    upper: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
