import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionalPriceRate = {
  /** Dimension for the price rate. */
  dimension?: string;
  /** Single-dimensional rate information. */
  price?: string;
  /** Description of the price rate. */
  description?: string;
  /** Unit associated with the price. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionalPriceRateSchema: Schema<DimensionalPriceRate> = s.object<DimensionalPriceRate>(
  {
    dimension: s.optional(s.string()),
    price: s.optional(s.string()),
    description: s.optional(s.string()),
    unit: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
