import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type RatingScaleItemValue = {
  /** A string representing the value for a rating in a custom metric rating scale. */
  stringValue?: string;
  /**
   * A floating point number representing the value for a rating in a custom metric rating scale.
   */
  floatValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ratingScaleItemValueSchema: Schema<RatingScaleItemValue> = s.object<RatingScaleItemValue>(
  {
    stringValue: s.optional(s.string()),
    floatValue: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
