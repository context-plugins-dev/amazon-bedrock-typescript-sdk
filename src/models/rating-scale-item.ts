import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ratingScaleItemValueSchema, type RatingScaleItemValue } from "./rating-scale-item-value.js";

export type RatingScaleItem = {
  /** Defines the definition for one rating in a custom metric rating scale. */
  definition: string;
  /** Exactly one member is set. */
  value: RatingScaleItemValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ratingScaleItemSchema: Schema<RatingScaleItem> = s.object<RatingScaleItem>(
  {
    definition: s.string(),
    value: ratingScaleItemValueSchema,
  },
  { additionalProperties: s.json() },
);
