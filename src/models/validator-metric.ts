import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidatorMetric = {
  /** The validation loss associated with this validator. */
  validationLoss?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatorMetricSchema: Schema<ValidatorMetric> = s.object<ValidatorMetric>(
  {
    validationLoss: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
