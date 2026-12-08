import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumberValidation = {
  /** Minimum allowed value. */
  minValue?: number;
  /** Maximum allowed value. */
  maxValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numberValidationSchema: Schema<NumberValidation> = s.object<NumberValidation>(
  {
    minValue: s.optional(s.float64()),
    maxValue: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
